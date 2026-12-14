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
import { SITE_SECTIONS, SITE_ACTIONS, absoluteUrl } from './site-discovery'
import { INFRASTRUCTURE_PILLARS, PRECISION_RAG_FINE_TUNING, CURRENT_OFFERS, OWNERSHIP_NOTE } from './infrastructure.ts'
import { WORKFLOWS } from '@/content/workflows'
import { AGENT_USE_CASES } from '@/content/agent-factory'
import { REVENUE_AUDITS } from '@/content/revenue-audits'
import { recoveryFor } from './diagnostics'
import { AI_DEPARTMENTS } from '@/content/departments'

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

const factorySchema = {
  type: 'object',
  properties: {
    department: { type: 'string', maxLength: 80, description: 'Optional department name, for example Sales, Legal, or Quality Assurance.' },
    industry: { type: 'string', maxLength: 80, description: 'Optional industry tag, for example PE / VC, Accounting & Audit, or Technology.' },
    query: { type: 'string', maxLength: 160, description: 'Optional words to match against the use case title, job, output, or sources.' },
  },
  additionalProperties: false,
}
const auditActionSchema = {
  type: 'object',
  properties: {
    company_name: { type: 'string', maxLength: 160, description: 'Optional company name to carry into the audit.' },
    website_url: { type: 'string', maxLength: 300, description: 'Optional website URL to carry into the audit.' },
  },
  additionalProperties: false,
}

const DIAGNOSTIC_TYPES = ['billable_leak', 'client_intake', 'scope_margin', 'billing_cash', 'delivery_risk'] as const
const diagnosticOpenSchema = {
  type: 'object',
  properties: {
    audit_type: { type: 'string', enum: [...DIAGNOSTIC_TYPES], description: 'Which diagnostic to open.' },
    firm_type: { type: 'string', maxLength: 80, description: 'Optional firm type to prefill.' },
    agent_scope: { type: 'string', maxLength: 60, description: 'Optional target agent workforce scope to prefill.' },
    bottleneck: { type: 'string', maxLength: 160, description: 'Optional bottleneck to prefill.' },
  },
  required: ['audit_type'],
  additionalProperties: false,
}
const diagnosticSubmitSchema = {
  type: 'object',
  properties: {
    audit_type: { type: 'string', enum: [...DIAGNOSTIC_TYPES] },
    firm_type: { type: 'string', maxLength: 80 },
    agent_scope: { type: 'string', maxLength: 60 },
    avg_hourly_rate: { type: 'string', maxLength: 60 },
    bottleneck: { type: 'string', maxLength: 160 },
    current_stack: { type: 'array', items: { type: 'string', maxLength: 80 }, maxItems: 10 },
    first_name: { type: 'string', maxLength: 80 },
    email: { type: 'string', maxLength: 320 },
    company_name: { type: 'string', maxLength: 160 },
    company_url: { type: 'string', maxLength: 300 },
  },
  required: ['audit_type', 'firm_type', 'team_size', 'bottleneck', 'first_name', 'email', 'company_name'],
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
  descriptor('get_pricing', 'Read pricing and inclusions for the AI-Native Org Audit and the AI-Native Website Audit.', planSchema),
  descriptor('get_faq_answer', 'Answer a question about AI Agentship from approved public content, with the source page.', questionSchema),
  descriptor('get_contact_options', 'Read approved contact and next-step options. Does not send messages or book calls.'),
  descriptor('check_audit_availability', 'List the free 60-second audits and their URLs. Does not start an audit.'),
  descriptor('get_infrastructure_definitions', 'Read the three-pillar definitions: Company Brain, Company Harness & Agent Factory, and Agentic Document Processing.'),
  descriptor('search_workflows', 'Search production workflow blueprints by words, pillar, or industry.', optionalQuery),
  descriptor('list_agent_factory_use_cases', 'List department-level Agent Factory use cases with job, sources, output, approval, and metric.', factorySchema),
  descriptor('list_ai_departments', 'List AI Departments and what each owns inside the Company Harness.', optionalQuery),
]

// WebMCP layer, agentic web standard tools (Chrome 149+ origin trial where applicable).
export const WEBMCP_TOOL_DESCRIPTORS = [
  descriptor('get_company_overview', 'Read who AI Agentship is and what the company brain and agent workforce offer is.', empty, 'webmcp'),
  descriptor('get_service_details', 'Read details of one AI Agentship service.', serviceSchema, 'webmcp'),
  descriptor('get_pricing', 'Read pricing and inclusions for the AI-Native Org Audit and the AI-Native Website Audit.', planSchema, 'webmcp'),
  descriptor('get_faq_answer', 'Answer a question about AI Agentship from approved public content.', questionSchema, 'webmcp'),
  descriptor(
    'start_audit_request',
    'Open the free AI-Native Website Audit flow for a website URL. Requires explicit human approval before anything is submitted.',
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
  descriptor('get_infrastructure_definitions', 'Read the three-pillar definitions: Company Brain, Company Harness & Agent Factory, and Agentic Document Processing.', empty, 'webmcp'),
  descriptor('search_workflows', 'Search production workflow blueprints by words, pillar, or industry.', optionalQuery, 'webmcp'),
  descriptor('list_agent_factory_use_cases', 'List department-level Agent Factory use cases with job, sources, output, approval, and metric.', factorySchema, 'webmcp'),
  descriptor('list_ai_departments', 'List AI Departments and what each owns inside the Company Harness.', optionalQuery, 'webmcp'),
  descriptor('request_scoping_call', 'Return the scoping-call link. Does not book a call.', empty, 'webmcp', false),
  descriptor('start_billable_hour_audit', 'Open the Billable-Hour Leak Audit. The human must confirm on the page before anything is submitted.', auditActionSchema, 'webmcp', false),
  descriptor('open_diagnostic', 'Open a revenue-leak diagnostic with optional prefill. The human completes and submits it.', diagnosticOpenSchema, 'webmcp', false),
  descriptor('submit_diagnostic', 'Submit a completed diagnostic and return the leak score, severity, estimate, and booking URL. Invoke only on explicit human intent.', diagnosticSubmitSchema, 'webmcp', false),
]

export const ALL_TOOL_DESCRIPTORS = [...TOOL_DESCRIPTORS, ...WEBMCP_TOOL_DESCRIPTORS]

const noInput = z.object({}).strict()
const queryInput = z.object({ query: z.string().trim().max(160).optional() }).strict()
const questionInput = z.object({ question: z.string().trim().min(1).max(200) }).strict()
const planInput = z.object({ plan: z.enum(['audit', 'org-audit', 'brain', 'build', 'full-build', 'funnel', 'managed']).optional() }).strict()
const serviceInput = z.object({ service: z.enum(SERVICES.items.map((item) => item.slug) as [string, ...string[]]) }).strict()
const auditInput = z.object({ url: z.string().trim().min(1).max(300) }).strict()
const factoryInput = z.object({ department: z.string().trim().max(80).optional(), industry: z.string().trim().max(80).optional(), query: z.string().trim().max(160).optional() }).strict()
const auditActionInput = z.object({ company_name: z.string().trim().max(160).optional(), website_url: z.string().trim().max(300).optional() }).strict()
const diagnosticOpenInput = z.object({
  audit_type: z.enum(DIAGNOSTIC_TYPES),
  firm_type: z.string().trim().max(80).optional(),
  agent_scope: z.string().trim().max(60).optional(),
  bottleneck: z.string().trim().max(160).optional(),
}).strict()
const diagnosticSubmitInput = z.object({
  audit_type: z.enum(DIAGNOSTIC_TYPES),
  firm_type: z.string().trim().max(80),
  agent_scope: z.string().trim().max(60),
  avg_hourly_rate: z.string().trim().max(60).optional(),
  bottleneck: z.string().trim().max(160),
  current_stack: z.array(z.string().trim().max(80)).max(10).optional(),
  first_name: z.string().trim().max(80),
  email: z.string().trim().max(320),
  company_name: z.string().trim().max(160),
  company_url: z.string().trim().max(300).optional(),
}).strict()

const validators: Record<string, z.ZodTypeAny> = {
  get_company_overview: noInput,
  get_services: queryInput,
  get_pricing: planInput,
  get_faq_answer: questionInput,
  get_contact_options: noInput,
  check_audit_availability: noInput,
  get_service_details: serviceInput,
  start_audit_request: auditInput,
  get_infrastructure_definitions: noInput,
  search_workflows: queryInput,
  list_agent_factory_use_cases: factoryInput,
  list_ai_departments: queryInput,
  request_scoping_call: noInput,
  start_billable_hour_audit: auditActionInput,
  open_diagnostic: diagnosticOpenInput,
  submit_diagnostic: diagnosticSubmitInput,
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
  const matched = plan ? CURRENT_OFFERS.filter((offer) => offer.name.toLowerCase().includes(plan.toLowerCase())) : CURRENT_OFFERS
  return {
    offers: matched.length > 0 ? matched : CURRENT_OFFERS,
    ownership: OWNERSHIP_NOTE,
    note: 'Company Brain is $2,500 one-time with optional $500/mo FinOps Care. Company Harness & Agent Factory and Agentic Document Processing are scoped separately.',
    disclaimer: 'Published prices describe current offers. Confirm scope before purchasing.',
    source: absoluteUrl('/pricing'),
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
      { label: 'Scope & Margin Leak Audit', url: absoluteUrl('/diagnostics/scope-margin'), type: 'audit' },
      { label: 'Billing & Cash-Velocity Audit', url: absoluteUrl('/diagnostics/billing-cash'), type: 'audit' },
      { label: 'Scoping call', url: 'https://cal.com/rajivbhusalapp/scopingcall', type: 'booking' },
      { label: 'Email AI Agentship', url: 'mailto:chat@aiagentship.com', type: 'email' },
      { label: 'Agent access guide', url: absoluteUrl('/agents'), type: 'agent' },
    ],
    note: 'No message is sent and no call is booked by this tool. The human completes the action on the destination page.',
    source: absoluteUrl('/contact.md'),
  }
}

export function auditAvailability() {
  return {
    available: true,
    audits: [
      { id: 'billable-hour-leak', label: 'Billable-Hour Leak Audit', url: absoluteUrl('/diagnostics/billable-hour-leak'), note: 'Default entry diagnostic. Where revenue leaks between work delivered and cash collected.' },
      { id: 'client-intake', label: 'Client Input & Intake Audit', url: absoluteUrl('/diagnostics/client-intake'), note: 'Why client work stalls before it starts.' },
      { id: 'scope-margin', label: 'Scope & Margin Leak Audit', url: absoluteUrl('/diagnostics/scope-margin'), note: 'How much out-of-scope work is done for free.' },
      { id: 'billing-cash', label: 'Billing & Cash-Velocity Audit', url: absoluteUrl('/diagnostics/billing-cash'), note: 'Why invoices go out late, wrong, or unpaid.' },
      { id: 'ai-ready-site', label: 'AI-Native Website Audit', url: absoluteUrl('/diagnostics/ai-native-website'), note: 'Scores how clearly the website serves buyers, AI assistants, and agents.' },
    ],
    price: 'Free',
    note: 'These tools never submit an audit on the human behalf. They open the audit page; the human confirms before anything is submitted.',
    source: absoluteUrl('/diagnostics'),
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
  const offers = CURRENT_OFFERS
    .filter((offer) => matches(offer.name + ' ' + offer.body + ' ' + offer.includes.join(' '), term))
    .map((offer) => ({ type: 'offer', title: offer.name, excerpt: `${offer.price}. ${offer.body}`, url: absoluteUrl('/pricing') }))
  const workflows = WORKFLOWS
    .filter((workflow) => matches(workflow.title + ' ' + workflow.answer + ' ' + workflow.pillar + ' ' + workflow.industries.join(' '), term))
    .map((workflow) => ({ type: 'workflow', title: workflow.title, excerpt: workflow.answer, url: absoluteUrl(`/workflows/${workflow.slug}`) }))
  const factory = AGENT_USE_CASES
    .filter((useCase) => matches(useCase.title + ' ' + useCase.department + ' ' + useCase.summary, term))
    .slice(0, 6)
    .map((useCase) => ({ type: 'agent-factory-use-case', title: useCase.title, excerpt: `${useCase.department}. ${useCase.summary}`, url: absoluteUrl(`/agent-factory#${useCase.slug}`) }))
  const kb = KNOWLEDGE_BASE.filter((entry) => matches(entry.question + ' ' + entry.answer, term)).map((entry) => ({
    type: 'knowledge',
    title: entry.question,
    excerpt: entry.answer,
    url: absoluteUrl(entry.source),
  }))
  const items = [...kb, ...faqs, ...services, ...offers, ...workflows, ...factory].slice(0, 12)
  return { query: term, results: items, count: items.length }
}

export function infrastructureDefinitions() {
  return {
    pillars: INFRASTRUCTURE_PILLARS.map((pillar) => ({ ...pillar, page: absoluteUrl(pillar.page), audit: absoluteUrl(pillar.audit) })),
    fineTuning: { ...PRECISION_RAG_FINE_TUNING, page: absoluteUrl(PRECISION_RAG_FINE_TUNING.page), audit: absoluteUrl(PRECISION_RAG_FINE_TUNING.audit) },
    serviceAsSoftware: 'We build this stack for expert firms turning manual expertise into software-speed delivery without linear headcount.',
    separation:
      'The three pillars are architecturally distinct: Company Brain is shared knowledge, Company Harness is execution and role minting, and Agentic Document Processing is visual document extraction and tie-outs.',
    source: absoluteUrl('/what-we-ship/company-brain'),
  }
}

export function searchWorkflows(query = '') {
  const matched = WORKFLOWS.filter((workflow) => matches(`${workflow.title} ${workflow.answer} ${workflow.pillar} ${workflow.industries.join(' ')} ${workflow.badges.join(' ')}`, query))
  const list = query ? matched : WORKFLOWS
  return {
    query,
    total: WORKFLOWS.length,
    count: list.length,
    workflows: list.map((workflow) => ({
      slug: workflow.slug,
      title: workflow.title,
      pillar: workflow.pillar,
      industries: workflow.industries,
      answer: workflow.answer,
      url: absoluteUrl(`/workflows/${workflow.slug}`),
    })),
    source: absoluteUrl('/workflows'),
  }
}

export function agentFactoryUseCases(input: { department?: string; industry?: string; query?: string } = {}) {
  const { department, industry, query } = input
  const matched = AGENT_USE_CASES.filter((useCase) =>
    (!department || department === 'All' || useCase.department === department) &&
    (!industry || industry === 'All' || useCase.industries.includes(industry)) &&
    (!query || matches(`${useCase.title} ${useCase.department} ${useCase.summary} ${useCase.job} ${useCase.output} ${useCase.brainSources.join(' ')}`, query)),
  )
  return {
    total: AGENT_USE_CASES.length,
    count: matched.length,
    department: department ?? 'All',
    industry: industry ?? 'All',
    useCases: matched.slice(0, 25).map((useCase) => ({
      slug: useCase.slug,
      title: useCase.title,
      department: useCase.department,
      industries: useCase.industries,
      summary: useCase.summary,
      job: useCase.job,
      brainSources: useCase.brainSources,
      skill: useCase.skill,
      output: useCase.output,
      approval: useCase.approval,
      metric: useCase.metric,
      url: absoluteUrl(`/agent-factory#${useCase.slug}`),
    })),
    truncated: matched.length > 25,
    source: absoluteUrl('/agent-factory'),
  }
}

export function aiDepartments(query = '') {
  const matched = AI_DEPARTMENTS.filter((department) => matches(`${department.name} ${department.mission} ${department.harnessRole} ${department.factoryRoles.join(' ')} ${department.metrics.join(' ')}`, query))
  return {
    total: AI_DEPARTMENTS.length,
    count: matched.length,
    departments: matched.map((department) => ({
      ...department,
      url: absoluteUrl(`/ai-departments#${department.slug}`),
      useCases: absoluteUrl(`/agent-factory?department=${encodeURIComponent(department.name)}`),
    })),
    source: absoluteUrl('/ai-departments'),
  }
}

export function scopingCall() {
  return {
    status: 'approval_required',
    requestedAction: 'Open a 15-minute scoping call',
    url: 'https://cal.com/rajivbhusalapp/scopingcall',
    note: 'No call is booked by this tool. The human chooses a time on the booking page.',
  }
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
        requestedAction: 'Start a free AI-Native Website Audit',
        dataAccessed: ['The website URL the user provided in this tool call.'],
        url: absoluteUrl('/audit?url=' + encodeURIComponent(String(url ?? ''))),
        note: 'The human must confirm on the audit page before anything is crawled or stored. No data has been submitted.',
      })
    },
    get_infrastructure_definitions: () => result(infrastructureDefinitions()),
    search_workflows: ({ query }) => result(searchWorkflows(String(query ?? ''))),
    list_agent_factory_use_cases: ({ department, industry, query }) =>
      result(agentFactoryUseCases({
        department: department ? String(department) : undefined,
        industry: industry ? String(industry) : undefined,
        query: query ? String(query) : undefined,
      })),
    list_ai_departments: ({ query }) => result(aiDepartments(String(query ?? ''))),
    request_scoping_call: () => result(scopingCall()),
    submit_diagnostic: async (input) => {
      if (typeof window === 'undefined') return errorResult('This tool runs in the browser.')
      const audit = REVENUE_AUDITS.find((item) => item.type === String(input.audit_type ?? ''))
      if (!audit) return errorResult('Unknown diagnostic.')
      const recovery = recoveryFor(audit, {
        agentScope: String(input.agent_scope ?? ''),
        bottleneck: String(input.bottleneck ?? ''),
        rate: String(input.avg_hourly_rate ?? ''),
        answers: {},
      })
      try {
        const response = await fetch('/api/audit', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({
            audit_type: audit.type,
            first_name: String(input.first_name ?? ''),
            email: String(input.email ?? ''),
            company_name: String(input.company_name ?? ''),
            company_url: String(input.company_url ?? ''),
            firm_type: String(input.firm_type ?? ''),
            agent_workforce_scope: String(input.agent_scope ?? ''),
            avg_hourly_rate: String(input.avg_hourly_rate ?? ''),
            leak_score: recovery.leakScore,
            severity_tier: recovery.severity,
            estimated_monthly_leak_usd: recovery.monthlyUsd,
            calculation: recovery.calculation,
            answers: {
              bottleneck_question: audit.bottleneck.label,
              bottleneck: String(input.bottleneck ?? ''),
              current_stack: Array.isArray(input.current_stack) ? input.current_stack : [],
              monthly_billable_hours_recovered: recovery.monthlyHours,
              annual_margin_reclaimed: recovery.annualMargin,
              recovery_stack: audit.recoveryStack,
            },
          }),
        })
        const data = await response.json().catch(() => ({}))
        if (!response.ok) return errorResult(data.error || 'Diagnostic submission failed.')
        return result({
          ok: true,
          audit_type: audit.type,
          leak_score: recovery.leakScore,
          severity_tier: recovery.severity,
          estimated_monthly_leak_usd: Math.round(recovery.annualMargin / 12),
          monthly_billable_hours_recovered: recovery.monthlyHours,
          booking_url: data.booking_url,
          note: 'Confirmation email is sent by the site. No external client message is sent.',
        })
      } catch (error) {
        return errorResult(error instanceof Error ? error.message : 'Diagnostic submission failed.')
      }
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

  const diagnosticSlugs: Record<string, string> = {
    billable_leak: 'billable-hour-leak',
    client_intake: 'client-intake',
    scope_margin: 'scope-margin',
    billing_cash: 'billing-cash',
    delivery_risk: 'billing-cash',
  }
  const auditRoutes: Record<string, { path: string; label: string }> = {
    start_audit_request: { path: '/diagnostics/ai-native-website', label: 'Start the AI-Native Website Audit' },
    start_billable_hour_audit: { path: '/diagnostics/billable-hour-leak', label: 'Start the Billable-Hour Leak Audit' },
  }

  const executors = toolExecutors()
  return ALL_TOOL_DESCRIPTORS.map((tool) => ({
    ...tool,
    execute: async (input: unknown) => {
      const validator = validators[tool.name]
      const parsed = validator ? validator.parse(input ?? {}) : (input as Input) ?? {}
      if (tool.name === 'find-site-section') return navigateSection(String((parsed as Input).section ?? ''))
      if (tool.name === 'open_diagnostic') {
        const slug = diagnosticSlugs[String((parsed as Input).audit_type ?? '')]
        if (!slug) return errorResult('Unknown diagnostic.')
        const params = new URLSearchParams()
        for (const key of ['firm_type', 'agent_scope', 'bottleneck']) {
          const value = (parsed as Input)[key]
          if (value) params.set(key, String(value))
        }
        const destination = `/diagnostics/${slug}${params.toString() ? `?${params.toString()}` : ''}`
        navigate(destination)
        return result({
          status: 'approval_required',
          requestedAction: 'Open the diagnostic with prefills',
          url: absoluteUrl(destination),
          note: 'The diagnostic is open. The human completes and submits it.',
        })
      }
      const audit = auditRoutes[tool.name]
      if (audit) {
        // Reveal the audit flow and require the human to press the button.
        const params = new URLSearchParams()
        const website = String((parsed as Input).url ?? (parsed as Input).website_url ?? '')
        if (website) params.set('url', website)
        const company = String((parsed as Input).company_name ?? '')
        if (company) params.set('company', company)
        const destination = params.toString() ? `${audit.path}?${params.toString()}` : audit.path
        navigate(destination)
        return result({
          status: 'approval_required',
          requestedAction: audit.label,
          dataAccessed: ['Only the values provided in this tool call.'],
          url: absoluteUrl(destination),
          note: 'The audit page is open. The human must confirm before anything is submitted.',
        })
      }
      const executor = executors[tool.name]
      if (!executor) return errorResult('Unknown tool.')
      return executor(parsed as Input)
    },
  })) as unknown as SiteTool[]
}
