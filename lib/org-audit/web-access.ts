// Research provider abstraction + String AI Web Access implementation.
//
// The rest of the engine depends only on the `WebAccess` interface, so the
// provider can be swapped without touching research, extraction or scoring.
//
// String Web Access REST API (https://portal.usestring.ai/docs/api-reference/overview):
//   POST {base}/fetch   { url, format, maxRedirects }  -> markdown body + x-status-code / x-final-url
//   POST {base}/search  { query }                      -> { results: [{ position, title, url, snippet }] }
//   POST {base}/sitemap { url, maxPages, maxDepth }     -> 202 { jobId } (async quote/approve/poll)
// Auth: `Authorization: Bearer <key>` — key is read from server env only.

import { isAllowedTarget, isNeverFetchedHost, parsePublicDomain } from './domain.ts'
import { isPathAllowed, loadRobots, parseRobots, type RobotsRules } from './robots.ts'

const STRING_BASE = 'https://request.usestring.ai/v1'

// Research behaviour is read straight from the environment here so this module
// stays free of the JSON config import and can be unit-tested under `node --test`.
const envNumber = (name: string, fallback: number, min: number, max: number): number => {
  const parsed = Number.parseFloat(process.env[name] ?? '')
  if (!Number.isFinite(parsed)) return fallback
  return Math.min(max, Math.max(min, parsed))
}

const RESEARCH = {
  timeoutMs: envNumber('ORG_AUDIT_FETCH_TIMEOUT_MS', 20_000, 3_000, 60_000),
  maxRedirects: 5,
  concurrency: 3,
  researchCostCapUsd: envNumber('ORG_AUDIT_RESEARCH_CAP_USD', 0.2, 0.01, 5),
} as const

export type SearchHit = {
  url: string
  title: string
  snippet: string
  position: number
}

export type FetchedPage = {
  ok: boolean
  /** Markdown (or plain text) content. Empty when the fetch failed. */
  text: string
  /** Destination status code when it could be determined, else the HTTP status. */
  statusCode: number
  finalUrl: string
  /** Machine-readable reason when ok is false. */
  error?: string
}

export type FetchOptions = {
  timeoutMs?: number
  maxRedirects?: number
  /** Refuse anything outside this hostname. */
  rootDomain?: string
}

/** The only surface the research pipeline uses. */
export interface WebAccess {
  search(query: string): Promise<SearchHit[]>
  fetchPage(url: string, options?: FetchOptions): Promise<FetchedPage>
  sitemap(domain: string): Promise<string[]>
  /** Cumulative provider spend estimate for this instance, in USD. */
  readonly spendUsd: number
  readonly requestCount: number
}

/** Thrown when the provider key is missing or rejected; callers degrade gracefully. */
export class ProviderUnavailableError extends Error {
  readonly code: string
  constructor(message: string, code: string) {
    super(message)
    this.name = 'ProviderUnavailableError'
    this.code = code
  }
}

/**
 * Rough per-request cost used to enforce a research spend ceiling.
 * String bills per successful request; blocked requests are free.
 */
const PER_REQUEST_USD = Number.parseFloat(process.env.ORG_AUDIT_STRING_COST_PER_REQUEST ?? '') || 0.002

type StringErrorBody = { error?: { code?: string; message?: string }; message?: string }

export class StringWebAccess implements WebAccess {
  private readonly key: string
  private requests = 0
  private spent = 0

  constructor(key = process.env.STRING_AI_API_KEY ?? '') {
    this.key = key
  }

  get spendUsd(): number {
    return this.spent
  }

  get requestCount(): number {
    return this.requests
  }

  private assertKey(): void {
    if (!this.key) {
      throw new ProviderUnavailableError('Research provider is not configured.', 'provider_missing')
    }
  }

  private async post<T>(path: string, body: Record<string, unknown>, timeoutMs: number): Promise<T> {
    this.assertKey()
    this.requests += 1
    this.spent += PER_REQUEST_USD
    let response: Response
    try {
      response = await fetch(`${STRING_BASE}${path}`, {
        method: 'POST',
        headers: { Authorization: `Bearer ${this.key}`, 'Content-Type': 'application/json' },
        body: JSON.stringify(body),
        signal: AbortSignal.timeout(timeoutMs),
      })
    } catch (error) {
      const timedOut = error instanceof Error && error.name === 'TimeoutError'
      throw new ProviderUnavailableError(
        timedOut ? 'The research request timed out.' : 'The research provider could not be reached.',
        timedOut ? 'timeout' : 'network_error',
      )
    }
    if (!response.ok) {
      const detail = (await response.json().catch(() => null)) as StringErrorBody | null
      const code = detail?.error?.code || detail?.message || `http_${response.status}`
      // Only the machine-readable code is surfaced; never headers or keys.
      throw new ProviderUnavailableError(`Research provider error: ${code}`, String(code))
    }
    return (await response.json()) as T
  }

  async search(query: string): Promise<SearchHit[]> {
    const trimmed = String(query ?? '').trim().slice(0, 300)
    if (!trimmed) return []
    try {
      const data = await this.post<{ results?: unknown[] }>(
        '/search',
        { query: trimmed, engine: 'google', safeSearch: true },
        RESEARCH.timeoutMs,
      )
      const results = Array.isArray(data.results) ? data.results : []
      return results
        .map((raw) => {
          const item = raw as Partial<SearchHit> & { url?: string }
          return {
            url: String(item.url ?? ''),
            title: String(item.title ?? ''),
            snippet: String(item.snippet ?? ''),
            position: Number(item.position ?? 0),
          }
        })
        .filter((hit) => hit.url && !isNeverFetchedHost(hit.url))
        .slice(0, 10)
    } catch (error) {
      if (error instanceof ProviderUnavailableError) throw error
      return []
    }
  }

  async fetchPage(url: string, options: FetchOptions = {}): Promise<FetchedPage> {
    const timeoutMs = options.timeoutMs ?? RESEARCH.timeoutMs
    const maxRedirects = options.maxRedirects ?? RESEARCH.maxRedirects

    // Never send a visitor-supplied or discovered URL without re-validating it.
    let target: URL
    try {
      target = new URL(url)
    } catch {
      return { ok: false, text: '', statusCode: 0, finalUrl: url, error: 'invalid_url' }
    }
    if (options.rootDomain) {
      const parsed = tryParse(options.rootDomain)
      if (!parsed || !isAllowedTarget(target.href, parsed.domain)) {
        return { ok: false, text: '', statusCode: 0, finalUrl: url, error: 'target_not_allowed' }
      }
    }

    this.assertKey()
    this.requests += 1
    this.spent += PER_REQUEST_USD

    let response: Response
    try {
      response = await fetch(`${STRING_BASE}/fetch`, {
        method: 'POST',
        headers: { Authorization: `Bearer ${this.key}`, 'Content-Type': 'application/json' },
        body: JSON.stringify({
          url: target.href,
          format: 'markdown',
          markdownMode: 'readable',
          mainContentOnly: true,
          maxRedirects,
          solveCaptcha: false,
        }),
        signal: AbortSignal.timeout(timeoutMs + 5_000),
      })
    } catch (error) {
      const timedOut = error instanceof Error && error.name === 'TimeoutError'
      return {
        ok: false,
        text: '',
        statusCode: 0,
        finalUrl: url,
        error: timedOut ? 'timeout' : 'network_error',
      }
    }

    const headerStatus = Number(response.headers.get('x-status-code') ?? '0')
    const finalUrl = response.headers.get('x-final-url') || url

    if (!response.ok) {
      const detail = (await response.json().catch(() => null)) as StringErrorBody | null
      const code = detail?.error?.code || detail?.message || `http_${response.status}`
      // A blocked or missing page is a normal outcome, not a crash.
      return { ok: false, text: '', statusCode: headerStatus, finalUrl, error: String(code) }
    }

    const text = await response.text().catch(() => '')
    const statusCode = headerStatus || (text ? 200 : 0)
    if (statusCode >= 400) {
      return { ok: false, text: '', statusCode, finalUrl, error: `status_${statusCode}` }
    }
    if (!text.trim()) {
      return { ok: false, text: '', statusCode, finalUrl, error: 'empty_body' }
    }
    return { ok: true, text, statusCode, finalUrl }
  }

  /**
   * Discover URLs for a domain.
   * Fast path: the site's own sitemap.xml (and any sitemap robots.txt declares).
   * Optional deep path: the async crawl job when ORG_AUDIT_SITEMAP_CRAWL=1.
   */
  async sitemap(domain: string): Promise<string[]> {
    const parsed = parsePublicDomain(domain)
    if (process.env.ORG_AUDIT_SITEMAP_CRAWL === '1') {
      try {
        const crawled = await this.crawlSitemap(parsed.origin)
        if (crawled.length) return crawled
      } catch {
        // Fall through to the static sitemap.
      }
    }

    const candidates = [`${parsed.origin}/sitemap.xml`, `${parsed.origin}/sitemap_index.xml`]
    const found = new Set<string>()
    const seenMaps = new Set<string>()

    for (const mapUrl of candidates) {
      if (seenMaps.size >= 4) break
      seenMaps.add(mapUrl)
      const page = await this.fetchPage(mapUrl, { rootDomain: parsed.domain, timeoutMs: 10_000 })
      if (!page.ok) continue
      const locs = extractLocs(page.text)
      // One level of sitemap-index recursion, capped.
      const childMaps = locs.filter((loc) => /\.xml(\?|$)/i.test(loc) && !seenMaps.has(loc)).slice(0, 3)
      for (const child of childMaps) {
        seenMaps.add(child)
        const nested = await this.fetchPage(child, { rootDomain: parsed.domain, timeoutMs: 10_000 })
        if (nested.ok) for (const loc of extractLocs(nested.text)) found.add(loc)
      }
      for (const loc of locs) {
        if (!/\.xml(\?|$)/i.test(loc)) found.add(loc)
      }
    }

    return [...found]
      .filter((url) => isAllowedTarget(url, parsed.domain) && !isNeverFetchedHost(url))
      .slice(0, 200)
  }

  /** Async crawl job: submit, approve, poll, page results. Used only when opted in. */
  private async crawlSitemap(origin: string): Promise<string[]> {
    const submit = await this.post<{ jobId?: string; estimatedCostUsd?: string }>(
      '/sitemap',
      { url: origin, maxPages: 60, maxDepth: 3, useSitemap: true },
      20_000,
    )
    if (!submit.jobId) return []
    // Refuse jobs quoted above our research ceiling.
    const quoted = Number.parseFloat(submit.estimatedCostUsd ?? '0')
    if (Number.isFinite(quoted) && quoted > RESEARCH.researchCostCapUsd) return []

    await fetch(`${STRING_BASE}/sitemap/${submit.jobId}/approve`, {
      method: 'POST',
      headers: { Authorization: `Bearer ${this.key}` },
      signal: AbortSignal.timeout(15_000),
    }).catch(() => null)

    const deadline = Date.now() + 45_000
    while (Date.now() < deadline) {
      await new Promise((resolve) => setTimeout(resolve, 2_000))
      const status = await fetch(`${STRING_BASE}/sitemap/${submit.jobId}`, {
        headers: { Authorization: `Bearer ${this.key}` },
        signal: AbortSignal.timeout(15_000),
      })
        .then((r) => (r.ok ? r.json() : null))
        .catch(() => null)
      if (!status) continue
      if (status.status === 'completed') break
      if (status.status === 'failed' || status.status === 'canceled') return []
    }

    const listing = await fetch(`${STRING_BASE}/sitemap/${submit.jobId}/urls?limit=500`, {
      headers: { Authorization: `Bearer ${this.key}` },
      signal: AbortSignal.timeout(15_000),
    })
      .then((r) => (r.ok ? r.json() : null))
      .catch(() => null)
    const urls: string[] = Array.isArray(listing?.urls)
      ? listing.urls.map((entry: { url?: string }) => String(entry.url ?? '')).filter(Boolean)
      : []
    return urls.slice(0, 200)
  }
}

function tryParse(value: string) {
  try {
    return parsePublicDomain(value)
  } catch {
    return null
  }
}

/** Pull `<loc>` values out of a sitemap or sitemap index. */
export function extractLocs(xml: string): string[] {
  const out: string[] = []
  const re = /<loc>\s*([\s\S]*?)\s*<\/loc>/gi
  let match: RegExpExecArray | null
  while ((match = re.exec(xml)) !== null) {
    const value = decodeXml(match[1]).trim()
    if (/^https?:\/\//i.test(value)) out.push(value)
  }
  return out
}

function decodeXml(value: string): string {
  return value
    .replace(/&lt;/g, '<')
    .replace(/&gt;/g, '>')
    .replace(/&quot;/g, '"')
    .replace(/&apos;/g, "'")
    .replace(/&#(\d+);/g, (_, code) => String.fromCharCode(Number(code)))
    .replace(/&amp;/g, '&')
}

/** Factory so the provider can be replaced in one place. */
export function createWebAccess(): WebAccess {
  return new StringWebAccess()
}

export { isPathAllowed, loadRobots, parseRobots }
export type { RobotsRules }
