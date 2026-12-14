// SSRF-safe fetcher for the public audit tool.
import dns from 'node:dns/promises'
import net from 'node:net'
import tls from 'node:tls'
import { AuditPage, InfrastructureInfo } from './types'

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
  infrastructure: InfrastructureInfo
}

const NS_PROVIDERS: [RegExp, string][] = [
  [/cloudflare\.com$/i, 'Cloudflare'],
  [/spaceship\.net$/i, 'Spaceship'],
  [/registrar-servers\.com$/i, 'Namecheap'],
  [/awsdns/i, 'AWS Route 53'],
  [/azure-dns/i, 'Azure DNS'],
  [/googledomains\.com$|google\.com$/i, 'Google Cloud DNS'],
  [/nsone\.net$/i, 'NS1'],
  [/dnsimple\.com$/i, 'DNSimple'],
  [/domaincontrol\.com$/i, 'GoDaddy'],
  [/digitalocean\.com$/i, 'DigitalOcean'],
  [/hetzner/i, 'Hetzner'],
  [/ovh\.net$/i, 'OVH'],
  [/vercel-dns\.com$/i, 'Vercel'],
]

function detectFromHeaders(headers: Record<string, string>): { hosting: string[]; server: string | null; powered_by: string | null } {
  const hosting = new Set<string>()
  const server = headers['server'] ?? null
  const powered = headers['x-powered-by'] ?? null
  const serverLower = (server ?? '').toLowerCase()

  if (headers['cf-ray'] || serverLower.includes('cloudflare')) hosting.add('Cloudflare')
  if (headers['x-vercel-id'] || serverLower === 'vercel') hosting.add('Vercel')
  if (headers['x-nf-request-id'] || serverLower.includes('netlify')) hosting.add('Netlify')
  if (headers['x-github-request-id'] || serverLower.includes('github.com')) hosting.add('GitHub Pages')
  if (headers['x-amz-cf-id'] || (headers['via'] ?? '').toLowerCase().includes('cloudfront')) hosting.add('AWS CloudFront')
  if (headers['x-azure-ref'] || headers['x-msedge-ref']) hosting.add('Azure')
  if ((headers['x-served-by'] ?? '').toLowerCase().includes('fastly') || headers['x-fastly-request-id']) hosting.add('Fastly')
  if (serverLower.includes('akamaighost') || headers['x-akamai-transformed']) hosting.add('Akamai')
  if (serverLower.includes('gws') || serverLower.includes('google frontend')) hosting.add('Google Cloud')
  if (serverLower.includes('nginx')) hosting.add('nginx')
  if (serverLower.includes('apache')) hosting.add('Apache')
  if (headers['x-cache'] && !hosting.size) hosting.add('CDN (unknown)')

  return { hosting: [...hosting], server, powered_by: powered }
}

function detectTech(html: string): string[] {
  const tech: string[] = []
  const has = (pattern: RegExp) => pattern.test(html)
  if (has(/_next\//) || has(/__NEXT_DATA__/)) tech.push('Next.js')
  if (has(/data-reactroot|react-dom/)) tech.push('React')
  if (has(/wp-content|wp-includes/)) tech.push('WordPress')
  if (has(/cdn\.shopify\.com|shopify/)) tech.push('Shopify')
  if (has(/webflow/)) tech.push('Webflow')
  if (has(/squarespace/)) tech.push('Squarespace')
  if (has(/wixstatic|wix\.com/)) tech.push('Wix')
  if (has(/framerusercontent|framer\.com/)) tech.push('Framer')
  if (has(/hs-scripts|hubspot/)) tech.push('HubSpot')
  if (has(/ghost\/?v?\d|ghost\.org/)) tech.push('Ghost')
  if (has(/drupal/i)) tech.push('Drupal')
  if (has(/svelte/i)) tech.push('Svelte')
  if (has(/__NUXT__/)) tech.push('Nuxt')
  if (has(/data-v-[a-f0-9]/)) tech.push('Vue')
  if (has(/astro-island|astro\.build/)) tech.push('Astro')
  if (has(/__GATSBY|gatsby/)) tech.push('Gatsby')
  if (has(/tailwind/i)) tech.push('Tailwind CSS')
  return tech
}

function detectAnalytics(html: string): string[] {
  const found: string[] = []
  const has = (pattern: RegExp) => pattern.test(html)
  if (has(/googletagmanager\.com/)) found.push('Google Tag Manager')
  if (has(/gtag\/js|G-[A-Z0-9]{6,}/)) found.push('Google Analytics 4')
  if (has(/connect\.facebook\.net|fbq\(/)) found.push('Meta Pixel')
  if (has(/static\.hotjar\.com/)) found.push('Hotjar')
  if (has(/clarity\.ms/)) found.push('Microsoft Clarity')
  if (has(/plausible\.io/)) found.push('Plausible')
  if (has(/usefathom\.com/)) found.push('Fathom')
  if (has(/posthog\.com/)) found.push('PostHog')
  if (has(/cdn\.segment\.com/)) found.push('Segment')
  if (has(/cdn\.mxpnl\.com/)) found.push('Mixpanel')
  if (has(/js\.hs-scripts\.com/)) found.push('HubSpot')
  if (has(/widget\.intercom\.io/)) found.push('Intercom')
  return found
}

async function tlsIssuer(hostname: string): Promise<string | null> {
  return new Promise((resolve) => {
    let done = false
    const finish = (value: string | null) => {
      if (!done) {
        done = true
        resolve(value)
      }
    }
    try {
      const socket = tls.connect({ host: hostname, servername: hostname, port: 443, timeout: 5_000 }, () => {
        const cert = socket.getPeerCertificate()
        const issuer = cert && cert.issuer ? [cert.issuer.O, cert.issuer.CN].filter(Boolean).join(' - ') : null
        finish(issuer || null)
        socket.end()
      })
      socket.on('error', () => finish(null))
      socket.on('timeout', () => {
        socket.destroy()
        finish(null)
      })
    } catch {
      finish(null)
    }
  })
}

async function detectInfrastructure(origin: string, headers: Record<string, string>, html: string): Promise<InfrastructureInfo> {
  const url = new URL(origin)
  const hostname = url.hostname
  let ip_addresses: string[] = []
  let nameservers: string[] = []
  try {
    const records = await dns.lookup(hostname, { all: true })
    ip_addresses = [...new Set(records.map((record) => record.address))].slice(0, 6)
  } catch {
    ip_addresses = []
  }
  try {
    nameservers = (await dns.resolveNs(hostname)).slice(0, 6)
  } catch {
    nameservers = []
  }
  const dnsMatch = nameservers.length
    ? NS_PROVIDERS.find(([pattern]) => nameservers.some((ns) => pattern.test(ns)))
    : undefined
  const dns_provider = dnsMatch ? dnsMatch[1] : nameservers.length ? nameservers[0].split('.').slice(-2).join('.') : null

  const headerStyle = detectFromHeaders(headers)
  const selectedHeaders: Record<string, string> = {}
  for (const key of ['server', 'via', 'x-powered-by', 'cf-ray', 'cf-cache-status', 'x-vercel-id', 'x-nf-request-id', 'x-github-request-id', 'x-amz-cf-id', 'x-served-by', 'x-cache', 'alt-svc']) {
    if (headers[key]) selectedHeaders[key] = headers[key].slice(0, 120)
  }
  const hosting = new Set(headerStyle.hosting)
  const tech = detectTech(html)
  if (tech.includes('Shopify')) hosting.add('Shopify')
  if (tech.includes('Squarespace')) hosting.add('Squarespace')
  if (tech.includes('Wix')) hosting.add('Wix')
  if (tech.includes('Webflow')) hosting.add('Webflow')
  if (tech.includes('Vercel')) hosting.add('Vercel')

  return {
    hosting: [...hosting],
    dns_provider,
    nameservers,
    ip_addresses,
    tls_issuer: url.protocol === 'https:' ? await tlsIssuer(hostname) : null,
    server: headerStyle.server,
    powered_by: headerStyle.powered_by,
    detected_tech: tech,
    analytics: detectAnalytics(html),
    headers: selectedHeaders,
  }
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
  const host = url.hostname.replace(/^www\./, '')
  const CONCURRENCY = 4
  let homeHeaders: Record<string, string> = {}

  const fetchOne = async (next: string) => {
    if (visited.has(next)) return
    visited.add(next)
    let parsed: URL
    try { parsed = new URL(next) } catch { return }
    if (parsed.hostname.replace(/^www\./, '') !== host) return
    if (!robotsAllows(robots, parsed.pathname + parsed.search)) return
    try {
      const { response, finalUrl } = await safeFetch(parsed)
      const contentType = response.headers.get('content-type') ?? ''
      if (!response.ok || !/html/i.test(contentType)) return
      if (Object.keys(homeHeaders).length === 0) homeHeaders = Object.fromEntries(response.headers.entries())
      const html = (await response.text()).slice(0, MAX_HTML_BYTES)
      const page = parseHtml(html, finalUrl.href)
      pages.push(page)
      for (const link of page.links) {
        try {
          const parsedLink = new URL(link)
          if (parsedLink.hostname.replace(/^www\./, '') !== host) continue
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

  const infrastructure = await detectInfrastructure(origin, homeHeaders, pages[0]?.html ?? '')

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
    infrastructure,
  }
}
