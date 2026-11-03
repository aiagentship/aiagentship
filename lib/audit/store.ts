// File-based audit store: shareable results at /audit/[domain] + deletion support.
// Stores only what the report needs (scores, checks, page URLs) — never full HTML.
// On Vercel serverless the bundle dir is read-only, so we write to /tmp (writable
// but instance-local: shareable lookups fall back to a re-run on cold lambdas).
import { promises as fs } from 'node:fs'
import path from 'node:path'
import { AuditReport } from './types'

const DATA_DIR =
  process.env.AUDIT_DATA_DIR ||
  (process.env.VERCEL ? path.join('/tmp', 'aiagentship-audits') : path.join(process.cwd(), 'data'))
const STORE_FILE = path.join(DATA_DIR, 'audits.json')

async function readStore(): Promise<Record<string, AuditReport>> {
  try {
    const raw = await fs.readFile(STORE_FILE, 'utf8')
    return JSON.parse(raw)
  } catch {
    return {}
  }
}

async function writeStore(store: Record<string, AuditReport>): Promise<void> {
  await fs.mkdir(DATA_DIR, { recursive: true })
  await fs.writeFile(STORE_FILE, JSON.stringify(store, null, 2), 'utf8')
}

const normalizeDomain = (domain: string) => domain.toLowerCase().replace(/^https?:\/\//, '').replace(/\/.*$/, '').replace(/^www\./, '')

export async function saveAudit(report: AuditReport): Promise<void> {
  try {
    const store = await readStore()
    // Keep the most recent report per domain, capped at 500 entries.
    store[normalizeDomain(report.domain)] = report
    const keys = Object.keys(store)
    if (keys.length > 500) {
      const sorted = keys.sort((a, b) => (store[a].createdAt < store[b].createdAt ? -1 : 1))
      for (const key of sorted.slice(0, keys.length - 500)) delete store[key]
    }
    await writeStore(store)
  } catch (error) {
    // Persistence is best-effort: the caller always gets the report even if
    // the runtime filesystem is unavailable.
    console.warn('[audit] could not persist report:', error instanceof Error ? error.message : error)
  }
}

export async function getAudit(domain: string): Promise<AuditReport | null> {
  const store = await readStore()
  return store[normalizeDomain(domain)] ?? null
}

export async function deleteAudit(domain: string): Promise<boolean> {
  const store = await readStore()
  const key = normalizeDomain(domain)
  if (!store[key]) return false
  delete store[key]
  await writeStore(store)
  return true
}

// In-memory rate limiting per IP and per domain.
const rateBuckets = new Map<string, number[]>()
const WINDOW_MS = 15 * 60 * 1000
const LIMITS: Record<string, number> = { ip: 6, domain: 3 }

export function rateLimit(key: string, kind: 'ip' | 'domain'): boolean {
  if (process.env.AUDIT_RATE_LIMIT_DISABLED === '1') return false
  const bucketKey = `${kind}:${key}`
  const now = Date.now()
  const list = (rateBuckets.get(bucketKey) ?? []).filter((t) => now - t < WINDOW_MS)
  if (list.length >= LIMITS[kind]) return true
  list.push(now)
  rateBuckets.set(bucketKey, list)
  return false
}
