// Automated AI-readiness checks and scoring.
// Weights: Discovery 40%, Data Quality 40%, Actionability 20%.
import { CheckResult, AuditPage, CheckStatus } from './types'
import { CrawlResult, parseRobots } from './crawler'

const STATUS_SCORE: Record<CheckStatus, number> = { pass: 100, warning: 50, fail: 0, 'not-applicable': 0 }
const WEIGHTS = { discovery: 40, 'data-quality': 40, actionability: 20 } as const

function check(
  id: string,
  category: CheckResult['category'],
  title: string,
  status: CheckStatus,
  explanation: string,
  businessImpact: string,
  extra?: Partial<CheckResult>,
  evidence?: string,
): CheckResult {
  return { id, category, title, status, explanation, businessImpact, evidence, ...extra }
}

// ─── Discovery (40%) ─────────────────────────────────────────────────

function discoveryChecks(crawl: CrawlResult): CheckResult[] {
  const { robots, pages } = crawl
  const home = pages[0]
  const checks: CheckResult[] = []

  checks.push(
    check(
      'robots-txt',
      'discovery',
      'robots.txt exists and is valid',
      crawl.robotsFound ? 'pass' : 'fail',
      crawl.robotsFound
        ? 'A robots.txt file was found and parsed successfully.'
        : 'No robots.txt file was found at the site root.',
      'robots.txt is the first file AI crawlers read to learn what they may access. Without it, crawler behavior is undefined and some agents may skip the site.',
      crawl.robotsFound
        ? {}
        : {
            fix: 'Publish a robots.txt at your domain root that allows the AI crawlers you want.',
            code: {
              language: 'plaintext',
              label: 'robots.txt starter',
              snippet: `User-agent: *\nAllow: /\n\n# AI crawlers\nUser-agent: GPTBot\nAllow: /\n\nUser-agent: OAI-SearchBot\nAllow: /\n\nUser-agent: ClaudeBot\nAllow: /\n\nUser-agent: PerplexityBot\nAllow: /\n\nUser-agent: Google-Extended\nAllow: /\n\nSitemap: https://www.yourcompany.com/sitemap.xml`,
            },
          },
      crawl.origin + '/robots.txt',
    ),
  )

  const botAccess = [
    ['GPTBot', 'GPTBot', 'OpenAI / ChatGPT'],
    ['OAI-SearchBot', 'OAI-SearchBot', 'OpenAI search'],
    ['ClaudeBot', 'ClaudeBot', 'Anthropic / Claude'],
    ['Google-Extended', 'Google-Extended', 'Google AI features'],
    ['PerplexityBot', 'PerplexityBot', 'Perplexity'],
  ] as const

  for (const [id, agent, label] of botAccess) {
    let status: CheckStatus = 'warning'
    let explanation = `No explicit rule for ${agent} was found in robots.txt; access depends on the crawler's default handling.`
    if (robots) {
      const raw = robots.raw.toLowerCase()
      const hasAgentBlock = raw.includes(agent.toLowerCase())
      const disallowsAll = new RegExp(`${agent.toLowerCase()}[\\s\\S]{0,200}?disallow:\\s*/\\s*($|\\n)`, 'i').test(raw)
      if (hasAgentBlock && !disallowsAll) {
        status = 'pass'
        explanation = `${agent} is explicitly allowed in robots.txt.`
      } else if (disallowsAll) {
        status = 'fail'
        explanation = `${agent} is blocked in robots.txt (Disallow: /).`
      } else if (raw.includes('user-agent: *') && /disallow:\s*\/\s*($|\n)/i.test(raw)) {
        status = 'fail'
        explanation = `The wildcard rule blocks all crawlers, including ${agent}.`
      }
    }
    checks.push(
      check(
        `bot-${id}`,
        'discovery',
        `${label} (${agent}) access`,
        status,
        explanation,
        `If ${label} cannot crawl your site, assistants in that ecosystem cannot ground answers in your real content and may describe you from third-party sources instead.`,
        status === 'pass'
          ? {}
          : {
              fix: `Allow ${agent} in robots.txt unless you have a deliberate reason not to.`,
              code: {
                language: 'plaintext',
                label: 'robots.txt rule',
                snippet: `User-agent: ${agent}\nAllow: /`,
              },
            },
        crawl.origin + '/robots.txt',
      ),
    )
  }

  checks.push(
    check(
      'xml-sitemap',
      'discovery',
      'XML sitemap exists',
      crawl.sitemapFound ? 'pass' : 'fail',
      crawl.sitemapFound
        ? `A sitemap was found at ${crawl.sitemapUrl}.`
        : 'No XML sitemap was discovered at the standard locations.',
      'A sitemap helps all crawlers, search and AI, discover your important pages without guessing.',
      crawl.sitemapFound
        ? {}
        : {
            fix: 'Generate an XML sitemap listing your public pages and publish it at /sitemap.xml.',
          },
      crawl.sitemapUrl ?? crawl.origin + '/sitemap.xml',
    ),
    check(
      'sitemap-in-robots',
      'discovery',
      'Sitemap referenced in robots.txt',
      crawl.sitemapInRobots ? 'pass' : crawl.sitemapFound ? 'warning' : 'fail',
      crawl.sitemapInRobots
        ? 'robots.txt points crawlers to the sitemap.'
        : 'robots.txt does not reference the sitemap, so crawlers must guess its location.',
      'The sitemap reference in robots.txt is the canonical way crawlers of every kind find your sitemap.',
      crawl.sitemapInRobots
        ? {}
        : {
            fix: 'Add a Sitemap line to robots.txt.',
            code: {
              language: 'plaintext',
              label: 'robots.txt',
              snippet: `Sitemap: ${crawl.origin}/sitemap.xml`,
            },
          },
      crawl.origin + '/robots.txt',
    ),
    check(
      'llms-txt',
      'discovery',
      'llms.txt exists and is well-formed',
      crawl.llmsTxt ? (crawl.llmsTxt.trim().startsWith('#') ? 'pass' : 'warning') : 'fail',
      crawl.llmsTxt
        ? crawl.llmsTxt.trim().startsWith('#')
          ? 'llms.txt was found and starts with a markdown heading.'
          : 'llms.txt exists but does not follow the recommended markdown format (no top-level heading).'
        : 'No llms.txt file was found.',
      'llms.txt is a curated map of your important pages for AI systems. It is a preparedness and clarity signal, not a ranking factor.',
      crawl.llmsTxt
        ? {}
        : {
            fix: 'Publish an llms.txt summarizing your company and linking key pages.',
            code: {
              language: 'markdown',
              label: 'llms.txt starter',
              snippet: `# Your Company\n\n> One sentence describing what you do and who it is for.\n\n## Products and services\n- [Services](${crawl.origin}/services): what you sell\n- [Pricing](${crawl.origin}/pricing): how it is priced\n\n## Company\n- [About](${crawl.origin}/about): who you are\n- [FAQ](${crawl.origin}/faq): common questions\n- [Contact](${crawl.origin}/contact): how to reach you`,
            },
          },
      crawl.llmsTxtUrl,
    ),
    check(
      'no-js-crawlable',
      'discovery',
      'Important pages are crawlable without JavaScript rendering',
      crawl.crawlableWithoutJs ? 'pass' : 'warning',
      crawl.crawlableWithoutJs
        ? 'The homepage returns meaningful text content in raw HTML.'
        : 'Pages returned very little text without JavaScript rendering; some AI crawlers may see an empty shell.',
      'Many AI crawlers do not run JavaScript. If your content only appears after hydration, those systems may miss it entirely.',
      crawl.crawlableWithoutJs
        ? {}
        : {
            fix: 'Server-render or statically generate key pages so raw HTML contains titles, headings, and body copy.',
          },
      home?.url,
    ),
  )

  // MCP manifest check
  const mcpManifest = crawl.mcpManifest as { tools?: unknown[] } | null
  const mcpTools = Array.isArray(mcpManifest?.tools) ? mcpManifest!.tools : []
  checks.push(
    check(
      'mcp-manifest',
      'discovery',
      'MCP manifest and tool listing',
      mcpTools.length > 0 ? 'pass' : 'warning',
      mcpTools.length > 0
        ? 'MCP manifest found at /.well-known/mcp.json exposing ' + mcpTools.length + ' tool(s).'
        : 'No MCP manifest found at /.well-known/mcp.json, or it exposes no tools.',
      'An MCP manifest lets compatible agents discover your tools without scraping. Even a small read-only set (pricing, FAQ, audit availability) makes the site agent-operable.',
      mcpTools.length > 0 ? {} : { fix: 'Publish a /.well-known/mcp.json declaring your read-only MCP tools, and expose them via /api/mcp.' },
      crawl.origin + '/.well-known/mcp.json',
    ),
  )

  // Agent-friendly 404
  const notFoundHasMarkdown = /text\/markdown/i.test(crawl.notFoundBody) || /^#\s/m.test(crawl.notFoundBody) || /llms\.txt/i.test(crawl.notFoundBody)
  checks.push(
    check(
      'agent-friendly-404',
      'discovery',
      'Agent-friendly 404 responses',
      crawl.notFoundStatus === 404 && notFoundHasMarkdown ? 'pass' : crawl.notFoundStatus === 404 ? 'warning' : 'fail',
      crawl.notFoundStatus === 404
        ? notFoundHasMarkdown
          ? 'Missing pages return 404 with a markdown body agents can parse.'
          : 'Missing pages return 404, but the body is not markdown or does not help an agent recover.'
        : 'Missing pages did not return a clean 404 status.',
      'Agents frequently hit dead links. A 404 with a short markdown body (site map, where to look next) lets them recover instead of stalling.',
      crawl.notFoundStatus === 404 && notFoundHasMarkdown ? {} : { fix: 'Return a 404 status with a short markdown body listing your key pages and /llms.txt.' },
      crawl.origin + '/this-page-does-not-exist',
    ),
  )

  // og:image metadata check
  const hasOgImage = /<meta[^>]+property=["']og:image["']/i.test(home?.html ?? '')
  checks.push(
    check(
      'og-image',
      'data-quality',
      'Open Graph image (og:image)',
      hasOgImage ? 'pass' : 'warning',
      hasOgImage ? 'An og:image meta tag was found on the homepage.' : 'No og:image meta tag was found on the homepage.',
      'og:image gives AI assistants and social previews a visual anchor. Missing it reduces click-through and makes the site harder to represent in rich cards.',
      hasOgImage ? {} : { fix: 'Add <meta property="og:image" content="https://www.yourcompany.com/og.png" /> to your homepage head.' },
      crawl.origin,
    ),
  )

  // JSON-LD Organization completeness
  const orgSchema = (home?.jsonLd ?? []).find((j) => {
    const t = (j as { '@type'?: string })['@type']
    return t === 'Organization' || (Array.isArray(t) && t.includes('Organization'))
  }) as Record<string, unknown> | undefined
  const orgFields = ['url', 'sameAs', 'logo', 'address', 'contactPoint']
  const orgPresent = orgFields.filter((f) => orgSchema && orgSchema[f] !== undefined)
  checks.push(
    check(
      'org-schema-completeness',
      'data-quality',
      'Organization schema completeness',
      orgPresent.length >= 3 ? 'pass' : orgPresent.length >= 1 ? 'warning' : 'fail',
      orgSchema
        ? 'Organization schema found with ' + orgPresent.length + ' of ' + orgFields.length + ' recommended fields (' + orgFields.join(', ') + ').'
        : 'No Organization JSON-LD schema found on the homepage.',
      'Complete Organization schema (url, sameAs, logo, address, contactPoint) lets agents disambiguate your brand and verify legitimacy.',
      orgPresent.length >= 3 ? {} : { fix: 'Add url, sameAs, logo, address, and contactPoint to your Organization JSON-LD.' },
      crawl.origin,
    ),
  )

  // Schema type breadth
  const schemaTypes = new Set((home?.jsonLd ?? []).map((j) => (j as { '@type'?: string })['@type']).filter(Boolean))
  const hasFaq = schemaTypes.has('FAQPage')
  const hasService = schemaTypes.has('Service') || schemaTypes.has('ProfessionalService')
  checks.push(
    check(
      'schema-type-breadth',
      'data-quality',
      'Schema type breadth',
      hasFaq && hasService ? 'pass' : hasFaq || hasService ? 'warning' : 'fail',
      'Schema types found: ' + (schemaTypes.size ? [...schemaTypes].join(', ') : 'none') + '.',
      'Broad schema coverage (Organization, Service, FAQPage, Article) lets agents answer a wider range of questions about your business.',
      hasFaq && hasService ? {} : { fix: 'Add FAQPage and Service (or ProfessionalService) JSON-LD to your homepage.' },
      crawl.origin,
    ),
  )

  // MCP manifest handshake
  const mcpHandshake = mcpTools.length > 0
  checks.push(
    check(
      'mcp-handshake',
      'actionability',
      'MCP manifest handshake',
      mcpHandshake ? 'pass' : 'warning',
      mcpHandshake ? 'MCP manifest exposes ' + mcpTools.length + ' tool(s).' : 'MCP manifest missing or empty.',
      'A working MCP manifest lets agents call your tools. A broken handshake means agents cannot use the integration.',
      mcpHandshake ? {} : { fix: 'Ensure /.well-known/mcp.json is valid JSON with a tools array, and /api/mcp responds to initialize and tools/list.' },
      crawl.origin + '/.well-known/mcp.json',
    ),
  )

  return checks
}

// ─── Data Quality (40%) ──────────────────────────────────────────────

function dataQualityChecks(crawl: CrawlResult): CheckResult[] {
  const pages = crawl.pages
  const checks: CheckResult[] = []
  const home = pages[0]

  if (!home) {
    return [
      check('data-quality-unavailable', 'data-quality', 'Page content analysis', 'fail', 'No pages could be crawled, so content quality could not be assessed.', 'Without crawlable content, no AI system can evaluate your site.'),
    ]
  }

  const titles = pages.map((page) => page.title.toLowerCase()).filter(Boolean)
  const uniqueTitles = new Set(titles)
  checks.push(
    check(
      'title-tags',
      'data-quality',
      'Unique title tags',
      titles.length === 0 ? 'fail' : uniqueTitles.size === titles.length ? 'pass' : 'warning',
      titles.length === 0
        ? 'No title tags were found on crawled pages.'
        : uniqueTitles.size === titles.length
          ? `All ${titles.length} crawled pages have unique titles.`
          : `${titles.length - uniqueTitles.size} crawled pages share duplicate titles.`,
      'Titles are the first signal AI systems use to understand what a page is about. Duplicate titles make pages indistinguishable.',
      uniqueTitles.size === titles.length
        ? {}
        : {
            fix: 'Give every page a unique, descriptive title tag.',
            code: { language: 'html', label: 'Title tag', snippet: '<title>Specific page topic | Your Company</title>' },
          },
      home.url,
    ),
    check(
      'meta-descriptions',
      'data-quality',
      'Meta descriptions',
      pages.every((page) => page.description) ? 'pass' : pages.some((page) => page.description) ? 'warning' : 'fail',
      `${pages.filter((page) => page.description).length} of ${pages.length} crawled pages have a meta description.`,
      'Meta descriptions are quoted and summarized by AI systems; they shape the first sentence others say about your page.',
      pages.every((page) => page.description)
        ? {}
        : {
            fix: 'Write a clear one-to-two-sentence meta description for every key page.',
            code: {
              language: 'html',
              label: 'Meta description',
              snippet: '<meta name="description" content="What this page offers and who it is for.">',
            },
          },
      home.url,
    ),
    check(
      'canonical-tags',
      'data-quality',
      'Canonical tags',
      pages.every((page) => page.hasCanonical) ? 'pass' : pages.some((page) => page.hasCanonical) ? 'warning' : 'fail',
      `${pages.filter((page) => page.hasCanonical).length} of ${pages.length} crawled pages declare a canonical URL.`,
      'Canonical tags tell AI systems which URL is the real version of a page, preventing duplicate or wrong summaries.',
      pages.every((page) => page.hasCanonical)
        ? {}
        : {
            fix: 'Add a canonical link tag to every page.',
            code: { language: 'html', label: 'Canonical tag', snippet: '<link rel="canonical" href="https://www.yourcompany.com/page">' },
          },
      home.url,
    ),
    check(
      'open-graph',
      'data-quality',
      'OpenGraph tags',
      pages.every((page) => page.hasOg) ? 'pass' : pages.some((page) => page.hasOg) ? 'warning' : 'fail',
      `${pages.filter((page) => page.hasOg).length} of ${pages.length} crawled pages include OpenGraph tags.`,
      'OpenGraph tags control how your pages are represented when shared in AI chats, social feeds, and tools that preview links.',
      pages.every((page) => page.hasOg)
        ? {}
        : {
            fix: 'Add OpenGraph title, description, and image tags to key pages.',
            code: {
              language: 'html',
              label: 'OpenGraph tags',
              snippet: `<meta property="og:title" content="Page title">\n<meta property="og:description" content="One-sentence summary.">\n<meta property="og:image" content="${crawl.origin}/og-image.png">\n<meta property="og:url" content="${home.url}">`,
            },
          },
      home.url,
    ),
    check(
      'twitter-cards',
      'data-quality',
      'Twitter/X card tags',
      pages.every((page) => page.hasTwitter) ? 'pass' : pages.some((page) => page.hasTwitter) ? 'warning' : 'fail',
      `${pages.filter((page) => page.hasTwitter).length} of ${pages.length} crawled pages include Twitter/X card tags.`,
      'Twitter/X card tags ensure link previews are accurate wherever your pages are shared.',
      pages.every((page) => page.hasTwitter)
        ? {}
        : {
            fix: 'Add Twitter card meta tags alongside OpenGraph tags.',
            code: {
              language: 'html',
              label: 'Twitter card',
              snippet: '<meta name="twitter:card" content="summary_large_image">\n<meta name="twitter:title" content="Page title">\n<meta name="twitter:description" content="One-sentence summary.">',
            },
          },
      home.url,
    ),
  )

  const allJsonLd = pages.flatMap((page) => page.jsonLd)
  const schemaTypes = new Set(
    allJsonLd.map((entry) => String(entry['@type'] ?? '')).flatMap((type) => type.split(/[,[\]]/).map((t) => t.trim())),
  )
  checks.push(
    check(
      'json-ld',
      'data-quality',
      'JSON-LD structured data',
      allJsonLd.length > 0 ? 'pass' : 'fail',
      allJsonLd.length > 0
        ? `${allJsonLd.length} JSON-LD blocks found across crawled pages.`
        : 'No JSON-LD structured data was found.',
      'Structured data is the most reliable way to state facts about your company so AI systems read them instead of inferring them.',
      allJsonLd.length > 0
        ? {}
        : {
            fix: 'Add Organization and FAQPage JSON-LD to your site.',
            code: {
              language: 'json',
              label: 'Organization schema',
              snippet: JSON.stringify(
                {
                  '@context': 'https://schema.org',
                  '@type': 'Organization',
                  name: 'Your Company',
                  url: crawl.origin,
                  description: 'What you do and who it is for.',
                },
                null,
                2,
              ),
            },
          },
      home.url,
    ),
    check(
      'organization-schema',
      'data-quality',
      'Organization schema',
      schemaTypes.has('Organization') ? 'pass' : 'fail',
      schemaTypes.has('Organization')
        ? 'An Organization schema block was found.'
        : 'No Organization schema was found on crawled pages.',
      'Organization schema is how AI systems bind your name to your real description, logo, and official profiles.',
      schemaTypes.has('Organization')
        ? {}
        : {
            fix: 'Add an Organization JSON-LD block to your homepage.',
            code: {
              language: 'json',
              label: 'Organization schema',
              snippet: JSON.stringify(
                {
                  '@context': 'https://schema.org',
                  '@type': 'Organization',
                  name: 'Your Company',
                  url: crawl.origin,
                  logo: `${crawl.origin}/logo.png`,
                  description: 'What you do and who it is for.',
                },
                null,
                2,
              ),
            },
          },
      home.url,
    ),
    check(
      'product-schema',
      'data-quality',
      'Product/Service schema where relevant',
      schemaTypes.has('Product') || schemaTypes.has('Service') ? 'pass' : 'warning',
      schemaTypes.has('Product') || schemaTypes.has('Service')
        ? 'Product or Service schema was found.'
        : 'No Product or Service schema was found.',
      'If you sell something specific, Product/Service schema helps AI systems describe your offering accurately instead of vaguely.',
      schemaTypes.has('Product') || schemaTypes.has('Service')
        ? {}
        : {
            fix: 'Describe your main offer with Service or Product schema.',
            code: {
              language: 'json',
              label: 'Service schema',
              snippet: JSON.stringify(
                {
                  '@context': 'https://schema.org',
                  '@type': 'Service',
                  name: 'Your main service',
                  description: 'What it does and who it is for.',
                  provider: { '@type': 'Organization', name: 'Your Company' },
                },
                null,
                2,
              ),
            },
          },
      home.url,
    ),
    check(
      'faq-schema',
      'data-quality',
      'FAQPage schema where relevant',
      schemaTypes.has('FAQPage') ? 'pass' : 'warning',
      schemaTypes.has('FAQPage')
        ? 'FAQPage schema was found.'
        : 'No FAQPage schema was found.',
      'FAQPage schema maps real buyer questions to your approved answers, the raw material AI assistants quote from.',
      schemaTypes.has('FAQPage')
        ? {}
        : {
            fix: 'Add FAQPage schema for your public questions and answers.',
            code: {
              language: 'json',
              label: 'FAQPage schema',
              snippet: JSON.stringify(
                {
                  '@context': 'https://schema.org',
                  '@type': 'FAQPage',
                  mainEntity: [
                    {
                      '@type': 'Question',
                      name: 'What does your company do?',
                      acceptedAnswer: { '@type': 'Answer', text: 'A clear, specific answer.' },
                    },
                  ],
                },
                null,
                2,
              ),
            },
          },
      home.url,
    ),
  )

  const headingIssues = pages.filter((page) => {
    const levels = page.headings.map((heading) => heading.level)
    if (levels.length === 0) return true
    if (levels[0] !== 1) return true
    return levels.some((level, index) => index > 0 && level - levels[index - 1] > 1)
  })
  checks.push(
    check(
      'heading-hierarchy',
      'data-quality',
      'Heading hierarchy',
      headingIssues.length === 0 ? 'pass' : headingIssues.length < pages.length ? 'warning' : 'fail',
      headingIssues.length === 0
        ? 'Crawled pages have a clean H1-based heading hierarchy.'
        : `${headingIssues.length} of ${pages.length} pages have missing, multiple, or skipped heading levels.`,
      'Heading structure is the outline AI systems use to segment and summarize your content.',
      headingIssues.length === 0
        ? {}
        : {
            fix: 'Use exactly one H1 per page and step through heading levels without skips (H1 → H2 → H3).',
          },
      home.url,
    ),
  )

  const images = pages.flatMap((page) => page.images)
  const imagesMissingAlt = images.filter((image) => !image.alt)
  checks.push(
    check(
      'image-alt',
      'data-quality',
      'Descriptive image alt text',
      images.length === 0 ? 'not-applicable' : imagesMissingAlt.length === 0 ? 'pass' : imagesMissingAlt.length < images.length / 2 ? 'warning' : 'fail',
      images.length === 0
        ? 'No images were found on crawled pages.'
        : `${images.length - imagesMissingAlt.length} of ${images.length} images have alt text.`,
      'Alt text is how AI systems know what your images, product shots, diagrams, screenshots, actually show.',
      imagesMissingAlt.length === 0
        ? {}
        : {
            fix: 'Write short descriptive alt text for every meaningful image; keep decorative images empty-alt.',
          },
      home.url,
    ),
    check(
      'semantic-landmarks',
      'data-quality',
      'Semantic HTML landmarks',
      home.hasMainLandmark && home.hasNavLandmark ? 'pass' : home.hasMainLandmark ? 'warning' : 'fail',
      `Homepage landmarks, main: ${home.hasMainLandmark ? 'yes' : 'no'}, nav: ${home.hasNavLandmark ? 'yes' : 'no'}, footer: ${home.hasFooterLandmark ? 'yes' : 'no'}.`,
      'Semantic landmarks tell AI systems which parts of the page are navigation, content, and chrome.',
      home.hasMainLandmark && home.hasNavLandmark
        ? {}
        : {
            fix: 'Wrap primary content in <main> and navigation in <nav>. Prefer real HTML elements over generic <div> stacks.',
            code: { language: 'html', label: 'Landmarks', snippet: '<header>…</header>\n<nav>…</nav>\n<main>…</main>\n<footer>…</footer>' },
          },
      home.url,
    ),
  )

  const originHost = new URL(crawl.origin).hostname.replace(/^www\./, '')
  const internalLinks = pages.flatMap((page) => page.links).filter((link) => {
    try {
      return new URL(link).hostname.replace(/^www\./, '') === originHost
    } catch {
      return false
    }
  })
  const uniqueInternal = new Set(internalLinks)
  checks.push(
    check(
      'internal-linking',
      'data-quality',
      'Internal linking quality',
      uniqueInternal.size >= 5 ? 'pass' : uniqueInternal.size >= 2 ? 'warning' : 'fail',
      `${uniqueInternal.size} unique internal links found across ${pages.length} crawled pages.`,
      'Internal links are how crawlers and agents find your pricing, docs, and FAQ pages, and how they connect facts across your site.',
      uniqueInternal.size >= 5
        ? {}
        : {
            fix: 'Link your key pages (pricing, docs, FAQ, contact) from every main page with descriptive anchor text.',
          },
      home.url,
    ),
    check(
      'content-depth',
      'data-quality',
      'Content depth and clarity',
      home.wordCount >= 250 ? 'pass' : home.wordCount >= 120 ? 'warning' : 'fail',
      `The homepage contains about ${home.wordCount} words of readable text.`,
      'AI systems can only summarize what is written down. Thin pages force them to guess or borrow descriptions from elsewhere.',
      home.wordCount >= 250
        ? {}
        : {
            fix: 'State what you do, who it is for, what is included, and how to start, in plain text on the page, not only in images or accordions.',
          },
      home.url,
    ),
  )

  return checks
}

// ─── Actionability (20%) ─────────────────────────────────────────────

function actionabilityChecks(crawl: CrawlResult): CheckResult[] {
  const pages = crawl.pages
  const home = pages[0]
  const allText = pages.map((page) => page.textContent.toLowerCase()).join(' ')
  const allLinks = pages.flatMap((page) => page.links)
  const checks: CheckResult[] = []

  const docsSignals = allLinks.some((link) => /\/(docs|documentation|api|developers?)(\/|$|\b)/i.test(link)) ||
    allText.includes('api reference') || allText.includes('documentation')
  checks.push(
    check(
      'docs-endpoints',
      'actionability',
      'Public API or docs endpoint discoverability',
      docsSignals ? 'pass' : 'warning',
      docsSignals
        ? 'Links or text referencing docs/API endpoints were found.'
        : 'No clear docs or API reference entry point was discovered.',
      'Developers and agents evaluate tools through docs. An undiscoverable docs path stalls evaluation before it starts.',
      docsSignals
        ? {}
        : {
            fix: 'Link a /docs or /api page from your main navigation and mention it in llms.txt.',
          },
      home?.url,
    ),
  )

  const mcpSignals =
    /mcp|model context protocol/i.test(allText) ||
    allLinks.some((link) => /mcp\.json|\/mcp\b|modelcontextprotocol/i.test(link)) ||
    /mcp/i.test(crawl.llmsTxt ?? '')
  checks.push(
    check(
      'mcp-signals',
      'actionability',
      'MCP endpoint or MCP discovery signals',
      mcpSignals ? 'pass' : 'warning',
      mcpSignals
        ? 'MCP-related signals were found (tool manifest, mentions, or discovery file).'
        : 'No MCP endpoint or discovery signals were found.',
      'An MCP endpoint lets compatible agents retrieve approved information directly, the difference between being described and being actionable. Adoption is early; treat this as an enhancement.',
      mcpSignals
        ? {}
        : {
            fix: 'Expose a small read-only MCP server (company overview, services, pricing, FAQ, contact) and link it from /llms.txt and /.well-known/mcp.json.',
            code: {
              language: 'json',
              label: 'Basic MCP server-card structure',
              snippet: JSON.stringify(
                {
                  name: 'your-company',
                  description: 'Read-only tools exposing approved public information.',
                  tools: [
                    { name: 'get_company_overview', description: 'Who you are and what you do.', readOnlyHint: true },
                    { name: 'get_pricing', description: 'Plans and prices.', readOnlyHint: true },
                  ],
                },
                null,
                2,
              ),
            },
          },
      home?.url,
    ),
    check(
      'webmcp-signals',
      'actionability',
      'WebMCP tool declarations, if present',
      /webmcp|modelcontext|modelcontexttype/i.test(pages.map((p) => p.html).join(' ')) ? 'pass' : 'not-applicable',
      /webmcp|modelcontext/i.test(pages.map((p) => p.html).join(' '))
        ? 'WebMCP-related declarations were found in page HTML.'
        : 'No WebMCP declarations found, this is optional and experimental.',
      'WebMCP is an experimental browser standard. Absence is not a flaw; presence is an early-adopter enhancement.',
      undefined,
      home?.url,
    ),
    check(
      'search-action',
      'actionability',
      'SearchAction schema',
      pages.flatMap((p) => p.jsonLd).some((entry) => JSON.stringify(entry).includes('SearchAction')) ? 'pass' : 'warning',
      pages.flatMap((p) => p.jsonLd).some((entry) => JSON.stringify(entry).includes('SearchAction'))
        ? 'A SearchAction schema was found.'
        : 'No SearchAction schema was found.',
      'SearchAction tells agents there is a query endpoint on your site, useful when your catalog or docs are large.',
      {
        fix: 'If your site has a search page, declare it with SearchAction schema.',
        code: {
          language: 'json',
          label: 'SearchAction schema',
          snippet: JSON.stringify(
            {
              '@context': 'https://schema.org',
              '@type': 'WebSite',
              url: crawl.origin,
              potentialAction: {
                '@type': 'SearchAction',
                target: `${crawl.origin}/search?q={search_term_string}`,
                'query-input': 'required name=search_term_string',
              },
            },
            null,
            2,
          ),
        },
      },
      home?.url,
    ),
  )

  const contactSignals =
    allLinks.some((link) => /\/(contact|audit|demo|book|get-started|start)(\/|$|\b)/i.test(link)) || allText.includes('get an audit')
  checks.push(
    check(
      'conversion-path',
      'actionability',
      'Clear contact or conversion path',
      contactSignals ? 'pass' : 'fail',
      contactSignals
        ? 'A clear contact, audit, or conversion path was found.'
        : 'No obvious contact or conversion path was discovered.',
      'Humans and agents both need an unambiguous next step, the action your site exists to produce.',
      contactSignals
        ? {}
        : {
            fix: 'Add a prominent, clearly labeled conversion path (contact form, audit, booking) reachable from every page.',
          },
      home?.url,
    ),
    check(
      'safe-agent-actions',
      'actionability',
      'Safe, well-defined agent actions',
      mcpSignals ? 'pass' : 'warning',
      mcpSignals
        ? 'Agent-facing surface exists; verify actions remain read-only or approval-gated.'
        : 'No agent-facing tool surface was found, so agent actions are not applicable yet.',
      'Agents should only take limited, pre-authorized actions. Anything sensitive needs explicit human approval.',
      mcpSignals
        ? {}
        : {
            fix: 'When you add agent tools, keep them read-only by default and gate sensitive actions behind explicit human approval.',
          },
      home?.url,
    ),
    check(
      'permission-boundaries',
      'actionability',
      'Authentication and permission boundaries for actionable tools',
      mcpSignals ? 'warning' : 'not-applicable',
      mcpSignals
        ? 'Agent tools were found, confirm each one documents what it may access and which actions need approval.'
        : 'No actionable tools found; boundaries are not applicable yet.',
      'Documented permission boundaries are what make agent access trustworthy instead of risky.',
      {
        fix: 'Document for every tool: what data it reads, what it may never do, and which actions require authenticated human approval.',
      },
      home?.url,
    ),
  )

  return checks
}

// ─── Scoring ─────────────────────────────────────────────────────────

export function runChecks(crawl: CrawlResult): CheckResult[] {
  return [...discoveryChecks(crawl), ...dataQualityChecks(crawl), ...actionabilityChecks(crawl)]
}

export function categoryScore(checks: CheckResult[], category: CheckResult['category']): number {
  const applicable = checks.filter((item) => item.category === category && item.status !== 'not-applicable')
  if (applicable.length === 0) return 100
  const total = applicable.reduce((sum, item) => sum + STATUS_SCORE[item.status], 0)
  return Math.round(total / applicable.length)
}

export function totalScore(checks: CheckResult[]): number {
  const discovery = categoryScore(checks, 'discovery')
  const dataQuality = categoryScore(checks, 'data-quality')
  const actionability = categoryScore(checks, 'actionability')
  return Math.round(
    (discovery * WEIGHTS.discovery + dataQuality * WEIGHTS['data-quality'] + actionability * WEIGHTS.actionability) / 100,
  )
}

export function buildFixList(checks: CheckResult[]): { priority: number; title: string; detail: string }[] {
  return checks
    .filter((item) => item.status === 'fail' || item.status === 'warning')
    .map((item) => ({
      priority: item.status === 'fail' ? (item.category === 'actionability' ? 2 : 1) : 3,
      title: item.title,
      detail: item.fix ?? item.explanation,
    }))
    .sort((a, b) => a.priority - b.priority)
}

export const SCORE_WEIGHTS = WEIGHTS
