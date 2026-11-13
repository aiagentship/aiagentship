// Persistence for the AI-Native Org Audit.
//
// Four tables, all prefixed `org_audit_`:
//   runs       run metadata, stage, progress, cost
//   evidence   research bundle + editable findings per run
//   answers    gap-question answers per run
//   results    finished blueprints, keyed by unguessable id
//
// Two backends behind the same row API:
//   - Blob (`blobEnabled`, i.e. every Vercel deployment): one blob per row
//     under `org_audit/`, shared by every serverless instance. Without this,
//     `create` and `start` land on different lambdas and the run is "not
//     found" — the file below only ever sees its own instance.
//   - File (local dev and tests): whole-table JSON files under DATA_DIR with
//     an in-memory mirror, exactly as before.
//
// This module never touches lib/audit/store.ts or its files.

import { promises as fs } from 'node:fs'
import path from 'node:path'
import { createHash, randomBytes } from 'node:crypto'
import { blobEnabled, blobListRows, blobRead, blobRemove, blobWrite } from './blob.ts'
import type { Answer, FindingSet, OrgAuditRun, ResearchBundle, Blueprint, GapQuestion } from './types.ts'

const DATA_DIR =
  process.env.ORG_AUDIT_DATA_DIR ||
  (process.env.VERCEL ? path.join('/tmp', 'aiagentship-org-audit') : path.join(process.cwd(), 'data'))

const TABLES = {
  runs: path.join(DATA_DIR, 'org_audit_runs.json'),
  evidence: path.join(DATA_DIR, 'org_audit_evidence.json'),
  answers: path.join(DATA_DIR, 'org_audit_answers.json'),
  results: path.join(DATA_DIR, 'org_audit_results.json'),
} as const

type TableName = keyof typeof TABLES

/** In-memory mirror so a warm instance answers even before the disk read lands. */
const memory: Record<TableName, Record<string, unknown>> = {
  runs: {},
  evidence: {},
  answers: {},
  results: {},
}

async function readTable<T>(name: TableName): Promise<Record<string, T>> {
  if (Object.keys(memory[name]).length) return memory[name] as Record<string, T>
  try {
    const raw = await fs.readFile(TABLES[name], 'utf8')
    const parsed = JSON.parse(raw)
    if (parsed && typeof parsed === 'object') {
      memory[name] = parsed
      return parsed as Record<string, T>
    }
  } catch {
    // Missing table is an empty table.
  }
  return memory[name] as Record<string, T>
}

async function writeTable<T>(name: TableName, table: Record<string, T>): Promise<void> {
  memory[name] = table as Record<string, unknown>
  try {
    await fs.mkdir(DATA_DIR, { recursive: true })
    await fs.writeFile(TABLES[name], JSON.stringify(table), 'utf8')
  } catch {
    // Best-effort: the in-memory copy still serves this instance.
  }
}

/* ------------------------------------------------------------------ */
/* Row access — the single persistence path the functions below use    */
/* ------------------------------------------------------------------ */

async function getRow<T>(table: TableName, id: string): Promise<T | null> {
  if (!id) return null
  if (blobEnabled) return blobRead<T>(table, id)
  const row = (await readTable<T>(table))[id]
  return row ?? null
}

async function putRow<T>(table: TableName, id: string, row: T): Promise<void> {
  if (blobEnabled) {
    // Blob errors propagate on purpose: a swallowed write would resurface as
    // a missing run, which is the bug this backend exists to fix.
    await blobWrite(table, id, row)
    return
  }
  const data = await readTable<T>(table)
  data[id] = row
  await writeTable(table, data)
}

async function rowIds(table: TableName): Promise<string[]> {
  if (blobEnabled) return (await blobListRows(table)).map((entry) => entry.id)
  return Object.keys(await readTable(table))
}

/* ------------------------------------------------------------------ */
/* Identifiers                                                         */
/* ------------------------------------------------------------------ */

/** Unguessable id for a run. 22 hex chars ≈ 88 bits of entropy. */
export function newRunId(): string {
  return randomBytes(11).toString('hex')
}

/**
 * Public result id: derived from the run id with a server-side salt so a result
 * link cannot be enumerated or guessed from a run id alone.
 */
export function resultIdFor(runId: string): string {
  const salt = process.env.ORG_AUDIT_RESULT_SALT || 'org-audit-v1'
  return createHash('sha256').update(`${salt}:${runId}`).digest('hex').slice(0, 24)
}

/* ------------------------------------------------------------------ */
/* Runs                                                                */
/* ------------------------------------------------------------------ */

export async function createRun(
  input: Pick<OrgAuditRun, 'id' | 'domain' | 'email' | 'consent'> & {
    team_size?: string
    primary_bottleneck?: string
    tool_stack?: string[]
  },
): Promise<OrgAuditRun> {
  const now = new Date().toISOString()
  const run: OrgAuditRun = {
    ...input,
    createdAt: now,
    updatedAt: now,
    status: { stage: 'created', message: 'Starting', progress: 0 },
    research: null,
    findings: null,
    questions: [],
    answers: [],
    blueprint: null,
    costUsd: 0,
    modelsUsed: [],
    warnings: [],
    emailSent: false,
    confirmedAt: null,
    ...(input.team_size || input.primary_bottleneck || input.tool_stack
      ? {
          calibration: {
            ...(input.team_size ? { team_size: input.team_size } : {}),
            ...(input.primary_bottleneck ? { primary_bottleneck: input.primary_bottleneck } : {}),
            ...(input.tool_stack ? { tool_stack: input.tool_stack } : {}),
          },
        }
      : {}),
  }
  await putRow('runs', run.id, run)
  return run
}

export async function getRun(id: string): Promise<OrgAuditRun | null> {
  return getRow<OrgAuditRun>('runs', id)
}

export async function updateRun(
  id: string,
  patch: Partial<OrgAuditRun>,
): Promise<OrgAuditRun | null> {
  const existing = await getRow<OrgAuditRun>('runs', id)
  if (!existing) return null
  const updated: OrgAuditRun = {
    ...existing,
    ...patch,
    id: existing.id,
    updatedAt: new Date().toISOString(),
  }
  await putRow('runs', id, updated)
  return updated
}

/** Append a warning without losing earlier ones. */
export async function addRunWarning(id: string, warning: string): Promise<void> {
  const run = await getRun(id)
  if (!run) return
  if (run.warnings.includes(warning)) return
  await updateRun(id, { warnings: [...run.warnings, warning] })
}

/** Keep the newest runs only so the table cannot grow without bound. */
export async function pruneRuns(keep = 500): Promise<void> {
  if (!blobEnabled) {
    const table = await readTable<OrgAuditRun>('runs')
    const keys = Object.keys(table)
    if (keys.length <= keep) return
    const sorted = keys.sort((a, b) => (table[a].createdAt < table[b].createdAt ? -1 : 1))
    for (const key of sorted.slice(0, keys.length - keep)) delete table[key]
    await writeTable('runs', table)
    return
  }
  const ids = await rowIds('runs')
  if (ids.length <= keep) return
  const rows = await Promise.all(
    ids.map(async (id) => ({ id, run: await getRow<OrgAuditRun>('runs', id) })),
  )
  const dated = rows.filter((entry): entry is { id: string; run: OrgAuditRun } => entry.run !== null)
  if (dated.length <= keep) return
  dated.sort((a, b) => (a.run.createdAt < b.run.createdAt ? -1 : 1))
  for (const stale of dated.slice(0, dated.length - keep)) {
    await blobRemove('runs', stale.id)
  }
}

/* ------------------------------------------------------------------ */
/* Evidence and answers                                                */
/* ------------------------------------------------------------------ */

type EvidenceRow = { research: ResearchBundle; findings: FindingSet }

export async function saveEvidence(runId: string, row: EvidenceRow): Promise<void> {
  await putRow('evidence', runId, row)
}

export async function getEvidence(runId: string): Promise<EvidenceRow | null> {
  return getRow<EvidenceRow>('evidence', runId)
}

type AnswerRow = { questions: GapQuestion[]; answers: Answer[] }

export async function saveAnswers(runId: string, row: AnswerRow): Promise<void> {
  await putRow('answers', runId, row)
}

export async function getAnswers(runId: string): Promise<AnswerRow | null> {
  return getRow<AnswerRow>('answers', runId)
}

type ResultRow = {
  runId: string
  domain: string
  email: string
  blueprint: Blueprint
  createdAt: string
  confirmedAt: string | null
}

export async function saveResult(row: ResultRow): Promise<void> {
  await putRow('results', resultIdFor(row.runId), row)
}

export async function getResult(resultId: string): Promise<ResultRow | null> {
  if (!resultId || !/^[a-f0-9]{16,64}$/.test(resultId)) return null
  return getRow<ResultRow>('results', resultId)
}

export async function markResultConfirmed(runId: string): Promise<void> {
  const key = resultIdFor(runId)
  const row = await getRow<ResultRow>('results', key)
  if (!row) return
  await putRow('results', key, { ...row, confirmedAt: new Date().toISOString() })
}

/* ------------------------------------------------------------------ */
/* Rate limiting (this engine only)                                    */
/* ------------------------------------------------------------------ */

const buckets = new Map<string, number[]>()
const WINDOW_MS = 15 * 60 * 1000

const LIMITS = {
  ip_runs: 5,
  email_runs: 3,
  ip_step: 30,
} as const

/** True when the key has exceeded its allowance inside the window. */
export function orgRateLimit(key: string, kind: keyof typeof LIMITS): boolean {
  if (process.env.ORG_AUDIT_RATE_LIMIT_DISABLED === '1') return false
  const bucketKey = `${kind}:${key.toLowerCase()}`
  const now = Date.now()
  const list = (buckets.get(bucketKey) ?? []).filter((t) => now - t < WINDOW_MS)
  if (list.length >= LIMITS[kind]) return true
  list.push(now)
  buckets.set(bucketKey, list)
  return false
}

/** Cheap bot signal: submissions arriving impossibly fast are rejected. */
export function tooFast(startedAt: number, minimumMs = 2_500): boolean {
  if (process.env.ORG_AUDIT_RATE_LIMIT_DISABLED === '1') return false
  return Date.now() - startedAt < minimumMs
}

export const _dataDir = DATA_DIR
