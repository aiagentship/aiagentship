import { test, expect } from '@playwright/test'

const ctaUrl = 'https://whop.com/ai-agentship-com/forward-deployed-operator/'

test.beforeEach(async ({ page }) => {
  // Local QA never sends traffic to analytics, checkout or other external services.
  await page.route('**/*', route => {
    const url = new URL(route.request().url())
    return url.hostname === '127.0.0.1' ? route.continue() : route.abort()
  })
  await page.goto('/')
})

test('dashboard, CTA destinations and responsive surfaces', async ({ page }, testInfo) => {
  await expect(page.getByText('Illustrative workflow · Sample data').first()).toBeVisible()
  await expect(page.locator('#workspaces')).toContainText('Research Requests')
  await expect(page.locator('#workspaces')).toContainText('Evidence Records')
  await expect(page.locator('#workspaces')).toContainText('Briefs Awaiting Review')
  await expect(page.locator('#workspaces')).toContainText('Scoped')
  await expect(page.locator('#workspaces')).not.toContainText('AI Active')
  await expect(page.locator('#workspaces')).not.toContainText('Automated')
  const ctas = page.locator('a[data-cta="primary"]')
  expect(await ctas.count()).toBeGreaterThan(5)
  for (const link of await ctas.all()) await expect(link).toHaveAttribute('href', ctaUrl)
  const guide = await page.request.get('/llms.txt')
  expect(await guide.text()).toContain(ctaUrl)
  expect(await page.evaluate(() => document.documentElement.scrollWidth <= window.innerWidth + 1)).toBe(true)
  if (testInfo.project.name !== 'desktop') {
    await expect(page.locator('.glass-cursor')).toBeHidden()
  }
  if (testInfo.project.name === 'reduced-motion') {
    expect(await page.locator('.ambient-orb').first().evaluate(node => getComputedStyle(node).animationName)).toBe('none')
    await expect(page.locator('#about')).toBeVisible()
  }
  await page.screenshot({ path: testInfo.outputPath('hero.png'), animations: 'disabled' })
  await page.locator('#pricing').screenshot({ path: testInfo.outputPath('pricing.png'), animations: 'disabled' })
  await page.screenshot({ path: testInfo.outputPath('homepage.png'), fullPage: true, animations: 'disabled' })
})

test('FAQ is keyboard accessible and allows only one open answer', async ({ page }) => {
  await expect(page.locator('#faq [data-slot="accordion-item"]')).toHaveCount(13)
  const first = page.getByRole('button', { name: 'What does the operator do?', exact: true })
  const second = page.getByRole('button', { name: 'What is an agentic research system?', exact: true })
  await first.focus()
  await page.keyboard.press('Enter')
  await expect(first).toHaveAttribute('aria-expanded', 'true')
  await page.keyboard.press('ArrowDown')
  await expect(second).toBeFocused()
  await page.keyboard.press('Enter')
  await expect(second).toHaveAttribute('aria-expanded', 'true')
  await expect(first).toHaveAttribute('aria-expanded', 'false')
})

test('liquid interactions reset and respect motion preferences', async ({ page }, testInfo) => {
  const panel = page.locator('.hero-dashboard')
  if (testInfo.project.name === 'desktop') {
    const box = await panel.boundingBox()
    if (!box) throw new Error('Dashboard is missing')
    await page.mouse.move(box.x + box.width * .8, box.y + box.height * .3)
    await expect.poll(() => panel.evaluate(node => (node as HTMLElement).style.getPropertyValue('--ry'))).not.toBe('')
    await page.mouse.move(3, 3)
    await expect.poll(() => panel.evaluate(node => (node as HTMLElement).style.getPropertyValue('--ry'))).toBe('')
    await page.emulateMedia({ reducedMotion: 'reduce' })
    await page.mouse.move(box.x + box.width * .8, box.y + box.height * .3)
    await expect(page.locator('.glass-cursor')).toBeHidden()
    await expect.poll(() => panel.evaluate(node => (node as HTMLElement).style.getPropertyValue('--ry'))).toBe('')
  } else {
    expect(await panel.evaluate(node => (node as HTMLElement).style.getPropertyValue('--ry'))).toBe('')
  }
  if (testInfo.project.name === 'reduced-motion') {
    expect(await page.locator('.liquid-ribbon').first().evaluate(node => getComputedStyle(node).animationName)).toBe('none')
  }
})

test('research offers keep their current checkout destinations, prices, and terms', async ({ page }) => {
  const pro = 'https://whop.com/ai-agentship-com/forward-deployment-operator-pro/'
  const support = 'https://whop.com/ai-agentship-com/ai-implementation-support/'
  await expect(page.locator('[data-package="lite"] h3')).toHaveText('Agentic Research OS')
  await expect(page.locator('[data-package="lite"] a')).toHaveAttribute('href', ctaUrl)
  await expect(page.locator('[data-package="pro"] a')).toHaveAttribute('href', pro)
  await expect(page.locator('[data-package="pro"] h3')).toHaveText('FDO Pro')
  await expect(page.locator('[data-package="pro"]')).toContainText('$230')
  await expect(page.locator('[data-package="pro"]')).toContainText('one-time')
  await expect(page.locator('[data-package="pro"] a')).toHaveText('Get FDO Pro')
  await expect(page.locator('[data-package="max"] a')).toHaveAttribute('href', support)
  await expect(page.locator('[data-package="max"]')).toContainText('$500')
  for (const link of await page.locator('a[data-cta="primary"]').all()) await expect(link).toHaveText('Get Free Agentic Research OS')
  await expect(page.locator('#audience')).toContainText('Consultancies and advisory firms')
  await expect(page.locator('#audience')).toContainText('Agencies and research teams')
  await expect(page.locator('#audience')).toContainText('Professional services firms')
  await expect(page.locator('#departments')).toHaveAttribute('href', '/research-systems')
  await page.goto('/research-systems')
  await expect(page.locator('#departments article')).toHaveCount(12)
  await expect(page.locator('#departments article').first()).toContainText('Required inputs')
  await expect(page.locator('#departments article').first()).toContainText('Reviewer')
  expect(await page.evaluate(() => document.documentElement.scrollWidth <= window.innerWidth + 1)).toBe(true)
  const guide = await page.request.get('/llms.txt')
  const agents = await page.request.get('/agents.txt')
  expect(await agents.text()).toContain('WebMCP')
  for (const url of [ctaUrl, pro, support]) expect(await guide.text()).toContain(url)
  expect(await page.content()).not.toContain('Free FDO Systems Pack')
})

test('founder and operator copy, metadata, and FAQ schema agree', async ({ page }) => {
  const title = 'Agentic Research Systems for Organizations | AI Agentship'
  const description = 'Build agentic research capability with your methods, trusted sources, AI agents, and expert review. Explore the Research OS, support, or custom implementation.'
  await expect(page.locator('h1')).toHaveText('Build agentic research capability into your organization.')
  await expect(page).toHaveTitle(title)
  await expect(page.locator('.hero-section a')).toHaveCount(2)
  await expect(page.locator('.hero-section a[href="https://calendly.com/chat-aiagentship/30min"]')).toHaveText('Discuss a Research System')
  await expect(page.locator('#operator')).toContainText('Forward-Deployed Operator')
  await expect(page.locator('#operator')).toContainText('At AI Agentship, a Forward-Deployed Operator works alongside your team to define the research question')
  await expect(page.locator('#about')).toContainText('Founder · Forward-Deployed Operator')
  for (const selector of ['meta[name="description"]', 'meta[property="og:description"]', 'meta[name="twitter:description"]']) await expect(page.locator(selector)).toHaveAttribute('content', description)
  for (const selector of ['meta[property="og:title"]', 'meta[name="twitter:title"]']) await expect(page.locator(selector)).toHaveAttribute('content', title)
  await expect(page.locator('#operator h2')).toHaveText('The Forward-Deployed Operator behind your research capability.')
  await expect(page.locator('#process')).toContainText('Measure Time-to-Value (TTV) from agreed kickoff to the first research output accepted by its named reviewer.')
  const schema = JSON.parse(await page.locator('script[type="application/ld+json"]').innerText())
  expect(schema['@graph'].find((item: Record<string, unknown>) => item['@type'] === 'FAQPage').mainEntity).toHaveLength(13)
  expect(await page.content()).not.toMatch(/\$155\/month|\$600|\$2,500/)
  const markdown = await page.request.get('/', { headers: { Accept: 'text/markdown' } })
  const markdownBody = await markdown.text()
  expect(markdownBody).toContain('Forward-Deployed Operator')
  expect(markdownBody).toContain('Measure Time-to-Value (TTV) from agreed kickoff to the first research output accepted by its named reviewer.')
  expect(markdownBody).toContain('How do you measure Time-to-Value (TTV)?')
})

test('ColdIQ is installed once in the root head on every HTML route', async ({ page }) => {
  const selector = 'script[src="https://coldiq.websitevisitors.ai/s/ZYc1eRqvnNMSMb1hvYwVAQ.js"]'
  for (const path of ['/', '/not-a-real-page']) {
    await page.goto(path)
    await expect(page.locator(selector)).toHaveCount(1)
    await expect(page.locator(`head ${selector}`)).toHaveCount(1)
    await expect(page.locator(selector)).toHaveAttribute('async', '')
  }
})

test('support pricing is consistent and documented head tracker loads once', async ({ page }) => {
  let loads = 0
  const tracker = 'https://sc.lfeeder.com/lftracker_v1_DzLR5a5qp9JaBoQ2.js'
  await page.route(tracker, route => {
    loads += 1
    return route.fulfill({ contentType: 'application/javascript', body: 'window.__leadfeederTestLoaded = true;' })
  })
  await page.reload()
  await expect(page.locator('[data-package="max"]')).toContainText('$500')
  expect(await page.content()).not.toContain('$4,000')
  await expect(page.locator('head script[data-site-tracker="leadfeeder-header"]')).toHaveCount(1)
  await expect(page.locator('footer script[data-site-tracker="leadfeeder-footer"]')).toHaveCount(0)
  await expect(page.locator('script[data-site-tracker]')).toHaveCount(1)
  await expect.poll(() => loads).toBe(1)
  await expect(page.locator(`script[src="${tracker}"]`)).toHaveCount(1)
  const guide = await page.request.get('/llms.txt')
  expect(await guide.text()).toContain('$500/month')
  expect(await guide.text()).not.toContain('$4,000')
})

test('Google tag is configured once on each HTML page', async ({ page }) => {
  const src = 'https://www.googletagmanager.com/gtag/js?id=G-44R32L26Q6'
  for (const path of ['/', '/not-a-real-page']) {
    await page.goto(path)
    await expect(page.locator(`script[src="${src}"]`)).toHaveCount(1)
    await expect(page.locator(`head script[src="${src}"]`)).toHaveCount(1)
    const config = await page.evaluate(() => {
      const queue = (window as unknown as { dataLayer: ArrayLike<unknown>[] }).dataLayer
      return queue.map(entry => Array.from(entry)).filter(entry => entry[0] === 'config')
    })
    expect(config).toEqual([['config', 'G-44R32L26Q6']])
  }
})

test('mobile menu supports keyboard activation and closes after navigation', async ({ page }, testInfo) => {
  test.skip(testInfo.project.name !== 'mobile')
  const toggle = page.getByRole('button', { name: 'Open navigation', exact: true })
  await toggle.focus()
  await page.keyboard.press('Enter')
  await expect(toggle).toHaveAttribute('aria-expanded', 'true')
  const nav = page.getByRole('navigation', { name: 'Mobile navigation' })
  await expect(nav).toBeVisible()
  await page.keyboard.press('Escape')
  await expect(toggle).toBeFocused()
  await expect(toggle).toHaveAttribute('aria-expanded', 'false')
  await page.keyboard.press('Enter')
  await nav.getByRole('link', { name: 'FAQ', exact: true }).click()
  await expect(page.getByRole('button', { name: 'Open navigation', exact: true })).toHaveAttribute('aria-expanded', 'false')
  await expect(page).toHaveURL(/#faq$/)
})
