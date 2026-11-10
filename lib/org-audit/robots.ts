// Minimal robots.txt handling: fetch once per run, honour Disallow for our own
// fetches, and keep a list of what we skipped so the visitor can see it.

export type RobotsRules = {
  /** Disallowed path prefixes for the `*` agent group (and ours if specified). */
  disallowed: string[]
  allowed: string[]
  /** Sitemaps declared by the file. */
  sitemaps: string[]
  /** True when robots.txt itself could not be read — we then fetch nothing blocked. */
  unavailable: boolean
}

const EMPTY: RobotsRules = { disallowed: [], allowed: [], sitemaps: [], unavailable: true }

/**
 * Parse robots.txt for a single user-agent group.
 * Uses longest-match-wins between Allow and Disallow, with `*` wildcards.
 */
export function parseRobots(text: string, userAgent = '*'): RobotsRules {
  const lines = String(text ?? '')
    .split(/\r?\n/)
    .map((line) => line.replace(/#.*$/, '').trim())
    .filter(Boolean)

  const groups: { agents: string[]; rules: { allow: boolean; path: string }[] }[] = []
  let current: { agents: string[]; rules: { allow: boolean; path: string }[] } | null = null
  let expectRules = false
  const sitemaps: string[] = []

  for (const line of lines) {
    const [rawKey, ...rest] = line.split(':')
    const key = rawKey.trim().toLowerCase()
    const value = rest.join(':').trim()

    if (key === 'sitemap') {
      if (value) sitemaps.push(value)
      continue
    }
    if (key === 'user-agent') {
      if (!current || expectRules) {
        current = { agents: [], rules: [] }
        groups.push(current)
        expectRules = false
      }
      current.agents.push(value.toLowerCase())
      continue
    }
    if (key === 'allow' || key === 'disallow') {
      if (!current) {
        current = { agents: ['*'], rules: [] }
        groups.push(current)
      }
      expectRules = true
      // An empty Disallow means "allow everything" and is not a rule.
      if (key === 'disallow' && value === '') continue
      current.rules.push({ allow: key === 'allow', path: value || '/' })
    }
  }

  const ua = userAgent.toLowerCase()
  const applicable = groups.filter(
    (group) => group.agents.includes(ua) || group.agents.some((agent) => agent === '*'),
  )
  // Prefer a group that names us exactly over the wildcard group.
  const exact = groups.filter((group) => group.agents.includes(ua))
  const chosen = exact.length ? exact : applicable

  const disallowed: string[] = []
  const allowed: string[] = []
  for (const group of chosen) {
    for (const rule of group.rules) {
      if (rule.allow) allowed.push(rule.path)
      else disallowed.push(rule.path)
    }
  }
  return { disallowed, allowed, sitemaps, unavailable: false }
}

/** Convert a robots path pattern (`/blog/*`, `/a$b`) into a RegExp source. */
function patternToRegex(pattern: string): string {
  let source = ''
  for (const char of pattern) {
    if (char === '*') source += '.*'
    else if (char === '$') source += '$'
    else source += char.replace(/[.+?^${}()|[\]\\]/g, '\\$&')
  }
  return source
}

function matches(path: string, patterns: string[]): { matched: boolean; length: number } {
  let best = { matched: false, length: -1 }
  for (const pattern of patterns) {
    if (pattern === '') continue
    try {
      const re = new RegExp(`^${patternToRegex(pattern)}`)
      const match = re.exec(path)
      if (match) {
        const length = pattern.replace(/\*/g, '').length
        if (!best.matched || length > best.length) best = { matched: true, length }
      }
    } catch {
      // A malformed pattern must not break the whole check.
    }
  }
  return best
}

/** Longest-match-wins decision for a path under the parsed rules. */
export function isPathAllowed(rules: RobotsRules, path: string): boolean {
  if (rules.unavailable) return true
  const target = path || '/'
  const allow = matches(target, rules.allowed)
  const disallow = matches(target, rules.disallowed)
  if (!disallow.matched) return true
  if (allow.matched && allow.length >= disallow.length) return true
  return false
}

/** Read robots.txt through the provider, returning rules plus the raw sitemap list. */
export async function loadRobots(
  fetchText: (url: string) => Promise<{ ok: boolean; text: string }>,
  origin: string,
): Promise<RobotsRules> {
  try {
    const result = await fetchText(`${origin}/robots.txt`)
    if (!result.ok) return { ...EMPTY, unavailable: true, sitemaps: [] }
    return parseRobots(result.text)
  } catch {
    return { ...EMPTY }
  }
}
