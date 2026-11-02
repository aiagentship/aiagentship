import { z } from 'zod'
import { SITE_DESCRIPTION, SITE_CAPABILITIES, SITE_FAQS, SITE_CONSULTATION_URL, SITE_CTA_URL, SITE_MAX_URL, SITE_PRO_URL, SITE_FOUNDER, SITE_DEPARTMENTS } from './site-content'
import { SERVICES } from './services'
import { SITE_GUIDES } from './site-guides'
import { SITE_ACTIONS, SITE_SECTIONS, absoluteUrl, publicPlans } from './site-discovery'

type Input = Record<string, unknown>
export type ToolResult = { content: { type: 'text'; text: string }[]; structuredContent?: Record<string, unknown>; isError?: boolean }
export type SiteTool = { name: string; description: string; inputSchema: Record<string, unknown>; annotations: { readOnlyHint: boolean; destructiveHint: boolean; openWorldHint: boolean }; execute: (input: unknown) => Promise<ToolResult> }
const empty = { type: 'object', properties: {}, additionalProperties: false }
const queryProperties = { query: { type: 'string', maxLength: 160, description: 'Words to match against public content; no personal information is needed.' } }
const optionalQuery = { type: 'object', properties: queryProperties, additionalProperties: false }
const requiredQuery = { ...optionalQuery, required: ['query'] }
const sections = Object.keys(SITE_SECTIONS)
const actions = Object.keys(SITE_ACTIONS)
const sectionSchema = { type: 'object', properties: { section: { type: 'string', enum: sections, description: 'A listed page or homepage section.' } }, required: ['section'], additionalProperties: false }
const actionSchema = { type: 'object', properties: { action: { type: 'string', enum: actions, description: 'The approved workspace, Pro, support, consultation, implementation, or partnership action.' } }, required: ['action'], additionalProperties: false }
const descriptor = (name: string, description: string, inputSchema: Record<string, unknown> = empty, readOnlyHint = true) => ({ name, description, inputSchema, annotations: { readOnlyHint, destructiveHint: false, openWorldHint: false } })
export const TOOL_DESCRIPTORS = [
  descriptor('get-site-overview', 'Read how AI Agentship builds repeatable research capability through methods, trusted sources, AI agents, expert review, and operator implementation.'),
  descriptor('get-service-cards', 'Read service descriptions, optionally filtered by words in a query.', optionalQuery),
  descriptor('find-site-section', 'Return the URL of a listed public page or homepage section without navigating.', sectionSchema),
  descriptor('reveal-free-fdo-workspace', 'Reveal the free Research System Starter offer for downloadable Notion resources and return its Whop URL. Does not enroll or book anything.', empty, false),
  descriptor('show-organization-faq', 'Navigate to the visible FAQ and return its public questions and answers.', empty, false),
  descriptor('reveal-implementation-support', 'Reveal the Managed Research System offer ($2,500/month) and return its consultation URL. Does not book anything.', empty, false),
  descriptor('get-plans', 'Compare free Research System Starter, $349 one-time Research System Builder, and $2,500/month Managed Research System.'),
  descriptor('get-faqs', 'Read public research system and implementation questions and answers, optionally filtered.', optionalQuery),
  descriptor('search-site', 'Search public research system examples, guides, FAQs, plans, and service descriptions. Returns excerpts and source URLs.', requiredQuery),
  descriptor('navigate-site', 'Navigate the human page to a listed section, guides, or agent access page and focus the destination.', sectionSchema, false),
  descriptor('get-next-step', 'Return an approved CTA label and destination. External enrollment or booking is completed on the destination service.', actionSchema),
  descriptor('activate-site-action', 'Reveal and focus the human CTA for an approved action and return its destination. Does not click checkout, subscribe, send a message, or book.', actionSchema, false),
]
const noInput = z.object({}).strict()
const queryInput = z.object({ query: z.string().trim().max(160).optional() }).strict()
const requiredQueryInput = z.object({ query: z.string().trim().min(1).max(160) }).strict()
const knownKey = (values: string[]) => z.string().refine(value => values.includes(value), `Choose one of: ${values.join(', ')}.`)
const validators: Record<string, z.ZodTypeAny> = {
  'get-service-cards': queryInput, 'get-faqs': queryInput, 'search-site': requiredQueryInput,
  'find-site-section': z.object({ section: knownKey(sections) }).strict(),
  'navigate-site': z.object({ section: knownKey(sections) }).strict(),
  'get-next-step': z.object({ action: knownKey(actions) }).strict(),
  'activate-site-action': z.object({ action: knownKey(actions) }).strict(),
}
const matches = (text: string, query = '') => query.toLowerCase().split(/\s+/).filter(Boolean).every(word => text.toLowerCase().includes(word))
const faqResults = (query = '') => SITE_FAQS.filter(item => matches(item.q + ' ' + item.a, query)).map(item => ({ question: item.q, answer: item.a, url: absoluteUrl('/#faq') }))
const serviceResults = (query = '') => SERVICES.filter(item => matches(item.title + ' ' + item.description + ' ' + item.category, query)).map((item, index) => ({ id: 'service-' + (index + 1), ...item, url: absoluteUrl('/#systems') }))
const result = (value: Record<string, unknown>): ToolResult => ({ content: [{ type: 'text', text: JSON.stringify(value) }], structuredContent: value })
const errorResult = (message: string): ToolResult => ({ isError: true, content: [{ type: 'text', text: message }] })

export function searchPublicContent(term: string) {
      const guides = SITE_GUIDES.filter(guide => matches(guide.title + ' ' + guide.answer + ' ' + guide.sections.flatMap(section => section.paragraphs).join(' '), term)).map(guide => ({ type: 'guide', title: guide.title, excerpt: guide.answer, url: absoluteUrl('/guides/' + guide.slug) }))
      const answers = faqResults(term).map(item => ({ type: 'answer', title: item.question, excerpt: item.answer, url: item.url }))
      const plans = publicPlans.filter(plan => matches(plan.title + ' ' + plan.description + ' ' + plan.features.join(' '), term)).map(plan => ({ type: 'plan', title: plan.title, excerpt: `${plan.price} ${plan.cadence}. ${plan.description}`, url: plan.url }))
      const services = serviceResults(term).map(item => ({ type: 'service', title: item.title, excerpt: item.description, url: item.url }))
      const systems = SITE_DEPARTMENTS.filter(item => matches(Object.values(item).join(' '), term)).map(item => ({ type: 'business research system', title: item.name, excerpt: `${item.group}. ${item.question} Output: ${item.output}. Reviewer: ${item.reviewer}.`, url: absoluteUrl('/research-systems#' + item.name.toLowerCase().replace(/\s+/g, '-')) }))
      const items = [...systems, ...guides, ...answers, ...plans, ...services].slice(0, 12)
      return { query: term, results: items, count: items.length }
}

export function createSiteTools(navigate: (path: string) => void): SiteTool[] {
  const focus = (element: HTMLElement) => {
    if (!element.matches('a,button,input,select,textarea,[tabindex]')) element.tabIndex = -1
    element.scrollIntoView({ behavior: window.matchMedia('(prefers-reduced-motion: reduce)').matches ? 'instant' : 'smooth', block: 'start' })
    element.focus({ preventScroll: true })
  }
  const navigateSection = async (key: keyof typeof SITE_SECTIONS) => {
    const destination = SITE_SECTIONS[key]
    const target = new URL(destination.path, window.location.origin)
    if (window.location.pathname !== target.pathname) navigate(destination.path)
    else if (window.location.hash !== target.hash) window.history.pushState(null, '', target.pathname + target.hash)
    for (let attempt = 0; attempt < 40; attempt++) {
      const element = window.location.pathname === target.pathname ? document.getElementById(target.hash.slice(1) || 'main-content') : null
      if (element) { focus(element); return { section: key, url: absoluteUrl(destination.path), navigationPerformed: true } }
      await new Promise(resolve => setTimeout(resolve, 50))
    }
    throw new Error('The requested page section is not available yet.')
  }
  const actionInfo = (action: keyof typeof SITE_ACTIONS) => ({ action, label: SITE_ACTIONS[action].label, url: SITE_ACTIONS[action].url, completion: 'External checkout or booking is completed by the user on Whop or Calendly.' })
  const activate = async (action: keyof typeof SITE_ACTIONS) => {
    const destination = SITE_ACTIONS[action]
    await navigateSection(destination.section)
    const button = document.querySelector<HTMLElement>(destination.selector)
    if (!button) throw new Error('The requested button is not available.')
    focus(button)
    return { ...actionInfo(action), revealed: true, clicked: false }
  }
  const handlers: Record<string, (input: Input) => Record<string, unknown> | Promise<Record<string, unknown>>> = {
    'get-site-overview': () => ({ name: 'AI Agentship', focus: 'Agentic business research systems for agencies, consultancies, and recruitment firms', summary: SITE_DESCRIPTION, capabilities: SITE_CAPABILITIES, founder: SITE_FOUNDER, offers: { starter: 'Free Notion starter workspace with sample workflow and setup guidance', builder: '$349 one-time self-implementation templates and assets', managed: '$2,500/month managed research workflow with agreed output' }, packages: publicPlans, consultationUrl: SITE_CONSULTATION_URL, bookingUrl: SITE_CONSULTATION_URL, freeOfferUrl: SITE_CTA_URL, proUrl: SITE_PRO_URL, maxEnquiryUrl: SITE_MAX_URL, resources: { agents: absoluteUrl('/agents.txt'), content: absoluteUrl('/llms-full.txt'), researchSystems: absoluteUrl('/research-systems') } }),
    'get-service-cards': ({ query }) => { const cards = serviceResults(query as string); return { cards, count: cards.length, bookingUrl: SITE_CONSULTATION_URL } },
    'find-site-section': ({ section }) => ({ section, url: absoluteUrl(SITE_SECTIONS[section as keyof typeof SITE_SECTIONS].path) }),
    'reveal-free-fdo-workspace': () => activate('workspace'),
    'show-organization-faq': async () => ({ ...await navigateSection('faq'), answers: faqResults() }),
    'reveal-implementation-support': () => activate('support'),
    'get-plans': () => ({ plans: publicPlans, researchWorkflowAudit: { price: '$1,250 one-time', url: SITE_CONSULTATION_URL, credit: 'Credited toward the first Managed Research System month if started within 30 days' }, partnership: { pricing: 'Scoped separately', url: SITE_CONSULTATION_URL }, thirdPartyUsage: 'Software subscriptions, model usage, API charges, and hosting are separate.' }),
    'get-faqs': ({ query }) => ({ answers: faqResults(query as string) }),
    'search-site': ({ query }) => searchPublicContent(query as string),
    'navigate-site': ({ section }) => navigateSection(section as keyof typeof SITE_SECTIONS),
    'get-next-step': ({ action }) => actionInfo(action as keyof typeof SITE_ACTIONS),
    'activate-site-action': ({ action }) => activate(action as keyof typeof SITE_ACTIONS),
  }
  return TOOL_DESCRIPTORS.map(tool => ({ ...tool, execute: async (input: unknown) => {
    const parsed = (validators[tool.name] || noInput).safeParse(input)
    if (!parsed.success) return errorResult('Invalid input. ' + parsed.error.issues.map(issue => `${issue.path.join('.') || 'input'}: ${issue.message}`).join(' '))
    try { return result(await handlers[tool.name](parsed.data)) } catch { return errorResult('The requested action could not be completed. Use the corresponding visible link or navigation.') }
  } }))
}
