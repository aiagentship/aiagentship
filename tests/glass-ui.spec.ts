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
  await expect(page.getByRole('heading', { level: 1 })).toContainText('AI-Native Apps')
  await expect(page.getByRole('heading', { level: 1 })).toContainText('your clients’ agents.')
  const ctas = page.locator('a[data-cta="primary"], button[data-cta="primary"]')
  expect(await ctas.count()).toBeGreaterThan(0)
  for (const link of await page.locator('a[data-cta="primary"]').all()) await expect(link).toHaveAttribute('href', '/diagnostics/ai-native-ops')
  // Inline diagnostic console
  await expect(page.locator('#harness-audit')).toBeVisible()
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

test('homepage renders the positioning sections', async ({ page }) => {
  await expect(page.getByText('Every AI-Native App serves one of three users.').first()).toBeVisible()
  await expect(page.getByText('Data. Documents. Decisions. Delivery.').first()).toBeVisible()
  await expect(page.getByText('Onboarding, Delivery and Handoff. One shared brain.').first()).toBeVisible()
  await expect(page.getByText('Eight layers between a raw document and an approved action.').first()).toBeVisible()
  await expect(page.getByText('Three lifecycles, one operating system.').first()).toBeVisible()
})

test('FAQ answers are present and claims discipline holds', async ({ page }) => {
  const items = page.locator('#faq details')
  expect(await items.count()).toBe(4)
  const mistakeItem = items.filter({ hasText: 'What happens if the AI makes a mistake?' }).first()
  await mistakeItem.locator('summary').click()
  await expect(mistakeItem).toHaveAttribute('open', '')
  await expect(mistakeItem.getByText('Human-in-the-Loop Approval Gate')).toBeVisible()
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

test('primary CTA routes to the AI-Native Ops Diagnostics', async ({ page }) => {
  await page.locator('a[data-cta="primary"]').first().click()
  await expect(page).toHaveURL(/\/diagnostics\/ai-native-ops/)
})
