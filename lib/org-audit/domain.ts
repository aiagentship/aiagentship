// Public-domain validation for visitor-supplied targets.
// Rejects IPs (v4/v6), localhost, private ranges, link-local, internal hostnames
// and reserved TLDs before anything is sent to a research provider.

export class UnsafeDomainError extends Error {
  readonly code: string
  constructor(message: string, code: string) {
    super(message)
    this.name = 'UnsafeDomainError'
    this.code = code
  }
}

/** Hostname suffixes that only ever resolve inside a private network. */
const BLOCKED_SUFFIXES = [
  '.localhost',
  '.local',
  '.internal',
  '.intranet',
  '.lan',
  '.corp',
  '.home',
  '.private',
  '.home.arpa',
]

/** Reserved TLDs that are never publicly delegatable. */
const BLOCKED_TLDS = ['.test', '.example', '.invalid', '.localhost', '.local', '.onion', '.i2p']

const BLOCKED_EXACT = new Set([
  'localhost',
  'localhost.localdomain',
  'ip6-localhost',
  'ip6-loopback',
  'intranet',
  'internal',
  'local',
  'lan',
  'corp',
])

const IPV4_RE = /^(\d{1,3})\.(\d{1,3})\.(\d{1,3})\.(\d{1,3})$/

function isIPv4(value: string): boolean {
  const match = IPV4_RE.exec(value)
  if (!match) return false
  return match.slice(1, 5).every((octet) => {
    const n = Number(octet)
    return n >= 0 && n <= 255 && String(n) === octet
  })
}

/** True for any address that must never be fetched from the public internet. */
function isPrivateIPv4(value: string): boolean {
  const parts = IPV4_RE.exec(value)?.slice(1, 5).map(Number)
  if (!parts) return true
  const [a, b] = parts
  if (a === 0) return true // 0.0.0.0/8
  if (a === 10) return true // 10.0.0.0/8
  if (a === 100 && b >= 64 && b <= 127) return true // CGNAT 100.64.0.0/10
  if (a === 127) return true // loopback
  if (a === 169 && b === 254) return true // link-local
  if (a === 172 && b >= 16 && b <= 31) return true // 172.16.0.0/12
  if (a === 192 && b === 168) return true // 192.168.0.0/16
  if (a === 192 && b === 0) return true // 192.0.0.0/24 + 192.0.2.0/24
  if (a === 198 && (b === 18 || b === 19)) return true // benchmarking
  if (a >= 224) return true // multicast + reserved + broadcast
  return false
}

function isIPv6(value: string): boolean {
  return value.includes(':')
}

function isPrivateIPv6(value: string): boolean {
  const lower = value.toLowerCase().replace(/^\[|\]$/g, '')
  if (lower === '::' || lower === '::1') return true
  // IPv4-mapped (::ffff:1.2.3.4 or ::ffff:0102:0304)
  const mapped = /^::ffff:(\d{1,3}(?:\.\d{1,3}){3})$/.exec(lower)
  if (mapped) return isPrivateIPv4(mapped[1])
  const mappedHex = /^::ffff:([0-9a-f]{1,4}):([0-9a-f]{1,4})$/.exec(lower)
  if (mappedHex) {
    const hi = Number.parseInt(mappedHex[1], 16)
    const lo = Number.parseInt(mappedHex[2], 16)
    return isPrivateIPv4(`${hi >> 8}.${hi & 0xff}.${lo >> 8}.${lo & 0xff}`)
  }
  // Unique local fc00::/7, link-local fe80::/10, multicast ff00::/8
  const first = Number.parseInt(lower.split(':').find((group) => group !== '') ?? '0', 16)
  if (lower.startsWith('fc') || lower.startsWith('fd')) return true
  if ((first & 0xfe00) === 0xfc00) return true
  if ((first & 0xffc0) === 0xfe80) return true
  if ((first & 0xff00) === 0xff00) return true
  return false
}

export type ParsedDomain = {
  /** Normalised hostname without `www.` or a trailing dot. */
  domain: string
  /** Canonical origin used for requests. */
  origin: string
  hostname: string
  port: string | null
}

/**
 * Parse and validate a visitor-supplied URL or hostname.
 * Throws UnsafeDomainError with a visitor-safe message.
 */
export function parsePublicDomain(input: unknown): ParsedDomain {
  const raw = String(input ?? '').trim()
  if (!raw) {
    throw new UnsafeDomainError('Enter a website URL, like yourcompany.com', 'empty')
  }
  if (raw.length > 400) {
    throw new UnsafeDomainError('That URL is too long. Enter a website URL, like yourcompany.com', 'too_long')
  }
  if (/[\s<>"'`\\^{}|]/.test(raw)) {
    throw new UnsafeDomainError('Enter a valid website URL, like yourcompany.com', 'invalid_chars')
  }
  // Credentials in a URL are never accepted.
  if (/^[a-z][a-z0-9+.-]*:\/\/[^/@]+@/i.test(raw)) {
    throw new UnsafeDomainError('Enter a website URL without a username or password.', 'credentials')
  }

  // IPv6 literals never reach URL parsing as a hostname; catch them explicitly.
  const unbracketed = raw.replace(/^\[|\]$/g, '')
  if (unbracketed.split(':').length >= 3 && /^[0-9a-f:.]+$/i.test(unbracketed)) {
    throw new UnsafeDomainError(
      'Enter your company domain, like yourcompany.com. IP addresses are not accepted.',
      'ip_address',
    )
  }

  const withScheme = /^[a-z][a-z0-9+.-]*:\/\//i.test(raw) ? raw : `https://${raw}`
  let url: URL
  try {
    url = new URL(withScheme)
  } catch {
    throw new UnsafeDomainError('Enter a valid website URL, like yourcompany.com', 'unparseable')
  }

  if (url.protocol !== 'http:' && url.protocol !== 'https:') {
    throw new UnsafeDomainError('Only http and https URLs can be audited.', 'protocol')
  }

  const hostname = url.hostname.toLowerCase().replace(/\.$/, '')
  if (!hostname) {
    throw new UnsafeDomainError('Enter a valid website URL, like yourcompany.com', 'no_host')
  }

  // Numeric or bracketed hosts are addresses, never company domains.
  if (hostname.startsWith('[') || isIPv4(hostname) || isIPv6(hostname)) {
    throw new UnsafeDomainError(
      'Enter your company domain, like yourcompany.com. IP addresses are not accepted.',
      'ip_address',
    )
  }

  if (BLOCKED_EXACT.has(hostname)) {
    throw new UnsafeDomainError(
      'That looks like an internal address. Enter your public company domain.',
      'internal_host',
    )
  }
  for (const suffix of BLOCKED_SUFFIXES) {
    if (hostname.endsWith(suffix)) {
      throw new UnsafeDomainError(
        'That looks like an internal address. Enter your public company domain.',
        'internal_host',
      )
    }
  }
  for (const tld of BLOCKED_TLDS) {
    if (hostname.endsWith(tld)) {
      throw new UnsafeDomainError('That domain is not a public website.', 'reserved_tld')
    }
  }

  // Single-label hostnames (no dot) are internal by definition.
  if (!hostname.includes('.')) {
    throw new UnsafeDomainError(
      'That looks like an internal address. Enter your public company domain.',
      'single_label',
    )
  }

  const labels = hostname.split('.')
  const tld = labels[labels.length - 1]
  if (labels.length < 2 || !/^[a-z]{2,63}$/.test(tld)) {
    throw new UnsafeDomainError('Enter a valid website URL, like yourcompany.com', 'bad_tld')
  }
  for (const label of labels) {
    if (!/^[a-z0-9]([a-z0-9-]{0,61}[a-z0-9])?$/.test(label)) {
      throw new UnsafeDomainError('Enter a valid website URL, like yourcompany.com', 'bad_label')
    }
  }

  // A port other than the defaults is unusual for a company site; refuse rather than probe.
  const port = url.port && !['80', '443'].includes(url.port) ? url.port : null
  if (port) {
    throw new UnsafeDomainError(
      'Enter your company domain without a port number, like yourcompany.com.',
      'port',
    )
  }

  const bare = hostname.replace(/^www\./, '')
  return {
    domain: bare,
    origin: `https://${bare}`,
    hostname,
    port,
  }
}

/** Convenience wrapper that returns null instead of throwing. */
export function tryParsePublicDomain(input: unknown): ParsedDomain | null {
  try {
    return parsePublicDomain(input)
  } catch {
    return null
  }
}

/**
 * True when a discovered URL is safe to hand to the research provider.
 * Keeps the crawl on the audited hostname and off social/login-gated pages.
 */
export function isAllowedTarget(candidate: string, rootDomain: string): boolean {
  let url: URL
  try {
    url = new URL(candidate)
  } catch {
    return false
  }
  if (url.protocol !== 'http:' && url.protocol !== 'https:') return false
  if (url.username || url.password) return false

  const host = url.hostname.toLowerCase().replace(/^www\./, '').replace(/\.$/, '')
  const root = rootDomain.toLowerCase().replace(/^www\./, '')
  // Same site only: exact host or a subdomain of the audited domain.
  if (host !== root && !host.endsWith(`.${root}`)) return false

  if (isIPv4(host) || isIPv6(host)) return false
  if (BLOCKED_EXACT.has(host)) return false
  for (const suffix of BLOCKED_SUFFIXES) if (host.endsWith(suffix)) return false

  const path = url.pathname.toLowerCase()
  // Never touch auth, admin, account or API surfaces.
  const blockedPaths = [
    '/login',
    '/signin',
    '/sign-in',
    '/logout',
    '/admin',
    '/wp-admin',
    '/wp-login',
    '/account',
    '/checkout',
    '/cart',
    '/cart/',
    '/basket',
    '/auth/',
    '/oauth/',
    '/api/',
    '/private/',
  ]
  if (blockedPaths.some((blocked) => path === blocked || path.startsWith(blocked))) return false

  // Session and token material never belongs in a research request.
  if (/[?&](session|token|auth|password|secret|api_key)=/i.test(url.search)) return false

  return true
}

/** Hosts we refuse to fetch outright, whatever the search results say. */
const NEVER_FETCH = [
  'linkedin.com',
  'facebook.com',
  'instagram.com',
  'x.com',
  'twitter.com',
  'tiktok.com',
  'glassdoor.com',
  'crunchbase.com',
  'app.lever.co',
  'boards.greenhouse.io',
]

export function isNeverFetchedHost(candidate: string): boolean {
  let host: string
  try {
    host = new URL(candidate).hostname.toLowerCase().replace(/^www\./, '')
  } catch {
    return true
  }
  return NEVER_FETCH.some((blocked) => host === blocked || host.endsWith(`.${blocked}`))
}
