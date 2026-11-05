import { test, expect } from '@playwright/test'

test.beforeEach(async ({ page }) => {
  // Local QA never sends traffic to analytics, checkout or other external services.
  await page.route('**/*', route => {
    const url = new URL(route.request().url())
    return url.hostname === '127.0.0.1' ? route.continue() : route.abort()
  })
  await page.goto('/')
})

test('hero, CTA destinations and responsive surfaces', async ({ page }, testInfo) => {
  await expect(page.getByRole('heading', { level: 1 })).toContainText('Agentic Funnels')
  await expect(page.getByText('Forward-Deployed Designer').first()).toBeVisible()
  const ctas = page.locator('a[data-cta="primary"]')
  expect(await ctas.count()).toBeGreaterThan(0)
  for (const link of await ctas.all()) await expect(link).toHaveAttribute('href', '/audit')
  // Inline audit form
  await expect(page.locator('#hero-audit-url')).toHaveAttribute('placeholder', 'yourcompany.com')
  await expect(page.getByRole('button', { name: 'Audit my website' })).toBeVisible()
  // Three-layer interface motif
  await expect(page.getByText('Layer 1 · Human web')).toBeVisible()
  await expect(page.getByText('Layer 2 · AI context')).toBeVisible()
  await expect(page.getByText('Layer 3 · Agent tools')).toBeVisible()
  const llms = await page.request.get('/llms.txt')
  expect(await llms.text()).toContain('Agentic Funnel')
  expect(await page.evaluate(() => document.documentElement.scrollWidth <= window.innerWidth + 1)).toBe(true)
  if (testInfo.project.name !== 'desktop') {
    await expect(page.locator('.glass-cursor')).toBeHidden()
  }
  if (testInfo.project.name === 'reduced-motion') {
    expect(await page.locator('.ambient-orb').first().evaluate(node => getComputedStyle(node).animationName)).toBe('none')
    await expect(page.locator('#faq')).toBeVisible()
  }
  await page.screenshot({ path: testInfo.outputPath('hero.png'), animations: 'disabled' })
  await page.locator('#pricing').screenshot({ path: testInfo.outputPath('pricing.png'), animations: 'disabled' })
})

test('homepage section order is locked to the Agentic Funnel narrative', async ({ page }) => {
  const ids = await page.locator('main > section[id]').evaluateAll(nodes => nodes.map(node => node.id))
  const expected = ['problem', 'solution', 'before-after', 'included', 'who', 'how-it-works', 'demo', 'audit', 'pricing', 'faq', 'contact']
  let cursor = -1
  for (const id of expected) {
    const index = ids.indexOf(id)
    expect(index, `section #${id}`).toBeGreaterThan(cursor)
    cursor = index
  }
})

test('FAQ answers are present and claims discipline holds', async ({ page }) => {
  const items = page.locator('#faq details')
  expect(await items.count()).toBe(22)
  const guaranteesItem = items.filter({ hasText: 'Will this guarantee AI citations or traffic?' }).first()
  await guaranteesItem.locator('summary').click()
  await expect(guaranteesItem).toHaveAttribute('open', '')
  await expect(guaranteesItem.getByText('We do not guarantee AI citations, rankings, traffic, leads, revenue, or purchases.')).toBeVisible()
})

test('Jotform AI agent widget is embedded in the demo section', async ({ page }) => {
  const iframe = page.locator("iframe[id='JotFormIFrame-019e120506a47a1491cf35b365634d500074']")
  await expect(iframe).toBeAttached()
  await expect(iframe).toHaveAttribute('src', /agent\.jotform\.com/)
})

test('WebMCP is labeled as an agentic web standard and degrades gracefully', async ({ page }) => {
  await expect(page.getByText('Agentic Web Standard').first()).toBeVisible()
  // Registration attempt never breaks the page; unsupported browsers get data-webmcp=unavailable.
  await page.waitForTimeout(500)
  const state = await page.evaluate(() => document.documentElement.dataset.webmcp)
  expect([undefined, 'ready', 'unavailable']).toContain(state)
})

test('audit form routes to the audit tool', async ({ page }) => {
  await page.locator('#hero-audit-url').fill('example.com')
  await page.getByRole('button', { name: 'Audit my website' }).click()
  await expect(page).toHaveURL(/\/audit\?url=/)
})
