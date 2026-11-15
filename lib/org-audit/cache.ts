// 24-hour research and findings cache, keyed by domain.
// A repeat run on the same domain inside the TTL reuses the fetched pages and
// searches plus the extracted findings, which keeps provider cost and latency
// down.
//
// On Vercel the cache lives in the shared Blob store (one blob per domain), so
// every instance benefits instead of only the one that happened to research
// the domain first. Locally it stays a JSON file with an in-memory mirror.
// Writes are best-effort either way: a cache miss only costs a repeat fetch.

import { promises as fs } from 'node:fs'
import path from 'node:path'
import { blobEnabled, blobListRows, blobRead, blobRemove, blobWrite } from './blob.ts'
import { CACHE_TTL_HOURS } from './config.ts'
import type { FindingSet, ResearchBundle } from './types.ts'

const DATA_DIR =
  process.env.ORG_AUDIT_DATA_DIR ||
  (process.env.VERCEL ? path.join('/tmp', 'aiagentship-org-audit') : path.join(process.cwd(), 'data'))
const CACHE_FILE = path.join(DATA_DIR, 'org_audit_cache.json')

type CacheRow = { at: number; bundle: ResearchBundle }

const memory = new Map<string, CacheRow>()

const ttlMs = () => CACHE_TTL_HOURS * 60 * 60 * 1000

const normalize = (domain: string) =>
  domain.toLowerCase().replace(/^www\./, '').replace(/\/.*$/, '')

/** Cap on cached domains, oldest first (blob backend). */
const MAX_BLOB_ENTRIES = 300

/** Returns a fresh-enough bundle for the domain, or null. */
export async function getCachedResearch(domain: string): Promise<ResearchBundle | null> {
  const key = normalize(domain)
  if (blobEnabled) {
    let row: CacheRow | null
    try {
      row = await blobRead<CacheRow>('cache', key)
    } catch {
      return null // The cache is optional; a miss just costs a repeat fetch.
    }
    if (!row || typeof row.at !== 'number' || !row.bundle) return null
    if (Date.now() - row.at > ttlMs()) {
      await blobRemove('cache', key).catch(() => undefined)
      return null
    }
    return row.bundle
  }
  const table = await readCache()
  const row = table[key]
  if (!row) return null
  if (Date.now() - row.at > ttlMs()) {
    delete table[key]
    await writeCache(table)
    return null
  }
  return row.bundle
}

export async function setCachedResearch(bundle: ResearchBundle): Promise<void> {
  const key = normalize(bundle.domain)
  if (blobEnabled) {
    try {
      await blobWrite('cache', key, { at: Date.now(), bundle } satisfies CacheRow)
      await capBlobCache()
    } catch {
      // Best-effort: a miss only costs a repeat fetch.
    }
    return
  }
  const table = await readCache()
  table[key] = { at: Date.now(), bundle }
  // Cap the cache at 300 domains, oldest first.
  const keys = Object.keys(table)
  if (keys.length > 300) {
    const sorted = keys.sort((a, b) => table[a].at - table[b].at)
    for (const stale of sorted.slice(0, keys.length - 300)) delete table[stale]
  }
  await writeCache(table)
}

/** Keep only the newest 300 domains in the shared cache (blob backend). */
async function capBlobCache(): Promise<void> {
  const rows = await blobListRows('cache')
  if (rows.length <= MAX_BLOB_ENTRIES) return
  rows.sort((a, b) => a.uploadedAt.getTime() - b.uploadedAt.getTime())
  for (const stale of rows.slice(0, rows.length - MAX_BLOB_ENTRIES)) {
    await blobRemove('cache', stale.id).catch(() => undefined)
  }
}

/* ------------------------------------------------------------------ */
/* Findings cache: the extracted FindingSet per domain                  */
/* ------------------------------------------------------------------ */
// Extraction is the one LLM call in the research stage; caching its output
// (same 24h TTL, same domain key) lets a repeat run skip it entirely. The
// research cache and this cache are written together, so they expire
// together and never describe different snapshots of the site.

type FindingsRow = { at: number; findings: FindingSet }

const findingsMemory = new Map<string, FindingsRow>()
const FINDINGS_FILE = path.join(DATA_DIR, 'org_audit_findings_cache.json')

/** Returns a fresh-enough extracted FindingSet for the domain, or null. */
export async function getCachedFindings(domain: string): Promise<FindingSet | null> {
  const key = normalize(domain)
  if (blobEnabled) {
    let row: FindingsRow | null
    try {
      row = await blobRead<FindingsRow>('findings', key)
    } catch {
      return null
    }
    if (!row || typeof row.at !== 'number' || !row.findings) return null
    if (Date.now() - row.at > ttlMs()) {
      await blobRemove('findings', key).catch(() => undefined)
      return null
    }
    return row.findings
  }
  const table = await readFindingsCache()
  const row = table[key]
  if (!row) return null
  if (Date.now() - row.at > ttlMs()) {
    delete table[key]
    await writeFindingsCache(table)
    return null
  }
  return row.findings
}

export async function setCachedFindings(domain: string, findings: FindingSet): Promise<void> {
  const key = normalize(domain)
  if (blobEnabled) {
    try {
      await blobWrite('findings', key, { at: Date.now(), findings } satisfies FindingsRow)
    } catch {
      // Best-effort: a miss only costs a repeat extraction.
    }
    return
  }
  const table = await readFindingsCache()
  table[key] = { at: Date.now(), findings }
  await writeFindingsCache(table)
}

async function readFindingsCache(): Promise<Record<string, FindingsRow>> {
  if (findingsMemory.size) return Object.fromEntries(findingsMemory)
  try {
    const raw = await fs.readFile(FINDINGS_FILE, 'utf8')
    const parsed = JSON.parse(raw) as Record<string, FindingsRow>
    for (const [key, row] of Object.entries(parsed)) findingsMemory.set(key, row)
    return parsed
  } catch {
    return {}
  }
}

async function writeFindingsCache(table: Record<string, FindingsRow>): Promise<void> {
  for (const [key, row] of Object.entries(table)) findingsMemory.set(key, row)
  try {
    await fs.mkdir(DATA_DIR, { recursive: true })
    await fs.writeFile(FINDINGS_FILE, JSON.stringify(table), 'utf8')
  } catch {
    // Best-effort; the in-memory copy still serves warm instances.
  }
}

/** Test/ops helper: drop everything older than the TTL. */
export async function pruneCache(): Promise<void> {
  if (blobEnabled) {
    try {
      const rows = await blobListRows('cache')
      const cutoff = Date.now() - ttlMs()
      for (const row of rows) {
        if (row.uploadedAt.getTime() < cutoff) {
          await blobRemove('cache', row.id).catch(() => undefined)
        }
      }
    } catch {
      // Best-effort: expired rows are also dropped on read.
    }
    return
  }
  const table = await readCache()
  let changed = false
  for (const [key, row] of Object.entries(table)) {
    if (Date.now() - row.at > ttlMs()) {
      delete table[key]
      changed = true
    }
  }
  if (changed) await writeCache(table)
}

async function readCache(): Promise<Record<string, CacheRow>> {
  if (memory.size) return Object.fromEntries(memory)
  try {
    const raw = await fs.readFile(CACHE_FILE, 'utf8')
    const parsed = JSON.parse(raw) as Record<string, CacheRow>
    for (const [key, row] of Object.entries(parsed)) memory.set(key, row)
    return parsed
  } catch {
    return {}
  }
}

async function writeCache(table: Record<string, CacheRow>): Promise<void> {
  for (const [key, row] of Object.entries(table)) memory.set(key, row)
  try {
    await fs.mkdir(DATA_DIR, { recursive: true })
    await fs.writeFile(CACHE_FILE, JSON.stringify(table), 'utf8')
  } catch {
    // Best-effort; the in-memory copy still serves warm instances.
  }
}
