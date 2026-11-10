// Persistence for the AI-Native Org Audit.
//
// Four tables, all prefixed `org_audit_` and stored in their own files:
//   org_audit_runs.json       run metadata, stage, progress, cost
//   org_audit_evidence.json   research bundle + editable findings per run
//   org_audit_answers.json    gap-question answers per run
//   org_audit_results.json    finished blueprints, keyed by unguessable id
//
// This module never touches lib/audit/store.ts or its files.

import { promises as fs } from 'node:fs'
import path from 'node:path'
import { createHash, randomBytes } from 'node:crypto'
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
  input: Pick<OrgAuditRun, 'id' | 'domain' | 'email' | 'consent'>,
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
  }
  const table = await readTable<OrgAuditRun>('runs')
  table[run.id] = run
  await writeTable('runs', table)
  return run
}

export async function getRun(id: string): Promise<OrgAuditRun | null> {
  if (!id) return null
  const table = await readTable<OrgAuditRun>('runs')
  return table[id] ?? null
}

export async function updateRun(
  id: string,
  patch: Partial<OrgAuditRun>,
): Promise<OrgAuditRun | null> {
  const table = await readTable<OrgAuditRun>('runs')
  const existing = table[id]
  if (!existing) return null
  const updated: OrgAuditRun = {
    ...existing,
    ...patch,
    id: existing.id,
    updatedAt: new Date().toISOString(),
  }
  table[id] = updated
  await writeTable('runs', table)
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
  const table = await readTable<OrgAuditRun>('runs')
  const keys = Object.keys(table)
  if (keys.length <= keep) return
  const sorted = keys.sort((a, b) => (table[a].createdAt < table[b].createdAt ? -1 : 1))
  for (const key of sorted.slice(0, keys.length - keep)) delete table[key]
  await writeTable('runs', table)
}

/* ------------------------------------------------------------------ */
/* Evidence and answers                                                */
/* ------------------------------------------------------------------ */

type EvidenceRow = { research: ResearchBundle; findings: FindingSet }

export async function saveEvidence(runId: string, row: EvidenceRow): Promise<void> {
  const table = await readTable<EvidenceRow>('evidence')
  table[runId] = row
  await writeTable('evidence', table)
}

export async function getEvidence(runId: string): Promise<EvidenceRow | null> {
  const table = await readTable<EvidenceRow>('evidence')
  return table[runId] ?? null
}

type AnswerRow = { questions: GapQuestion[]; answers: Answer[] }

export async function saveAnswers(runId: string, row: AnswerRow): Promise<void> {
  const table = await readTable<AnswerRow>('answers')
  table[runId] = row
  await writeTable('answers', table)
}

export async function getAnswers(runId: string): Promise<AnswerRow | null> {
  const table = await readTable<AnswerRow>('answers')
  return table[runId] ?? null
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
  const table = await readTable<ResultRow>('results')
  table[resultIdFor(row.runId)] = row
  await writeTable('results', table)
}

export async function getResult(resultId: string): Promise<ResultRow | null> {
  if (!resultId || !/^[a-f0-9]{16,64}$/.test(resultId)) return null
  const table = await readTable<ResultRow>('results')
  return table[resultId] ?? null
}

export async function markResultConfirmed(runId: string): Promise<void> {
  const table = await readTable<ResultRow>('results')
  const key = resultIdFor(runId)
  const row = table[key]
  if (!row) return
  row.confirmedAt = new Date().toISOString()
  await writeTable('results', table)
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
