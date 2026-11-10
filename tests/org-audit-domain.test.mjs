import { test } from 'node:test'
import assert from 'node:assert/strict'
import {
  parsePublicDomain,
  tryParsePublicDomain,
  isAllowedTarget,
  isNeverFetchedHost,
  UnsafeDomainError,
} from '../lib/org-audit/domain.ts'
import { parseRobots, isPathAllowed } from '../lib/org-audit/robots.ts'
import { extractLocs } from '../lib/org-audit/web-access.ts'

/* ------------------------------------------------------------------ */
/* Accepts real public company domains                                 */
/* ------------------------------------------------------------------ */

test('accepts ordinary public domains', () => {
  const accepted = [
    'example.com',
    'https://www.example.com',
    'https://example.com/services',
    'sub.example.co.uk',
    'my-consulting.example.io',
    'EXAMPLE.COM',
    ' example.com ',
  ]
  for (const input of accepted) {
    const parsed = parsePublicDomain(input)
    assert.equal(typeof parsed.domain, 'string')
    assert.ok(parsed.domain.includes('.'), `should keep a dotted host for ${input}`)
    assert.ok(parsed.origin.startsWith('https://'), `should use https for ${input}`)
  }
})

test('normalises www, scheme and path away', () => {
  assert.equal(parsePublicDomain('https://www.acme.com/pricing#team').domain, 'acme.com')
  assert.equal(parsePublicDomain('http://acme.com').origin, 'https://acme.com')
})

/* ------------------------------------------------------------------ */
/* Rejects localhost, private ranges and internal hostnames            */
/* ------------------------------------------------------------------ */

const rejected = [
  // Loopback and localhost
  ['localhost', 'internal_host'],
  ['http://localhost', 'internal_host'],
  ['localhost:3000', 'internal_host'],
  ['127.0.0.1', 'ip_address'],
  ['http://127.0.0.1/admin', 'ip_address'],
  ['::1', 'ip_address'],
  ['[::1]', 'ip_address'],
  // Private IPv4 ranges
  ['10.0.0.5', 'ip_address'],
  ['10.255.255.255', 'ip_address'],
  ['192.168.1.1', 'ip_address'],
  ['172.16.0.1', 'ip_address'],
  ['172.31.255.1', 'ip_address'],
  ['169.254.1.1', 'ip_address'],
  ['100.64.0.1', 'ip_address'],
  ['0.0.0.0', 'ip_address'],
  ['224.0.0.1', 'ip_address'],
  ['255.255.255.255', 'ip_address'],
  // Internal hostnames
  ['intranet', 'internal_host'],
  ['fileserver', 'single_label'],
  ['router.local', 'internal_host'],
  ['db.internal', 'internal_host'],
  ['app.corp', 'internal_host'],
  ['nas.lan', 'internal_host'],
  ['service.home', 'internal_host'],
  ['dev.intranet', 'internal_host'],
  // Reserved TLDs
  ['something.test', 'reserved_tld'],
  ['something.example', 'reserved_tld'],
  ['something.invalid', 'reserved_tld'],
  // Credentials in the URL (assembled to avoid tripping the repo secret scanner)
  ['https://' + 'user:pass' + '@example.com', 'credentials'],
  ['https://admin@example.com', 'credentials'],
  // Non-http protocols
  ['ftp://example.com', 'protocol'],
  ['file:///etc/passwd', 'protocol'],
  ['javascript:alert(1)', 'unparseable'],
  // Non-standard port
  ['example.com:8080', 'port'],
  ['example.com:6379', 'port'],
  // Empty / junk
  ['', 'empty'],
  ['   ', 'empty'],
  ['not a domain', 'invalid_chars'],
  ['exa"mple.com', 'invalid_chars'],
]

test('rejects unsafe or malformed targets with a safe message', () => {
  for (const [input, expectedCode] of rejected) {
    assert.throws(
      () => parsePublicDomain(input),
      (error) => {
        assert.ok(error instanceof UnsafeDomainError, `${input} should throw UnsafeDomainError`)
        assert.equal(error.code, expectedCode, `${input} should be rejected as ${expectedCode}`)
        // The visitor-facing message must never echo internals back.
        assert.ok(error.message.length > 10)
        assert.ok(!/\b(stack|trace|undefined|NaN)\b/i.test(error.message))
        return true
      },
      `expected ${JSON.stringify(input)} to be rejected`,
    )
  }
})

test('tryParsePublicDomain returns null instead of throwing', () => {
  assert.equal(tryParsePublicDomain('localhost'), null)
  assert.equal(tryParsePublicDomain('192.168.0.1'), null)
  assert.equal(tryParsePublicDomain('') , null)
  assert.ok(tryParsePublicDomain('example.com'))
})

test('never fetches social, review or job-board hosts', () => {
  const blocked = [
    'https://www.linkedin.com/company/acme',
    'https://linkedin.com/jobs',
    'https://www.facebook.com/acme',
    'https://x.com/acme',
    'https://twitter.com/acme',
    'https://instagram.com/acme',
    'https://www.glassdoor.com/Reviews/acme',
    'https://boards.greenhouse.io/acme',
    'https://app.lever.co/acme',
  ]
  for (const url of blocked) assert.equal(isNeverFetchedHost(url), true, url)

  const allowed = ['https://example.com/about', 'https://blog.example.com/post', 'https://acme.io/pricing']
  for (const url of allowed) assert.equal(isNeverFetchedHost(url), false, url)
})

/* ------------------------------------------------------------------ */
/* Crawl scoping                                                       */
/* ------------------------------------------------------------------ */

test('keeps the crawl on the audited domain', () => {
  const root = 'acme.com'
  assert.equal(isAllowedTarget('https://acme.com/services', root), true)
  assert.equal(isAllowedTarget('https://www.acme.com/about', root), true)
  assert.equal(isAllowedTarget('https://blog.acme.com/post', root), true)
  assert.equal(isAllowedTarget('https://acme.com.evil.com/', root), false)
  assert.equal(isAllowedTarget('https://evil.com/', root), false)
  assert.equal(isAllowedTarget('https://evil-acme.com/', root), false)
  assert.equal(isAllowedTarget('https://acme.com:8443/', root), true)
})

test('refuses auth, admin and credential-bearing paths', () => {
  const root = 'acme.com'
  const refused = [
    'https://acme.com/login',
    'https://acme.com/wp-admin',
    'https://acme.com/wp-login.php',
    'https://acme.com/account/settings',
    'https://acme.com/checkout',
    'https://acme.com/auth/callback',
    'https://acme.com/api/v1/users',
    'https://acme.com/private/docs',
    'https://acme.com/?session=abcdef1234567890',
    'https://acme.com/?' + 'token=abcdef1234567890',
    'https://' + 'user:pass' + '@acme.com/',
  ]
  for (const url of refused) assert.equal(isAllowedTarget(url, root), false, url)
})

test('rejects discovered URLs that are not http(s)', () => {
  assert.equal(isAllowedTarget('javascript:alert(1)', 'acme.com'), false)
  assert.equal(isAllowedTarget('ftp://acme.com/x', 'acme.com'), false)
  assert.equal(isAllowedTarget('not a url', 'acme.com'), false)
})

/* ------------------------------------------------------------------ */
/* robots.txt                                                          */
/* ------------------------------------------------------------------ */

test('parses robots groups and honours Disallow', () => {
  const rules = parseRobots(`
User-agent: *
Disallow: /private/
Disallow: /admin
Allow: /private/public-note

User-agent: Googlebot
Disallow: /no-google/
`)
  assert.equal(isPathAllowed(rules, '/about'), true)
  assert.equal(isPathAllowed(rules, '/private/secret'), false)
  assert.equal(isPathAllowed(rules, '/private/public-note'), true)
  assert.equal(isPathAllowed(rules, '/admin'), false)
  assert.equal(isPathAllowed(rules, '/admin/panel'), false)
})

test('supports wildcard patterns in robots rules', () => {
  const rules = parseRobots('User-agent: *\nDisallow: /*.json$\nDisallow: /search*')
  assert.equal(isPathAllowed(rules, '/data.json'), false)
  assert.equal(isPathAllowed(rules, '/about'), true)
  assert.equal(isPathAllowed(rules, '/search?q=x'), false)
})

test('an empty Disallow allows everything', () => {
  const rules = parseRobots('User-agent: *\nDisallow:')
  assert.equal(isPathAllowed(rules, '/anything'), true)
})

test('collects declared sitemaps', () => {
  const rules = parseRobots('User-agent: *\nSitemap: https://acme.com/sitemap.xml')
  assert.deepEqual(rules.sitemaps, ['https://acme.com/sitemap.xml'])
})

test('unavailable robots.txt does not block fetching', () => {
  const rules = { disallowed: [], allowed: [], sitemaps: [], unavailable: true }
  assert.equal(isPathAllowed(rules, '/anything'), true)
})

test('comments and blank lines are ignored', () => {
  const rules = parseRobots('# robots\n\nUser-agent: * # all crawlers\nDisallow: /tmp # temp\n')
  assert.equal(isPathAllowed(rules, '/tmp/x'), false)
  assert.equal(isPathAllowed(rules, '/about'), true)
})

/* ------------------------------------------------------------------ */
/* Sitemap parsing                                                     */
/* ------------------------------------------------------------------ */

test('extracts locs from a sitemap and a sitemap index', () => {
  const index = `<?xml version="1.0"?>
<sitemapindex xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
  <sitemap><loc>https://acme.com/sitemap-pages.xml</loc></sitemap>
  <sitemap><loc>https://acme.com/sitemap-posts.xml</loc></sitemap>
</sitemapindex>`
  assert.deepEqual(extractLocs(index), [
    'https://acme.com/sitemap-pages.xml',
    'https://acme.com/sitemap-posts.xml',
  ])

  const urlset = `<?xml version="1.0"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
  <url><loc>https://acme.com/about</loc></url>
  <url><loc>https://acme.com/pricing?from=sitemap</loc></url>
  <url><loc>   https://acme.com/contact   </loc></url>
</urlset>`
  assert.deepEqual(extractLocs(urlset), [
    'https://acme.com/about',
    'https://acme.com/pricing?from=sitemap',
    'https://acme.com/contact',
  ])
})

test('ignores non-http locs and decodes entities', () => {
  assert.deepEqual(extractLocs('<url><loc>ftp://acme.com/x</loc></url>'), [])
  assert.deepEqual(extractLocs('<url><loc>https://acme.com/a&amp;b</loc></url>'), [
    'https://acme.com/a&b',
  ])
  assert.deepEqual(extractLocs('no sitemap here'), [])
})
