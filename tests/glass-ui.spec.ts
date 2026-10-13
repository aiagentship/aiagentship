import { test, expect } from '@playwright/test'

const ctaUrl = 'https://whop.com/ai-agentship-com/intelligent-systems-lite/'

test.beforeEach(async ({ page }) => {
  // Local QA never sends traffic to analytics, checkout or other external services.
  await page.route('**/*', route => {
    const url = new URL(route.request().url())
    return url.hostname === '127.0.0.1' ? route.continue() : route.abort()
  })
  await page.goto('/')
})

test('dashboard, CTA destinations and responsive surfaces', async ({ page }, testInfo) => {
  await expect(page.getByText('Sample data', { exact: true }).first()).toBeVisible()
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
  await expect(page.locator('#faq [data-slot="accordion-item"]')).toHaveCount(11)
  const first = page.getByRole('button', { name: 'What is an Intelligent System?', exact: true })
  const second = page.getByRole('button', { name: 'Who are Intelligent Systems for?', exact: true })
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

test('paid packages link to their own Whop offers', async ({ page }) => {
  const lite = page.locator('[data-package="lite"] a')
  await expect(lite).toHaveAttribute('href', ctaUrl)
  const proUrl = 'https://whop.com/ai-agentship-com/intelligent-systems-pro/'
  const maxUrl = 'https://whop.com/ai-agentship-com/intelligent-systems-max/'
  await expect(page.locator('[data-package="pro"] a')).toHaveAttribute('href', proUrl)
  await expect(page.locator('[data-package="max"] a')).toHaveAttribute('href', maxUrl)
  await expect(page.locator('#max-call a')).toHaveAttribute('href', maxUrl)
  await expect(page.locator('#pro-enquiry a')).toHaveAttribute('href', proUrl)
  await expect(page.locator('[data-package="max"] a')).toHaveAttribute('target', '_blank')
  const guide = await page.request.get('/llms.txt')
  expect(await guide.text()).toContain(proUrl)
  expect(await guide.text()).toContain(maxUrl)
})

test('hero has one action and consultation links use Calendly', async ({ page }) => {
  await expect(page.locator('.hero-section a')).toHaveCount(1)
  await expect(page.locator('.hero-section')).toContainText('Built for the Notion AI workspace.')
  const booking = 'https://calendly.com/chat-aiagentship/30min'
  const consultation = page.getByRole('link', { name: 'Free Consultation with Forward Deployed Engineer', exact: true })
  await expect(consultation).toHaveCount(2)
  for (const link of await consultation.all()) await expect(link).toHaveAttribute('href', booking)
  const guide = await page.request.get('/llms.txt')
  const agents = await page.request.get('/agents.txt')
  expect(await agents.text()).toBe(await guide.text())
  expect(await guide.text()).toContain(booking)
  const markdown = await page.request.get('/', { headers: { Accept: 'text/markdown' } })
  expect(await markdown.text()).toContain('Agents improved week by week through testing, expert corrections, and updated instructions')
})

test('hero and social metadata use the supplied expertise positioning', async ({ page }) => {
  const headline = 'Intelligent systems for firms whose product is expertise'
  const title = `AI Agentship | ${headline}`
  const description = 'We build intelligence from your methods, data, and tools, then deploy agents that prepare sourced research, reports, and dashboards for expert review.'
  await expect(page.locator('h1')).toHaveText(headline)
  await expect(page).toHaveTitle(title)
  await expect(page.locator('.hero-section')).toContainText('We build intelligence from your methods, data, and tools, then deploy agents that prepare sourced research, reports, and dashboards for your experts to review. A company brain, connected tools, and data sources with agents that get better every week.')
  for (const selector of ['meta[name="description"]', 'meta[property="og:description"]', 'meta[name="twitter:description"]']) {
    await expect(page.locator(selector)).toHaveAttribute('content', description)
  }
  for (const selector of ['meta[property="og:title"]', 'meta[name="twitter:title"]']) {
    await expect(page.locator(selector)).toHaveAttribute('content', title)
  }
  await expect(page.locator('footer')).toContainText(`${headline}.`)
  expect(await page.content()).not.toContain('Intelligent systems for firms that sell expertise')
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

test('Max pricing is consistent and documented head tracker loads once', async ({ page }) => {
  let loads = 0
  const tracker = 'https://sc.lfeeder.com/lftracker_v1_DzLR5a5qp9JaBoQ2.js'
  await page.route(tracker, route => {
    loads += 1
    return route.fulfill({ contentType: 'application/javascript', body: 'window.__leadfeederTestLoaded = true;' })
  })
  await page.reload()
  await expect(page.locator('[data-package="max"]')).toContainText('From $2,500')
  await expect(page.locator('#max-call')).toContainText('$2,500 setup')
  expect(await page.content()).not.toContain('$4,000')
  await expect(page.locator('head script[data-site-tracker="leadfeeder-header"]')).toHaveCount(1)
  await expect(page.locator('footer script[data-site-tracker="leadfeeder-footer"]')).toHaveCount(0)
  await expect(page.locator('script[data-site-tracker]')).toHaveCount(1)
  await expect.poll(() => loads).toBe(1)
  await expect(page.locator(`script[src="${tracker}"]`)).toHaveCount(1)
  const guide = await page.request.get('/llms.txt')
  expect(await guide.text()).toContain('From $2,500')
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
