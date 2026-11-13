import { z } from 'zod'
import {
  BRAND,
  SERVICES,
  PRICING,
  FAQS,
  CONTACT,
  KNOWLEDGE_BASE,
  CTAS,
  DEMO,
  GUARDRAILS,
  answerFromKnowledgeBase,
} from './offer'
import { SITE_SECTIONS, SITE_ACTIONS, absoluteUrl, publicPlans } from './site-discovery'

type Input = Record<string, unknown>
export type ToolResult = { content: { type: 'text'; text: string }[]; structuredContent?: Record<string, unknown>; isError?: boolean }
export type SiteTool = {
  name: string
  description: string
  inputSchema: Record<string, unknown>
  annotations: { readOnlyHint: boolean; destructiveHint: boolean; openWorldHint: boolean }
  layer: 'mcp' | 'webmcp'
  execute: (input: unknown) => Promise<ToolResult>
}

const empty = { type: 'object', properties: {}, additionalProperties: false }
const queryProperties = {
  query: { type: 'string', maxLength: 160, description: 'Words to match against public content; no personal information is needed.' },
}
const optionalQuery = { type: 'object', properties: queryProperties, additionalProperties: false }
const requiredQuery = { ...optionalQuery, required: ['query'] }
const questionSchema = {
  type: 'object',
  properties: {
    question: { type: 'string', maxLength: 200, description: 'A question about AI Agentship answered from approved public content.' },
  },
  required: ['question'],
  additionalProperties: false,
}
const serviceSchema = {
  type: 'object',
  properties: {
    service: {
      type: 'string',
      enum: SERVICES.items.map((item) => item.slug),
      description: 'Which service to describe.',
    },
  },
  required: ['service'],
  additionalProperties: false,
}
const planSchema = {
  type: 'object',
  properties: {
    plan: { type: 'string', enum: ['audit', 'org-audit', 'brain', 'build', 'full-build', 'funnel', 'managed'], description: 'Which offer to describe.' },
  },
  additionalProperties: false,
}

const descriptor = (
  name: string,
  description: string,
  inputSchema: Record<string, unknown> = empty,
  layer: 'mcp' | 'webmcp' = 'mcp',
  readOnly = true,
): Pick<SiteTool, 'name' | 'description' | 'inputSchema' | 'annotations' | 'layer'> => ({
  name,
  description,
  inputSchema,
  layer,
  annotations: { readOnlyHint: readOnly, destructiveHint: false, openWorldHint: false },
})

// Read-only MCP tool layer (server-side or bridge), approved public information only.
export const TOOL_DESCRIPTORS = [
  descriptor('get_company_overview', 'Read who AI Agentship is, what the company brain and agent workforce offer is, and the core promise.'),
  descriptor('get_services', 'Read AI Agentship service descriptions, optionally filtered by words in a query.', optionalQuery),
  descriptor('get_pricing', 'Read pricing and inclusions for the AI-Native Org Audit, the Agent-Ready Website Audit, and the AI-Native Company Brain.', planSchema),
  descriptor('get_faq_answer', 'Answer a question about AI Agentship from approved public content, with the source page.', questionSchema),
  descriptor('get_contact_options', 'Read approved contact and next-step options. Does not send messages or book calls.'),
  descriptor('check_audit_availability', 'Confirm the free Agent-Ready Website Audit is available and return its URL. Does not start an audit.'),
]

// WebMCP layer, agentic web standard tools (Chrome 149+ origin trial where applicable).
export const WEBMCP_TOOL_DESCRIPTORS = [
  descriptor('get_company_overview', 'Read who AI Agentship is and what the company brain and agent workforce offer is.', empty, 'webmcp'),
  descriptor('get_service_details', 'Read details of one AI Agentship service.', serviceSchema, 'webmcp'),
  descriptor('get_pricing', 'Read pricing and inclusions for the AI-Native Org Audit, the Agent-Ready Website Audit, and the AI-Native Company Brain.', planSchema, 'webmcp'),
  descriptor('get_faq_answer', 'Answer a question about AI Agentship from approved public content.', questionSchema, 'webmcp'),
  descriptor(
    'start_audit_request',
    'Open the free Agent-Ready Website Audit flow for a website URL. Requires explicit human approval before anything is submitted.',
    {
      type: 'object',
      properties: {
        url: { type: 'string', maxLength: 300, description: 'The website URL the human wants to audit.' },
      },
      required: ['url'],
      additionalProperties: false,
    },
    'webmcp',
    false,
  ),
]

export const ALL_TOOL_DESCRIPTORS = [...TOOL_DESCRIPTORS, ...WEBMCP_TOOL_DESCRIPTORS]

const noInput = z.object({}).strict()
const queryInput = z.object({ query: z.string().trim().max(160).optional() }).strict()
const questionInput = z.object({ question: z.string().trim().min(1).max(200) }).strict()
const planInput = z.object({ plan: z.enum(['audit', 'org-audit', 'brain', 'build', 'full-build', 'funnel', 'managed']).optional() }).strict()
const serviceInput = z.object({ service: z.enum(SERVICES.items.map((item) => item.slug) as [string, ...string[]]) }).strict()
const auditInput = z.object({ url: z.string().trim().min(1).max(300) }).strict()

const validators: Record<string, z.ZodTypeAny> = {
  get_company_overview: noInput,
  get_services: queryInput,
  get_pricing: planInput,
  get_faq_answer: questionInput,
  get_contact_options: noInput,
  check_audit_availability: noInput,
  get_service_details: serviceInput,
  start_audit_request: auditInput,
}

const matches = (text: string, query = '') =>
  query.toLowerCase().split(/\s+/).filter(Boolean).every((word) => text.toLowerCase().includes(word))

const result = (value: Record<string, unknown>): ToolResult => ({
  content: [{ type: 'text', text: JSON.stringify(value) }],
  structuredContent: value,
})
const errorResult = (message: string): ToolResult => ({ isError: true, content: [{ type: 'text', text: message }] })

export function companyOverview() {
  return {
    name: BRAND.name,
    founderRole: BRAND.founderRole,
    corePromise: BRAND.corePromise,
    headline: BRAND.headline,
    positioning: BRAND.positioningNote,
    proofLine: BRAND.proofLine,
    url: absoluteUrl(),
    source: absoluteUrl('/company.md'),
  }
}

export function serviceDetails(slug: string) {
  const item = SERVICES.items.find((service) => service.slug === slug)
  if (!item) return null
  return { ...item, url: absoluteUrl('/services#' + item.slug), source: absoluteUrl('/services.md') }
}

export function pricingDetails(plan?: string) {
  const plans = publicPlans.map((p) => ({
    id: p.id,
    name: p.title,
    price: p.price,
    description: p.description,
    includes: p.features,
    url: p.url,
  }))
  return {
    plans: plan ? plans.filter((p) => p.id === plan) : plans,
    note: PRICING.footnote,
    disclaimer: 'Published prices describe website offers. Confirm scope before purchasing.',
    source: absoluteUrl('/pricing.md'),
  }
}

export function faqAnswer(question: string) {
  const kb = answerFromKnowledgeBase(question)
  if (kb.answered && kb.entry) {
    return {
      answered: true,
      question: kb.entry.question,
      answer: kb.entry.answer,
      source: absoluteUrl(kb.entry.source),
    }
  }
  const direct = FAQS.find((item) => matches(item.q + ' ' + item.a, question))
  if (direct) {
    return { answered: true, question: direct.q, answer: direct.a, source: absoluteUrl('/faq.md') }
  }
  return {
    answered: false,
    answer:
      'That question is outside the approved AI Agentship knowledge base. Try asking what we do, who it is for, what the company brain is, pricing, MCP vs WebMCP, or how to get started.',
    source: absoluteUrl('/faq.md'),
  }
}

export function contactOptions() {
  return {
    options: [
      { label: CTAS.primary.label, url: absoluteUrl(CTAS.primary.url), type: 'audit' },
      { label: 'Contact form', url: absoluteUrl('/contact'), type: 'contact' },
      { label: CTAS.secondary.label, url: absoluteUrl(CTAS.secondary.url), type: 'demo' },
    ],
    note: 'No message is sent and no call is booked by this tool. The human completes the action on the destination page.',
    source: absoluteUrl('/contact.md'),
  }
}

export function auditAvailability() {
  return {
    available: true,
    label: CTAS.primary.label,
    url: absoluteUrl('/audit'),
    price: 'Free',
    microcopy: 'No signup. No credit card. Results in about 30 seconds.',
    note: 'This tool does not start an audit. The human enters their own website URL on the audit page.',
    source: absoluteUrl('/audit'),
  }
}

export function searchPublicContent(term: string) {
  const faqs = FAQS.filter((item) => matches(item.q + ' ' + item.a, term)).map((item) => ({
    type: 'answer',
    title: item.q,
    excerpt: item.a,
    url: absoluteUrl('/faq.md'),
  }))
  const services = SERVICES.items.filter((item) => matches(item.title + ' ' + item.summary + ' ' + item.body, term)).map((item) => ({
    type: 'service',
    title: item.title,
    excerpt: item.summary,
    url: absoluteUrl('/services#' + item.slug),
  }))
  const plans = publicPlans
    .filter((plan) => matches(plan.title + ' ' + plan.description + ' ' + plan.features.join(' '), term))
    .map((plan) => ({ type: 'plan', title: plan.title, excerpt: `${plan.price}. ${plan.description}`, url: plan.url }))
  const kb = KNOWLEDGE_BASE.filter((entry) => matches(entry.question + ' ' + entry.answer, term)).map((entry) => ({
    type: 'knowledge',
    title: entry.question,
    excerpt: entry.answer,
    url: absoluteUrl(entry.source),
  }))
  const items = [...kb, ...faqs, ...services, ...plans].slice(0, 12)
  return { query: term, results: items, count: items.length }
}

type ToolExecutor = (input: Input) => Promise<ToolResult> | ToolResult

export function toolExecutors(): Record<string, ToolExecutor> {
  return {
    get_company_overview: () => result(companyOverview()),
    get_services: ({ query }) =>
      result({
        services: query
          ? SERVICES.items.filter((item) => matches(item.title + ' ' + item.summary + ' ' + item.body, String(query)))
          : SERVICES.items,
        source: absoluteUrl('/services.md'),
      }),
    get_pricing: ({ plan }) => result(pricingDetails(plan ? String(plan) : undefined)),
    get_faq_answer: ({ question }) => result(faqAnswer(String(question ?? ''))),
    get_contact_options: () => result(contactOptions()),
    check_audit_availability: () => result(auditAvailability()),
    get_service_details: ({ service }) => {
      const detail = serviceDetails(String(service ?? ''))
      return detail ? result(detail) : errorResult('Unknown service.')
    },
    start_audit_request: async ({ url }) => {
      // Human-in-the-loop: never submit an audit on behalf of the user.
      return result({
        status: 'approval_required',
        requestedAction: 'Start a free Agent-Ready Website Audit',
        dataAccessed: ['The website URL the user provided in this tool call.'],
        url: absoluteUrl('/audit?url=' + encodeURIComponent(String(url ?? ''))),
        note: 'The human must confirm on the audit page before anything is crawled or stored. No data has been submitted.',
      })
    },
    'search-site': ({ query }) => result(searchPublicContent(String(query ?? ''))),
    'find-site-section': ({ section }) => {
      const key = String(section ?? '')
      const destination = (SITE_SECTIONS as Record<string, { title: string; path: string }>)[key]
      return destination
        ? result({ section: key, title: destination.title, url: absoluteUrl(destination.path) })
        : errorResult('Unknown section.')
    },
    'get-next-step': ({ action }) => {
      const key = String(action ?? '')
      const step = (SITE_ACTIONS as Record<string, { label: string; url: string }>)[key]
      return step
        ? result({
            action: key,
            label: step.label,
            url: absoluteUrl(step.url),
            completion: 'The human completes the action on the destination page. Tools never submit forms, book calls, or take payment.',
          })
        : errorResult('Unknown action.')
    },
  }
}

export function createSiteTools(navigate: (path: string) => void): SiteTool[] {
  const focus = (element: HTMLElement) => {
    if (!element.matches('a,button,input,select,textarea,[tabindex]')) element.tabIndex = -1
    element.scrollIntoView({
      behavior: window.matchMedia('(prefers-reduced-motion: reduce)').matches ? 'instant' : 'smooth',
      block: 'start',
    })
    element.focus({ preventScroll: true })
  }
  const navigateSection = async (key: string) => {
    const destination = (SITE_SECTIONS as Record<string, { title: string; path: string }>)[key]
    if (!destination) throw new Error('The requested page section is not available.')
    const target = new URL(destination.path, window.location.origin)
    if (window.location.pathname !== target.pathname) navigate(destination.path)
    else if (window.location.hash !== target.hash) window.history.pushState(null, '', target.pathname + target.hash)
    for (let attempt = 0; attempt < 40; attempt++) {
      const element =
        window.location.pathname === target.pathname
          ? document.getElementById(target.hash.slice(1) || 'main-content')
          : null
      if (element) {
        focus(element)
        return { section: key, url: absoluteUrl(destination.path), navigationPerformed: true }
      }
      await new Promise((resolve) => setTimeout(resolve, 50))
    }
    throw new Error('The requested page section is not available yet.')
  }

  const executors = toolExecutors()
  return ALL_TOOL_DESCRIPTORS.map((tool) => ({
    ...tool,
    execute: async (input: unknown) => {
      const validator = validators[tool.name]
      const parsed = validator ? validator.parse(input ?? {}) : (input as Input) ?? {}
      if (tool.name === 'find-site-section') return navigateSection(String((parsed as Input).section ?? ''))
      if (tool.name === 'start_audit_request') {
        // Reveal the audit flow and require the human to press the button.
        const url = String((parsed as Input).url ?? '')
        navigate('/audit?url=' + encodeURIComponent(url))
        return result({
          status: 'approval_required',
          requestedAction: 'Start a free Agent-Ready Website Audit',
          dataAccessed: ['The website URL provided in this tool call.'],
          url: absoluteUrl('/audit?url=' + encodeURIComponent(url)),
          note: 'The audit page is open. The human must confirm before anything is crawled or stored.',
        })
      }
      const executor = executors[tool.name]
      if (!executor) return errorResult('Unknown tool.')
      return executor(parsed as Input)
    },
  })) as unknown as SiteTool[]
}
