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
  await expect(page.getByRole('heading', { level: 1 })).toContainText('Turn your scattered')
  await expect(page.getByRole('heading', { level: 1 })).toContainText('a working AI agent team.')
  const ctas = page.locator('a[data-cta="primary"], button[data-cta="primary"]')
  expect(await ctas.count()).toBeGreaterThan(0)
  for (const link of await page.locator('a[data-cta="primary"]').all()) await expect(link).toHaveAttribute('href', '/ai-native-org-audit')
  // Inline audit form
  await expect(page.locator('#hero-audit-url')).toHaveAttribute('placeholder', 'yourcompany.com')
  await expect(page.getByRole('button', { name: 'Get my AI-Native Org Audit' })).toBeVisible()
  const showVisual = (testInfo.project.use.viewport?.width ?? 0) >= 1024
  if (showVisual) {
    await expect(page.locator('.hero-visual')).toBeVisible()
  } else {
    await expect(page.locator('.hero-visual')).toBeHidden()
  }
  const llms = await page.request.get('/llms.txt')
  expect((await llms.text()).length).toBeGreaterThan(100)
  expect(await page.evaluate(() => document.documentElement.scrollWidth <= window.innerWidth + 1)).toBe(true)
  if (testInfo.project.name !== 'desktop') {
    await expect(page.locator('.glass-cursor')).toBeHidden()
  }
  if (testInfo.project.name === 'reduced-motion') {
    expect(await page.locator('.ambient-orb').first().evaluate(node => getComputedStyle(node).animationName)).toBe('none')
    await expect(page.locator('#faq')).toBeVisible()
  }
  await page.screenshot({ path: testInfo.outputPath('hero.png'), animations: 'disabled' })
})

test('homepage renders the new positioning sections', async ({ page }) => {
  await expect(page.getByText('AI-Native Organization Builders').first()).toBeVisible()
  await expect(page.getByText('What you get')).toBeVisible()
  await expect(page.getByText('How it works').first()).toBeVisible()
  await expect(page.getByText('Why a company brain')).toBeVisible()
  await expect(page.getByText('What we build')).toBeVisible()
  await expect(page.getByText('Start free')).toBeVisible()
})

test('FAQ answers are present and claims discipline holds', async ({ page }) => {
  const items = page.locator('#faq details')
  expect(await items.count()).toBe(5)
  const guaranteesItem = items.filter({ hasText: 'Do you guarantee results?' }).first()
  await guaranteesItem.locator('summary').click()
  await expect(guaranteesItem).toHaveAttribute('open', '')
  await expect(guaranteesItem.getByText('Delivered in 14 days with full team handoff')).toBeVisible()
})

test('Jotform AI agent widget is embedded on the services page', async ({ page }) => {
  await page.goto('/services')
  const iframe = page.locator("iframe[id='JotFormIFrame-019e120506a47a1491cf35b365634d500074']")
  await expect(iframe).toBeAttached()
  await expect(iframe).toHaveAttribute('src', /agent\.jotform\.com/)
})

test('WebMCP is labeled as an agentic web standard and degrades gracefully', async ({ page }) => {
  test.setTimeout(60000)
  await page.goto('/agents', { waitUntil: 'domcontentloaded' })
  await expect(page.getByText('Agentic Web Standard').first()).toBeVisible({ timeout: 15000 })
  // Registration attempt never breaks the page; unsupported browsers get data-webmcp=unavailable.
  const state = await page.evaluate(() => document.documentElement.dataset.webmcp)
  expect([undefined, 'ready', 'unavailable']).toContain(state)
})

test('audit form routes to the audit tool', async ({ page }) => {
  await page.locator('#hero-audit-url').fill('example.com')
  await page.getByRole('button', { name: 'Get my AI-Native Org Audit' }).click()
  await expect(page).toHaveURL(/\/ai-native-org-audit\/calibrate\?url=/)
})
