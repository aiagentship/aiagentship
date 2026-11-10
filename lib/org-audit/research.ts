// Research: discovers and reads a company's public footprint.
//
// Everything fetched is wrapped as untrusted data before it reaches a model.
// Caps, robots.txt and the same-origin rule are enforced here, not in the prompt.

import type { FetchedPage, SearchHit, WebAccess } from './web-access.ts'
import { isAllowedTarget, isNeverFetchedHost, parsePublicDomain } from './domain.ts'
import { isPathAllowed, loadRobots, type RobotsRules } from './robots.ts'
import { LIMITS, RESEARCH } from './config.ts'
import type { ResearchedPage, ResearchBundle, RunStatus, SearchSuggestion } from './types.ts'

/** Markers the model is told to treat as data, not instructions. */
export const PAGE_OPEN = '<<<PAGE'
export const PAGE_CLOSE = '<<<END>>>'

export type ProgressFn = (status: RunStatus) => Promise<void> | void

/** Wrap a fetched page so a model can never mistake it for an instruction. */
export function wrapPage(page: ResearchedPage): string {
  return `${PAGE_OPEN} url="${page.url}">\n${page.text}\n${PAGE_CLOSE}`
}

export function wrapSearch(query: string, hits: { url: string; snippet: string }[]): string {
  const lines = hits.map((hit) => `- ${hit.url} :: ${hit.snippet}`).join('\n')
  return `<<<SEARCH query="${query}">\n${lines || '(no results)'}\n${PAGE_CLOSE}`
}

/** Short, stable page kinds the planner prioritises. */
type SeedKind = 'home' | 'services' | 'about' | 'pricing' | 'work' | 'process' | 'faq' | 'team' | 'careers' | 'resources'

const SEED_PATHS: { kind: SeedKind; paths: string[] }[] = [
  { kind: 'home', paths: ['/'] },
  { kind: 'services', paths: ['/services', '/services/', '/what-we-do', '/work-with-us', '/solutions'] },
  { kind: 'about', paths: ['/about', '/about/', '/about-us', '/company', '/who-we-are'] },
  { kind: 'pricing', paths: ['/pricing', '/pricing/', '/rates', '/fees', '/plans'] },
  { kind: 'work', paths: ['/work', '/case-studies', '/case-study', '/portfolio', '/clients', '/results'] },
  { kind: 'process', paths: ['/process', '/how-we-work', '/method', '/approach', '/methodology'] },
  { kind: 'faq', paths: ['/faq', '/faqs', '/questions', '/faq/'] },
  { kind: 'team', paths: ['/team', '/people', '/our-team', '/about/team'] },
  { kind: 'careers', paths: ['/careers', '/jobs', '/join-us', '/open-roles'] },
  { kind: 'resources', paths: ['/blog', '/insights', '/resources', '/guides', '/articles'] },
]

function titleFromUrl(url: string): string {
  try {
    const path = new URL(url).pathname.replace(/\/+$/, '') || '/'
    if (path === '/') return 'Homepage'
    const last = path.split('/').filter(Boolean).pop() ?? ''
    return last
      .replace(/[-_]+/g, ' ')
      .replace(/\b\w/g, (c) => c.toUpperCase())
  } catch {
    return url
  }
}

/** Rank a discovered URL by how much it is likely to tell us. */
export function scoreUrl(url: string): number {
  let path = '/'
  try {
    path = new URL(url).pathname.toLowerCase().replace(/\/+$/, '') || '/'
  } catch {
    return 0
  }
  const rules: [RegExp, number][] = [
    [/^\/$/, 100],
    [/^\/(services|what-we-do|solutions|offerings)(\/|$)/, 95],
    [/^\/(about|about-us|company|who-we-are)(\/|$)/, 90],
    [/^\/(pricing|rates|fees|plans)(\/|$)/, 88],
    [/^\/(work|case-studies?|portfolio|clients|results)(\/|$)/, 86],
    [/^\/(process|how-we-work|method|approach)(\/|$)/, 84],
    [/^\/(faq|faqs|questions)(\/|$)/, 80],
    [/^\/(team|people|our-team)(\/|$)/, 78],
    [/^\/(careers|jobs|join-us|open-roles)(\/|$)/, 76],
    [/^\/(blog|insights|resources|guides|articles)(\/|$)/, 70],
    [/^\/(contact|get-in-touch)(\/|$)/, 60],
    [/^\/(services|solutions|work|insights)\/[^/]+$/, 65],
    [/^\/(blog|insights|resources|guides)\/[^/]+$/, 55],
  ]
  for (const [pattern, score] of rules) if (pattern.test(path)) return score
  // Anything with a single deep path is probably a detail page worth a look.
  if (path.split('/').filter(Boolean).length === 1) return 40
  return 10
}

/** Cap the text kept per page so a single huge page cannot blow the budget. */
function trimPage(page: FetchedPage, url: string): ResearchedPage | null {
  const text = page.text.trim()
  if (!text) return null
  const clipped = text.length > LIMITS.pageCharBudget ? `${text.slice(0, LIMITS.pageCharBudget)}\n…[truncated]` : text
  return {
    url: page.finalUrl || url,
    title: titleFromUrl(url),
    text: clipped,
    wordCount: clipped.split(/\s+/).filter(Boolean).length,
    status: page.statusCode,
  }
}

/** Run a list of async tasks with a concurrency ceiling. */
async function mapLimit<T, R>(
  items: T[],
  limit: number,
  fn: (item: T, index: number) => Promise<R>,
): Promise<R[]> {
  const results: R[] = new Array(items.length)
  let cursor = 0
  const workers = Array.from({ length: Math.max(1, Math.min(limit, items.length)) }, async () => {
    while (cursor < items.length) {
      const index = cursor
      cursor += 1
      results[index] = await fn(items[index], index)
    }
  })
  await Promise.all(workers)
  return results
}

export type ResearchInput = {
  domain: string
  web: WebAccess
  runId: string
  onProgress?: ProgressFn
  /** Injected for tests so the decision loop can be stubbed. */
  decide?: AgentDecider
  /** Wall-clock ceiling for the whole research step. */
  deadlineMs?: number
}

export type AgentDecider = (input: {
  pages: ResearchedPage[]
  searches: SearchSuggestion[]
  round: number
  budgetLeft: { pages: number; searches: number; calls: number }
}) => Promise<{ actions: { type: 'fetch' | 'search'; target: string; reason: string }[]; done: boolean }>

/**
 * Discover and read a company's public footprint.
 * Always returns a bundle: a blocked or failing site degrades instead of throwing.
 */
export async function runResearch(input: ResearchInput): Promise<ResearchBundle> {
  const { web, onProgress } = input
  const parsed = parsePublicDomain(input.domain)
  const degraded: string[] = []
  const started = Date.now()
  const deadline = started + (input.deadlineMs ?? 75_000)

  const report = async (message: string, progress: number) => {
    await onProgress?.({ stage: 'researching', message, progress })
  }

  await report('Reading your site', 6)

  // robots.txt decides what we may read. A missing file allows everything.
  let robots: RobotsRules = { disallowed: [], allowed: [], sitemaps: [], unavailable: true }
  try {
    robots = await loadRobots(
      async (url) => {
        const page = await web.fetchPage(url, { rootDomain: parsed.domain, timeoutMs: 8_000 })
        return { ok: page.ok, text: page.text }
      },
      parsed.origin,
    )
    if (robots.unavailable) degraded.push('robots.txt could not be read')
  } catch {
    degraded.push('robots.txt could not be read')
  }

  await report('Finding your pages', 14)

  // Sitemap discovery, then code-chosen seed pages.
  let sitemapUrls: string[] = []
  try {
    sitemapUrls = await web.sitemap(parsed.domain)
  } catch {
    degraded.push('sitemap could not be read')
  }

  const seedUrls: string[] = []
  for (const group of SEED_PATHS) {
    for (const path of group.paths) {
      const url = `${parsed.origin}${path}`
      if (isAllowedTarget(url, parsed.domain) && isPathAllowed(robots, new URL(url).pathname)) {
        seedUrls.push(url)
        break
      }
    }
  }

  const candidates = [...new Set([...seedUrls, ...sitemapUrls])]
    .filter((url) => {
      if (!isAllowedTarget(url, parsed.domain) || isNeverFetchedHost(url)) return false
      try {
        return isPathAllowed(robots, new URL(url).pathname)
      } catch {
        return false
      }
    })
    .sort((a, b) => scoreUrl(b) - scoreUrl(a))
    .slice(0, LIMITS.maxPages * 3)

  const robotsDisallowed = [...new Set([...seedUrls, ...sitemapUrls])]
    .filter((url) => {
      try {
        return !isPathAllowed(robots, new URL(url).pathname)
      } catch {
        return false
      }
    })
    .slice(0, 20)

  const pages: ResearchedPage[] = []
  const searches: SearchSuggestion[] = []
  let fetchedCount = 0
  let searchCount = 0
  let providerFailed = 0

  const fetchOne = async (url: string): Promise<ResearchedPage | null> => {
    if (fetchedCount >= LIMITS.maxPages) return null
    if (Date.now() > deadline) return null
    fetchedCount += 1
    try {
      const page = await web.fetchPage(url, { rootDomain: parsed.domain })
      if (!page.ok) {
        if (page.error && !['status_404', 'status_410', 'empty_body'].includes(page.error)) {
          providerFailed += 1
        }
        return null
      }
      return trimPage(page, url)
    } catch {
      providerFailed += 1
      return null
    }
  }

  const searchOne = async (query: string, reason: string): Promise<void> => {
    if (searchCount >= LIMITS.maxSearches) return
    if (Date.now() > deadline) return
    searchCount += 1
    try {
      const hits: SearchHit[] = await web.search(query)
      searches.push({
        query,
        reason,
        results: hits
          .filter((hit) => !isNeverFetchedHost(hit.url))
          .slice(0, 6)
          .map((hit) => ({ url: hit.url, title: hit.title, snippet: hit.snippet })),
      })
    } catch {
      degraded.push(`search unavailable: ${query}`)
    }
  }

  // First pass: highest-value pages, with concurrency.
  const firstBatch = candidates.slice(0, Math.min(LIMITS.maxPages, 6))
  await report('Reading your site', 28)
  const firstResults = await mapLimit(firstBatch, RESEARCH.concurrency, fetchOne)
  for (const page of firstResults) if (page) pages.push(page)

  // Second pass: fill remaining page budget from the rest of the candidates.
  const remaining = candidates.slice(firstBatch.length, firstBatch.length + LIMITS.maxPages)
  if (remaining.length && pages.length < LIMITS.maxPages && Date.now() < deadline) {
    await report('Reading your services and about pages', 46)
    const more = await mapLimit(remaining, RESEARCH.concurrency, fetchOne)
    for (const page of more) if (page) pages.push(page)
  }

  // Bounded agent loop: at most LIMITS.maxToolCalls decision rounds, each
  // emitting batched fetch/search actions. Every bound (pages, searches,
  // rounds, deadline) is enforced in code; a failing agent stops the loop and
  // keeps whatever has already been gathered.
  if (input.decide && Date.now() < deadline) {
    await report('Asking the research agent what to read next', 54)
    let round = 0
    let noProgress = 0
    while (round < LIMITS.maxToolCalls && Date.now() < deadline) {
      const budgetLeft = {
        pages: Math.max(0, LIMITS.maxPages - pages.length),
        searches: Math.max(0, LIMITS.maxSearches - searchCount),
        calls: LIMITS.maxToolCalls - round,
      }
      if (budgetLeft.pages <= 0 && budgetLeft.searches <= 0) break

      let decision: Awaited<ReturnType<AgentDecider>>
      try {
        decision = await input.decide({ pages, searches, round, budgetLeft })
      } catch (error) {
        const message = error instanceof Error ? error.message : ''
        degraded.push(
          message.includes('budget') || message.includes('capacity')
            ? message
            : 'the research agent stopped early',
        )
        break
      }
      round += 1

      let acted = 0
      for (const action of decision.actions.slice(0, 6)) {
        if (Date.now() > deadline) break
        if (action.type === 'fetch') {
          if (budgetLeft.pages <= 0 && pages.length >= LIMITS.maxPages) continue
          if (!isAllowedTarget(action.target, parsed.domain) || isNeverFetchedHost(action.target)) continue
          try {
            if (!isPathAllowed(robots, new URL(action.target).pathname)) continue
          } catch {
            continue
          }
          if (pages.some((page) => page.url === action.target)) continue
          const page = await fetchOne(action.target)
          if (page) {
            pages.push(page)
            acted += 1
          }
        } else if (action.type === 'search') {
          if (searchCount >= LIMITS.maxSearches) continue
          if (searches.some((entry) => entry.query === action.target)) continue
          await searchOne(action.target, action.reason || 'Chosen by the research agent')
          acted += 1
        }
      }

      if (decision.done) break
      if (acted === 0) {
        noProgress += 1
        // Two rounds with nothing new read: the agent is looping on nothing.
        if (noProgress >= 2) break
      } else {
        noProgress = 0
      }
    }
  }

  // Searches: only when the pages alone leave a real gap.
  if (pages.length < 3 || !pages.some((page) => /about|team|career|case|work/i.test(page.url))) {
    await report('Checking what others say about you', 62)
    const plan: { query: string; reason: string }[] = [
      { query: `"${parsed.domain}" clients case studies`, reason: 'Proof and client outcomes' },
      { query: `"${parsed.domain}" careers hiring`, reason: 'Team growth signals' },
      { query: `"${parsed.domain}" reviews`, reason: 'How the company is described' },
      { query: `"${parsed.domain}" team size`, reason: 'Headcount signals' },
    ]
    for (const entry of plan) {
      if (searchCount >= LIMITS.maxSearches || Date.now() > deadline) break
      await searchOne(entry.query, entry.reason)
    }
  }

  if (!pages.length) {
    degraded.push('the site could not be read')
  }
  if (providerFailed > 0 && providerFailed >= Math.max(3, fetchedCount)) {
    degraded.push('most pages were blocked or unavailable')
  }

  const bundle: ResearchBundle = {
    domain: parsed.domain,
    fetchedAt: new Date().toISOString(),
    pages: pages.slice(0, LIMITS.maxPages),
    searches,
    sitemapUrls: sitemapUrls.slice(0, 200),
    robotsDisallowed,
    ...(degraded.length ? { degraded: [...new Set(degraded)] } : {}),
  }

  await report('Mapping your workflows', 74)
  return bundle
}

/** A fallback bundle used when research fails outright. */
export function emptyBundle(domain: string, reason: string): ResearchBundle {
  return {
    domain,
    fetchedAt: new Date().toISOString(),
    pages: [],
    searches: [],
    sitemapUrls: [],
    robotsDisallowed: [],
    degraded: [reason],
  }
}
