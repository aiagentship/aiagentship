import { test, expect } from '@playwright/test'

test.beforeEach(async ({ page }) => {
  await page.route('**/*', route => new URL(route.request().url()).hostname === '127.0.0.1' ? route.continue() : route.abort())
})

test('SEO and AEO resources share canonical pages and current offers', async ({ page }) => {
  const sitemap = await (await page.request.get('/sitemap.xml')).text()
  expect(sitemap).not.toContain('#')
  expect(sitemap).toContain('https://www.aiagentship.com/audit')
  for (const path of ['/agents.txt', '/Agents.txt', '/llms-full.txt', '/ai-index.json', '/schema.json', '/index.md', '/company.md', '/services.md', '/pricing.md', '/faq.md', '/security.md', '/contact.md']) {
    const response = await page.request.get(path)
    expect(response.status(), path).toBe(200)
  }
  const agents = await (await page.request.get('/agents.txt')).text()
  expect(agents).toContain('WebMCP')
  expect(agents).toContain('get_company_overview')
  const full = await (await page.request.get('/llms-full.txt')).text()
  expect(full).toContain('$25,000')
  expect(full).toContain('$12,500')
  expect(full).toContain('AI-Native Website Audit')
  expect(full).toContain('No false guarantees')
  const index = await (await page.request.get('/ai-index.json')).json()
  expect(index.pages.length).toBeGreaterThan(4)
  expect(index.claims.guarantees).toBe(false)
  const image = await page.request.get('/opengraph-image')
  expect(image.status()).toBe(200)
  expect(image.headers()['content-type']).toContain('image/png')
  const png = await image.body()
  expect(png.readUInt32BE(16)).toBe(1200)
  expect(png.readUInt32BE(20)).toBe(630)
})

test('markdown layer serves semantic content with canonical parity', async ({ page }) => {
  const markdown = await page.request.get('/services.md')
  expect(markdown.headers()['content-type']).toContain('text/markdown')
  expect(await markdown.text()).toContain('AI-Native Websites')
  const negotiated = await page.request.get('/faq', { headers: { Accept: 'text/markdown' } })
  expect(negotiated.headers()['content-type']).toContain('text/markdown')
  expect(await negotiated.text()).toContain('What do I get from the AI-Native Org Audit?')
  await page.goto('/faq')
  await expect(page.locator('link[rel="canonical"]')).toHaveAttribute('href', 'https://www.aiagentship.com/faq')
  await expect(page.locator('meta[property="og:image"]')).toHaveAttribute('content', /opengraph-image/)
  expect(await page.evaluate(() => document.documentElement.scrollWidth <= window.innerWidth + 1)).toBe(true)
})

test('robots.txt explicitly allows the major AI crawlers', async ({ page }) => {
  const robots = await (await page.request.get('/robots.txt')).text()
  for (const agent of ['GPTBot', 'ClaudeBot', 'Google-Extended', 'PerplexityBot']) {
    expect(robots).toContain(agent)
  }
  expect(robots).toContain('Sitemap: https://www.aiagentship.com/sitemap.xml')
})

test('MCP manifest and endpoint expose the read-only tool layer', async ({ page }) => {
  const manifest = await (await page.request.get('/.well-known/mcp.json')).json()
  for (const tool of ['get_company_overview', 'get_services', 'get_pricing', 'get_faq_answer', 'get_contact_options', 'check_audit_availability']) {
    expect(manifest.tools.map((t: { name: string }) => t.name)).toContain(tool)
  }
  for (const tool of ['get_company_overview', 'get_service_details', 'get_pricing', 'get_faq_answer', 'start_audit_request']) {
    expect(manifest.webmcpTools.map((t: { name: string }) => t.name)).toContain(tool)
  }
  expect(manifest.tools.every((t: { annotations: { readOnlyHint: boolean } }) => t.annotations.readOnlyHint)).toBe(true)
  const initialize = await (await page.request.post('/api/mcp', {
    data: { jsonrpc: '2.0', id: 1, method: 'initialize', params: {} },
  })).json()
  expect(initialize.result.serverInfo.name).toBe('ai-agentship')
  const list = await (await page.request.post('/api/mcp', {
    data: { jsonrpc: '2.0', id: 2, method: 'tools/list' },
  })).json()
  expect(list.result.tools.length).toBe(19)
  const call = await (await page.request.post('/api/mcp', {
    data: { jsonrpc: '2.0', id: 3, method: 'tools/call', params: { name: 'get_pricing', arguments: {} } },
  })).json()
  expect(JSON.stringify(call.result.structuredContent)).toContain('25,000')
  expect(JSON.stringify(call.result.structuredContent)).toContain('12,500')
  const hitl = await (await page.request.post('/api/mcp', {
    data: { jsonrpc: '2.0', id: 4, method: 'tools/call', params: { name: 'get_faq_answer', arguments: { question: 'Do you guarantee AI citations?' } } },
  })).json()
  expect(JSON.stringify(hitl.result.structuredContent)).toContain('does not guarantee')
})

test('audit tool accepts a URL and returns a scored report gated behind name and email', async ({ page }) => {
  await page.goto('/audit')
  await expect(page.locator('h1')).toContainText('AI sees it')
  await expect(page.getByText('Free score in about 30 seconds.')).toBeVisible()
  const report = await page.request.post('/api/audit', { data: { url: 'example.com' } })
  const body = await report.json()
  expect(report.status(), body.error).toBe(200)
  expect(body.report.score).toBeGreaterThanOrEqual(0)
  expect(body.report.score).toBeLessThanOrEqual(100)
  expect(body.report.categories.discovery).toBeGreaterThanOrEqual(0)
  expect(body.report.categories['data-quality']).toBeGreaterThanOrEqual(0)
  expect(body.report.categories.actionability).toBeGreaterThanOrEqual(0)
  expect(body.report.checks.length).toBeGreaterThan(15)
  expect(body.shareUrl).toContain('/audit/example.com')
  for (const check of body.report.checks) {
    expect(['pass', 'warning', 'fail', 'not-applicable']).toContain(check.status)
    expect(check.explanation.length).toBeGreaterThan(10)
    expect(check.businessImpact.length).toBeGreaterThan(10)
  }
  const share = await page.request.get('/audit/example.com')
  expect(share.status()).toBe(200)
  const shareHtml = await share.text()
  expect(shareHtml).toContain('AI-Readiness Score')
  expect(shareHtml).toContain('Unlock the full report')
})

test('SSRF protection rejects private and malformed targets', async ({ page }) => {
  for (const url of ['http://127.0.0.1', 'http://169.254.169.254/latest/meta-data/', 'http://localhost:3000', 'ftp://example.com']) {
    const response = await page.request.post('/api/audit', { data: { url } })
    expect(response.status(), url).toBe(400)
    const body = await response.json()
    expect(body.error).toBeTruthy()
  }
})

test('claims discipline: no guarantee language on key pages', async ({ page }) => {
  for (const path of ['/', '/pricing', '/faq', '/about', '/services']) {
    await page.goto(path)
    const text = (await page.locator('main').innerText()).toLowerCase()
    // Affirmative guarantee promises are banned. The "what we never claim"
    // disclosures legitimately contain the banned phrases as negatives.
    expect(text, path).not.toContain('we guarantee')
    expect(text, path).not.toContain('guaranteed results')
    expect(text, path).not.toContain('guaranteed to')
    expect(text, path).not.toContain('we ensure your')
    expect(text, path).not.toContain('get your site cited')
    expect(text, path).not.toContain('rank #1')
  }
  // The FAQ must carry the explicit claims-discipline answer.
  await page.goto('/faq')
  await expect(page.locator('main').getByText('We do not guarantee AI citations, rankings, traffic, leads, revenue, or purchases.').first()).toBeTruthy()
})
