// SSRF-safe fetcher for the public audit tool.
import dns from 'node:dns/promises'
import net from 'node:net'
import { AuditPage } from './types'

const FETCH_TIMEOUT_MS = 6_000
const MAX_PAGES = 8
const MAX_HTML_BYTES = 1_500_000
const USER_AGENT = 'AIAgentshipAuditBot/1.0 (+https://www.aiagentship.com/audit)'

export class UnsafeUrlError extends Error {}

function isPrivateIp(ip: string): boolean {
  if (net.isIPv4(ip)) {
    const parts = ip.split('.').map(Number)
    const [a, b] = parts
    if (a === 0 || a === 10 || a === 127) return true
    if (a === 169 && b === 254) return true
    if (a === 172 && b >= 16 && b <= 31) return true
    if (a === 192 && b === 168) return true
    if (a === 100 && b >= 64 && b <= 127) return true
    if (a >= 224) return true
    return false
  }
  const lower = ip.toLowerCase()
  if (lower === '::1' || lower === '::' || lower === '::0') return true
  if (lower.startsWith('fe80') || lower.startsWith('fc') || lower.startsWith('fd')) return true
  if (lower.startsWith('::ffff:')) return isPrivateIp(lower.slice(7))
  return false
}

export async function assertSafeUrl(raw: string): Promise<URL> {
  let url: URL
  try {
    url = new URL(raw)
  } catch {
    throw new UnsafeUrlError('Enter a valid website URL, like yourcompany.com')
  }
  if (url.protocol !== 'http:' && url.protocol !== 'https:') {
    throw new UnsafeUrlError('Only http and https URLs can be audited.')
  }
  if (url.username || url.password) {
    throw new UnsafeUrlError('URLs with embedded credentials cannot be audited.')
  }
  const port = url.port ? Number(url.port) : url.protocol === 'https:' ? 443 : 80
  if (![80, 443, 8080, 8443].includes(port)) {
    throw new UnsafeUrlError('Only standard web ports can be audited.')
  }
  const hostname = url.hostname.replace(/^\[|\]$/g, '')
  if (net.isIP(hostname)) {
    if (isPrivateIp(hostname)) throw new UnsafeUrlError('This URL points to a private network address.')
    return url
  }
  try {
    const records = await dns.lookup(hostname, { all: true })
    if (records.length === 0) throw new UnsafeUrlError('Could not resolve that domain.')
    for (const record of records) {
      if (isPrivateIp(record.address)) {
        throw new UnsafeUrlError('This URL resolves to a private network address.')
      }
    }
  } catch (error) {
    if (error instanceof UnsafeUrlError) throw error
    throw new UnsafeUrlError('Could not resolve that domain.')
  }
  return url
}

/** Fetch with redirect limits and re-validation of every hop. */
export async function safeFetch(url: URL): Promise<{ response: Response; finalUrl: URL }> {
  let current = url
  for (let hop = 0; hop < 5; hop++) {
    const controller = new AbortController()
    const timer = setTimeout(() => controller.abort(), FETCH_TIMEOUT_MS)
    let response: Response
    try {
      response = await fetch(current, {
        method: 'GET',
        redirect: 'manual',
        signal: controller.signal,
        headers: {
          'User-Agent': USER_AGENT,
          Accept: 'text/html,application/xhtml+xml,text/plain,text/markdown',
        },
      })
    } finally {
      clearTimeout(timer)
    }
    if ([301, 302, 303, 307, 308].includes(response.status)) {
      const location = response.headers.get('location')
      if (!location) return { response, finalUrl: current }
      const next = new URL(location, current)
      await assertSafeUrl(next.href)
      current = next
      continue
    }
    return { response, finalUrl: current }
  }
  throw new UnsafeUrlError('Too many redirects.')
}

export type RobotsRules = { disallowed: string[]; sitemaps: string[]; raw: string }

export async function fetchRobots(origin: string): Promise<RobotsRules | null> {
  try {
    const { response } = await safeFetch(new URL('/robots.txt', origin))
    if (!response.ok) return null
    const raw = (await response.text()).slice(0, 100_000)
    return parseRobots(raw)
  } catch {
    return null
  }
}

export function parseRobots(raw: string): RobotsRules {
  const disallowed: string[] = []
  const sitemaps: string[] = []
  let applies = false
  for (const line of raw.split(/\r?\n/)) {
    const clean = line.split('#')[0].trim()
    if (!clean) continue
    const [key, ...rest] = clean.split(':')
    const value = rest.join(':').trim()
    const lower = key.trim().toLowerCase()
    if (lower === 'user-agent') {
      applies = /(^|,)\s*(\*|AIAgentshipAuditBot)\s*(,|$)/i.test(value) || value.trim() === '*'
    } else if (lower === 'disallow' && applies && value) {
      disallowed.push(value)
    } else if (lower === 'sitemap') {
      sitemaps.push(value)
    }
  }
  return { disallowed, sitemaps, raw }
}

export function robotsAllows(rules: RobotsRules | null, path: string): boolean {
  if (!rules) return true
  return !rules.disallowed.some((pattern) => path.startsWith(pattern))
}

export function parseHtml(html: string, pageUrl: string): AuditPage {
  const withoutScripts = html.replace(/<script[\s\S]*?<\/script>/gi, (match) =>
    /application\/ld\+json/i.test(match) ? match : '',
  )
  const title = (html.match(/<title[^>]*>([\s\S]*?)<\/title>/i)?.[1] ?? '').replace(/\s+/g, ' ').trim()
  const metaTag = (name: string) => {
    const pattern = new RegExp(`<meta[^>]+(?:name|property)=["']${name}["'][^>]*>`, 'i')
    const tag = html.match(pattern)?.[0] ?? ''
    return (tag.match(/content=["']([^"']*)["']/i)?.[1] ?? '').trim()
  }
  const description = metaTag('description')
  const headings = [...html.matchAll(/<h([1-6])[^>]*>([\s\S]*?)<\/h\1>/gi)].map((match) => ({
    level: Number(match[1]),
    text: match[2].replace(/<[^>]+>/g, '').replace(/\s+/g, ' ').trim(),
  }))
  const links = [...html.matchAll(/<a[^>]+href=["']([^"']+)["']/gi)]
    .map((match) => match[1])
    .filter((href) => href && !href.startsWith('#') && !href.startsWith('mailto:') && !href.startsWith('tel:') && !href.startsWith('javascript:'))
    .map((href) => {
      try {
        return new URL(href, pageUrl).href
      } catch {
        return ''
      }
    })
    .filter(Boolean)
  const images = [...html.matchAll(/<img[^>]*>/gi)].map((tag) => ({
    alt: (tag[0].match(/alt=["']([^"']*)["']/i)?.[1] ?? '').trim(),
    src: (tag[0].match(/src=["']([^"']*)["']/i)?.[1] ?? '').slice(0, 300),
  }))
  const jsonLd: Record<string, unknown>[] = []
  for (const match of html.matchAll(/<script[^>]+type=["']application\/ld\+json["'][^>]*>([\s\S]*?)<\/script>/gi)) {
    try {
      const parsed = JSON.parse(match[1])
      if (Array.isArray(parsed)) jsonLd.push(...parsed)
      else if (parsed && typeof parsed === 'object') {
        const graph = (parsed as { '@graph'?: Record<string, unknown>[] })['@graph']
        if (Array.isArray(graph)) jsonLd.push(...graph)
        else jsonLd.push(parsed)
      }
    } catch {
      // Invalid JSON-LD is reported as missing structured data by the checks.
    }
  }
  const textContent = withoutScripts
    .replace(/<style[\s\S]*?<\/style>/gi, '')
    .replace(/<[^>]+>/g, ' ')
    .replace(/\s+/g, ' ')
    .trim()
  return {
    url: pageUrl,
    status: 200,
    html,
    title,
    description,
    headings,
    links,
    images,
    jsonLd,
    hasCanonical: /<link[^>]+rel=["']canonical["']/i.test(html),
    hasOg: /<meta[^>]+property=["']og:/i.test(html),
    hasTwitter: /<meta[^>]+name=["']twitter:/i.test(html),
    hasMainLandmark: /<main[\s>]/i.test(html) || /role=["']main["']/i.test(html),
    hasNavLandmark: /<nav[\s>]/i.test(html) || /role=["']navigation["']/i.test(html),
    hasFooterLandmark: /<footer[\s>]/i.test(html) || /role=["']contentinfo["']/i.test(html),
    textContent,
    wordCount: textContent.split(/\s+/).filter(Boolean).length,
  }
}

export type CrawlResult = {
  origin: string
  mcpManifest: Record<string, unknown> | null
  notFoundStatus: number
  notFoundBody: string
  pages: AuditPage[]
  robots: RobotsRules | null
  robotsFound: boolean
  llmsTxt: string | null
  llmsTxtUrl: string
  sitemapFound: boolean
  sitemapInRobots: boolean
  sitemapUrl: string | null
  crawlableWithoutJs: boolean
  crawledFrom: string
}

export async function crawlSite(inputUrl: string): Promise<CrawlResult> {
  const url = await assertSafeUrl(inputUrl)
  const origin = url.origin
  const robots = await fetchRobots(origin)

  let llmsTxt: string | null = null
  try {
    const { response } = await safeFetch(new URL('/llms.txt', origin))
    if (response.ok) llmsTxt = (await response.text()).slice(0, 100_000)
  } catch {
    llmsTxt = null
  }

  let sitemapFound = false
  let sitemapUrl: string | null = null
  const sitemapCandidates = [
    ...robots?.sitemaps ?? [],
    new URL('/sitemap.xml', origin).href,
    new URL('/sitemap_index.xml', origin).href,
  ]
  for (const candidate of sitemapCandidates.slice(0, 4)) {
    try {
      const { response } = await safeFetch(new URL(candidate))
      if (response.ok && /xml/i.test(response.headers.get('content-type') ?? '') ) {
        sitemapFound = true
        sitemapUrl = candidate
        break
      }
    } catch {
      // continue to next candidate
    }
  }
  const sitemapInRobots = (robots?.sitemaps ?? []).length > 0

  // BFS from the entry page, same-host links only, respecting robots.txt.
  // Fetches up to 4 pages concurrently to keep the audit fast.
  const visited = new Set<string>()
  const queue = [url.href.split('#')[0]]
  const pages: AuditPage[] = []
  const host = url.hostname
  const CONCURRENCY = 4

  const fetchOne = async (next: string) => {
    if (visited.has(next)) return
    visited.add(next)
    let parsed: URL
    try { parsed = new URL(next) } catch { return }
    if (parsed.hostname !== host) return
    if (!robotsAllows(robots, parsed.pathname + parsed.search)) return
    try {
      const { response, finalUrl } = await safeFetch(parsed)
      const contentType = response.headers.get('content-type') ?? ''
      if (!response.ok || !/html/i.test(contentType)) return
      const html = (await response.text()).slice(0, MAX_HTML_BYTES)
      const page = parseHtml(html, finalUrl.href)
      pages.push(page)
      for (const link of page.links) {
        try {
          const parsedLink = new URL(link)
          if (parsedLink.hostname !== host) continue
          parsedLink.hash = ''
          const key = parsedLink.href
          if (!visited.has(key) && queue.length < MAX_PAGES * 3) queue.push(key)
        } catch {
          // skip malformed links
        }
      }
    } catch {
      // skip unreachable pages
    }
  }

  while (queue.length > 0 && pages.length < MAX_PAGES) {
    const batch = queue.splice(0, CONCURRENCY).filter((u) => !visited.has(u))
    if (batch.length === 0) continue
    await Promise.all(batch.map(fetchOne))
  }

  const crawlableWithoutJs =
    pages.length > 0 && pages[0].wordCount > 120

  // Probe well-known agent resources.
  let mcpManifest: Record<string, unknown> | null = null
  try {
    const { response } = await safeFetch(new URL('/.well-known/mcp.json', origin))
    if (response.ok) {
      const text = await response.text()
      try { mcpManifest = JSON.parse(text) } catch { mcpManifest = null }
    }
  } catch { mcpManifest = null }

  let notFoundStatus = 0
  let notFoundBody = ''
  try {
    const { response } = await safeFetch(new URL('/this-page-does-not-exist-aiagentship-audit', origin))
    notFoundStatus = response.status
    notFoundBody = (await response.text()).slice(0, 2000)
  } catch { notFoundStatus = 0; notFoundBody = '' }

  return {
    origin,
    mcpManifest,
    notFoundStatus,
    notFoundBody,
    pages,
    robots,
    robotsFound: robots !== null,
    llmsTxt,
    llmsTxtUrl: new URL('/llms.txt', origin).href,
    sitemapFound,
    sitemapInRobots,
    sitemapUrl,
    crawlableWithoutJs,
    crawledFrom: url.href,
  }
}
