import { execFileSync } from 'node:child_process'
import { test, expect } from '@playwright/test'

test.beforeEach(async ({ page }) => {
  await page.route('**/*', route => new URL(route.request().url()).hostname === '127.0.0.1' ? route.continue() : route.abort())
})

test('SEO and AEO resources share canonical pages and current offers', async ({ page }) => {
  const sitemap = await (await page.request.get('/sitemap.xml')).text()
  expect(sitemap).not.toContain('#')
  expect(sitemap).toContain('https://www.aiagentship.com/guides/forward-deployed-operator')
  for (const path of ['/agents.txt', '/Agents.txt', '/llms-full.txt', '/ai-index.json', '/schema.json', '/index.md']) {
    const response = await page.request.get(path)
    expect(response.status(), path).toBe(200)
  }
  const agents = await (await page.request.get('/agents.txt')).text()
  expect(agents).toContain('WebMCP')
  expect(agents).toContain('navigate-site')
  const full = await (await page.request.get('/llms-full.txt')).text()
  expect(full).toContain('FDO Pro')
  expect(full).toContain('$230')
  const index = await (await page.request.get('/ai-index.json')).json()
  expect(index.pages.length).toBeGreaterThan(4)
  const image = await page.request.get('/opengraph-image')
  expect(image.status()).toBe(200)
  expect(image.headers()['content-type']).toContain('image/png')
  const png = await image.body()
  expect(png.readUInt32BE(16)).toBe(1200)
  expect(png.readUInt32BE(20)).toBe(630)
})

test('guides have distinct metadata, semantic answers, and markdown parity', async ({ page }, testInfo) => {
  await page.goto('/guides/forward-deployed-operator')
  await expect(page.locator('h1')).toHaveText('What is a Forward-Deployed Operator?')
  await expect(page.locator('link[rel="canonical"]')).toHaveAttribute('href', 'https://www.aiagentship.com/guides/forward-deployed-operator')
  await expect(page.locator('meta[property="og:image"]')).toHaveAttribute('content', /opengraph-image/)
  const markdown = await page.request.get('/guides/forward-deployed-operator', { headers: { Accept: 'text/markdown' } })
  expect(markdown.headers()['content-type']).toContain('text/markdown')
  expect(await markdown.text()).toContain('What is a Forward-Deployed Operator?')
  await page.screenshot({ path: testInfo.outputPath('guide.png'), animations: 'disabled' })
  expect(await page.evaluate(() => document.documentElement.scrollWidth <= window.innerWidth + 1)).toBe(true)
  const missing = await page.request.get('/guides/does-not-exist')
  expect(missing.status()).toBe(404)
})

test('actual WebMCP tools can be discovered, called, and navigate the human page', async ({ page }) => {
  await page.goto('/')
  await expect.poll(() => page.evaluate(async () => {
    const ctx = (document as any).modelContext
    return ctx?.getTools ? (await ctx.getTools()).length : 0
  })).toBeGreaterThan(5)
  const results = await page.evaluate(async () => {
    const ctx = (document as any).modelContext
    const descriptors = await ctx.getTools()
    const call = async (name: string, input: unknown) => {
      const raw = await ctx.executeTool(descriptors.find((tool: any) => tool.name === name), input)
      return typeof raw === 'string' ? JSON.parse(raw) : raw
    }
    const plans = await call('get-plans', {})
    const invalid = await call('navigate-site', { section: 'https://example.com' })
    const navigation = await call('navigate-site', { section: 'pricing' })
    const invalidAction = await call('activate-site-action', { action: 'not-an-action' })
    const workspace = await call('reveal-free-fdo-workspace', {})
    const support = await call('reveal-implementation-support', {})
    return { plans, invalid, invalidAction, workspace, support, navigation, names: descriptors.map((tool: any) => tool.name) }
  })
  expect(JSON.stringify(results.plans)).toContain('$230')
  expect(results.invalid.isError).toBe(true)
  expect(results.invalidAction.isError).toBe(true)
  expect(JSON.stringify(results.invalidAction)).toContain('action')
  expect(JSON.stringify(results.invalidAction)).toContain('workspace')
  expect(JSON.stringify(results.invalidAction)).not.toContain('160')
  expect(results.navigation.isError).not.toBe(true)
  expect(results.workspace.structuredContent).toMatchObject({ action: 'workspace', revealed: true, clicked: false })
  expect(results.support.structuredContent).toMatchObject({ action: 'support', revealed: true, clicked: false })
  expect(results.names).toContain('reveal-free-fdo-workspace')
  expect(results.names).toContain('reveal-implementation-support')
  expect(results.names).not.toContain('open-organization-booking')
  expect(results.names).not.toContain('start-organization-conversation')
  expect(JSON.stringify(results.invalid)).toContain('section')
  expect(JSON.stringify(results.invalid)).not.toContain('160')
  const manifest = await (await page.request.get('/.well-known/mcp.json')).json()
  expect([...results.names].sort()).toEqual(manifest.tools.map((tool: { name: string }) => tool.name).sort())
  await expect(page).toHaveURL(/#pricing$/)
  await expect(page.locator('[data-package="max"] a')).toBeFocused()
  const action = await page.evaluate(async () => {
    const ctx = (document as any).modelContext
    const tools = await ctx.getTools()
    const raw = await ctx.executeTool(tools.find((tool: any) => tool.name === 'activate-site-action'), { action: 'pro' })
    return typeof raw === 'string' ? JSON.parse(raw) : raw
  })
  expect(action.structuredContent.revealed).toBe(true)
  expect(action.structuredContent.clicked).toBe(false)
  await expect(page.locator('[data-package="pro"] a')).toBeFocused()
  await expect(page).toHaveURL(/#pricing$/)
})


test('browser tools search public answers and retain a single registration across navigation', async ({ page }) => {
  await page.goto('/agents')
  await expect(page.locator('html')).toHaveAttribute('data-webmcp', 'ready')
  const initial = await page.evaluate(async () => {
    const ctx = (document as any).modelContext
    const tools = await ctx.getTools()
    const run = async (name: string, input: unknown) => {
      const raw = await ctx.executeTool(tools.find((tool: any) => tool.name === name), input)
      return typeof raw === 'string' ? JSON.parse(raw) : raw
    }
    return { count: tools.length, search: await run('search-site', { query: 'workspace' }), invalid: await run('search-site', { query: 'x'.repeat(161) }), action: await run('get-next-step', { action: 'pro' }) }
  })
  expect(JSON.stringify(initial.search)).toContain('/guides/agent-ready-workspace')
  expect(initial.invalid.isError).toBe(true)
  expect(JSON.stringify(initial.invalid)).toContain('160')
  expect(JSON.stringify(initial.action)).toContain('https://whop.com/ai-agentship-com/forward-deployment-operator-pro/')
  const guideLink = page.getByRole('link', { name: 'Guides', exact: true }).first()
  if (!await guideLink.isVisible()) await page.getByRole('button', { name: 'Open navigation', exact: true }).click()
  await page.getByRole('link', { name: 'Guides', exact: true }).first().click()
  await expect(page).toHaveURL(/\/guides$/)
  await expect(page.locator('html')).toHaveAttribute('data-webmcp', 'ready')
  const names = await page.evaluate(async () => (await (document as any).modelContext.getTools()).map((tool: any) => tool.name))
  expect(names.length).toBe(initial.count)
  expect(new Set(names).size).toBe(names.length)
  const navigation = await page.evaluate(async () => {
    const ctx = (document as any).modelContext
    const tools = await ctx.getTools()
    const raw = await ctx.executeTool(tools.find((tool: any) => tool.name === 'navigate-site'), { section: 'pricing' })
    return typeof raw === 'string' ? JSON.parse(raw) : raw
  })
  expect(navigation.isError).not.toBe(true)
  await expect(page).toHaveURL(/#pricing$/)
  await expect(page.locator('[data-package="pro"] a')).toHaveAttribute('data-webmcp-action', 'pro')
  const catalog = await page.evaluate(async () => {
    const ctx = (document as any).modelContext
    const tools = await ctx.getTools()
    const search = await ctx.executeTool(tools.find((tool: any) => tool.name === 'search-site'), { query: 'workforce' })
    const navigation = await ctx.executeTool(tools.find((tool: any) => tool.name === 'navigate-site'), { section: 'departments' })
    return { search, navigation }
  })
  expect(JSON.stringify(catalog.search)).toContain('/research-systems#human-team')
  expect(catalog.navigation.isError).not.toBe(true)
  await expect(page).toHaveURL(/\/research-systems#departments$/)
  await expect(page.locator('#departments')).toBeFocused()
})

test('human navigation and answer content work without JavaScript', async ({ browser }) => {
  const context = await browser.newContext({ javaScriptEnabled: false })
  const page = await context.newPage()
  await page.route('**/*', route => new URL(route.request().url()).hostname === '127.0.0.1' ? route.continue() : route.abort())
  await page.goto('/guides/agent-ready-workspace')
  await expect(page.locator('h1')).toHaveText('What makes a workspace ready for AI agents?')
  await expect(page.getByRole('link', { name: 'Get Free Agentic Research OS', exact: true }).first()).toHaveAttribute('href', 'https://whop.com/ai-agentship-com/forward-deployed-operator/')
  const html = await page.request.get('/', { headers: { Accept: 'text/html, text/markdown;q=0' } })
  expect(html.headers()['content-type']).toContain('text/html')
  expect(html.headers().vary).toContain('Accept')
  await page.goto('/guides')
  await page.getByRole('searchbox', { name: 'Find a guide or answer' }).fill('workspace')
  await page.getByRole('button', { name: 'Search', exact: true }).click()
  await expect(page).toHaveURL(/\/search\?q=workspace/)
  await expect(page.locator('main')).toContainText('What makes a workspace ready for AI agents?')
  await expect(page.locator('meta[name="robots"]')).toHaveAttribute('content', /noindex/)
  await context.close()
})


test('repeatable discovery audit validates the production server', async ({}, testInfo) => {
  test.skip(testInfo.project.name !== 'desktop')
  const output = execFileSync(process.execPath, ['scripts/check-discovery.mjs', '--base-url', 'http://127.0.0.1:3100'], { encoding: 'utf8', timeout: 60000 })
  expect(output).toMatch(/Discovery audit passed: \d+ canonical pages, 12 tool descriptors/)
})

test('TTV guide explains acceptance and separate use without invented outcomes or timeframes', async ({ page }) => {
  const response = await page.goto('/guides/time-to-value')
  expect(response?.status()).toBe(200)
  await expect(page.locator('h1')).toHaveText('Time-to-Value (TTV): definition, formula, and AI examples')
  await expect(page.locator('#worked-example')).toContainText('The team records later actual use separately')
  await expect(page.locator('#worked-example')).not.toContainText('calendar days')
  await expect(page.getByRole('heading', { name: 'Sources and further reading', exact: true })).toBeVisible()
  await expect(page.locator('a[href="https://www.gainsight.com/glossary/entry/customer-onboarding-metrics/"]')).toBeVisible()
  const schema = JSON.parse(await page.locator('script[type="application/ld+json"]').innerText())
  const article = schema['@graph'].find((item: any) => item['@type'] === 'Article')
  expect(article.datePublished).toBe('2026-10-18')
  expect(article.citation).toContain('https://www.gainsight.com/glossary/entry/customer-onboarding-metrics/')
  const markdown = await page.request.get('/guides/time-to-value', { headers: { Accept: 'text/markdown' } })
  const body = await markdown.text()
  expect(body).toContain('The team records later actual use separately')
  expect(body).not.toContain('6 calendar days')
  expect(body).toContain('https://www.gainsight.com/glossary/entry/customer-onboarding-metrics/')
  await expect(page.locator('aside a[href="/guides/ai-implementation-roadmap"]')).toBeVisible()
})
