// 24-hour research cache, keyed by domain.
// A repeat run on the same domain inside the TTL reuses the fetched pages and
// searches, which keeps provider cost and latency down.

import { promises as fs } from 'node:fs'
import path from 'node:path'
import { CACHE_TTL_HOURS } from './config.ts'
import type { ResearchBundle } from './types.ts'

const DATA_DIR =
  process.env.ORG_AUDIT_DATA_DIR ||
  (process.env.VERCEL ? path.join('/tmp', 'aiagentship-org-audit') : path.join(process.cwd(), 'data'))
const CACHE_FILE = path.join(DATA_DIR, 'org_audit_cache.json')

type CacheRow = { at: number; bundle: ResearchBundle }

const memory = new Map<string, CacheRow>()

const ttlMs = () => CACHE_TTL_HOURS * 60 * 60 * 1000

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

const normalize = (domain: string) =>
  domain.toLowerCase().replace(/^www\./, '').replace(/\/.*$/, '')

/** Returns a fresh-enough bundle for the domain, or null. */
export async function getCachedResearch(domain: string): Promise<ResearchBundle | null> {
  const key = normalize(domain)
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

/** Test/ops helper: drop everything older than the TTL. */
export async function pruneCache(): Promise<void> {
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
