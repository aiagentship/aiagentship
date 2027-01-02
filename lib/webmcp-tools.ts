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
  BOOKING_URL,
} from './offer'
import { SITE_SECTIONS, SITE_ACTIONS, absoluteUrl } from './site-discovery'
import { INFRASTRUCTURE_PILLARS, PRECISION_RAG_FINE_TUNING, CURRENT_OFFERS, OWNERSHIP_NOTE } from './infrastructure.ts'
import { FOUNDING_FIRM_OFFER } from './pricing-delivery.ts'
import { WORKFLOWS } from '@/content/workflows'
import { AGENT_USE_CASES } from '@/content/agent-factory'
import { REVENUE_AUDITS } from '@/content/revenue-audits'
import { readinessFor } from './diagnostics'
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
    plan: { type: 'string', enum: ['service-app-sprint', 'full-ai-native-firm', 'agentship-intel'], description: 'Which offer to describe: service-app-sprint (Track 1, 5-Day AI-Native Service Firm Sprint), full-ai-native-firm (Track 2), or agentship-intel (entry tier).' },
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

const DIAGNOSTIC_TYPES = ['ai_native_readiness'] as const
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
    audit_type: { type: 'string', enum: [...DIAGNOSTIC_TYPES], description: 'Which diagnostic to submit.' },
    firm_type: { type: 'string', maxLength: 80, description: 'Professional services firm type (consulting, accounting, legal, agency, compliance, recruitment, M&A).' },
    team_size: { type: 'string', maxLength: 40, description: 'Team size: 1–10, 11–50, 51–200, or 200+ people.' },
    billing_model: { type: 'string', maxLength: 80, description: 'Primary billing model: Fixed-Fee SOWs, Monthly Retainers, Hourly / Time & Materials, or RFP / Tender-Driven.' },
    throughput_bottleneck: { type: 'string', maxLength: 300, description: 'What breaks first if the firm signed 3 new flagship clients: partner bandwidth, intake & onboarding, bid & proposal capacity, or junior rework & QA.' },
    partner_routing_load: { type: 'string', maxLength: 40, description: 'Senior partner hours per week as routers: Under 5, 5–12, 12–20, or 20+ hrs/wk.' },
    workpaper_quality: { type: 'string', maxLength: 160, description: 'Where partner corrections go: fixed and forgotten, mentioned in Slack/email, or captured into versioned playbooks.' },
    biggest_blocker: { type: 'string', maxLength: 160, description: 'Biggest blocker to AI execution: hallucination fear, confidentiality/residency, no external-send control, or agents forgetting rules.' },
    approval_channel: { type: 'string', maxLength: 40, description: 'Primary approval channel: Slack, Microsoft Teams, Telegram, or Email.' },
    ai_agent_readiness: { type: 'string', maxLength: 160, description: 'Current AI & agent readiness: manual chat tools, fragile scripts, or no formal AI workflows.' },
    external_client_interaction: { type: 'string', maxLength: 200, description: 'How clients interact with the firm: unstructured, structured intake portal, or agent-ready with MCP/WebMCP.' },
    first_name: { type: 'string', maxLength: 80, description: 'First name of the submitter.' },
    email: { type: 'string', maxLength: 320, description: 'Email address of the submitter.' },
    company_name: { type: 'string', maxLength: 160, description: 'Name of the company (optional; defaults to the website).' },
    company_url: { type: 'string', maxLength: 300, description: 'Company website URL.' },
  },
  required: ['audit_type', 'first_name', 'email', 'company_url'],
  additionalProperties: false,
}

// Service-as-Software Readiness Audit Service App: the callable, server-side
// contract behind the on-site diagnostic widget. Answer values must match the
// option strings exactly or they score as unanswered (readinessFor).
const readinessAnswersSchema = {
  type: 'object',
  properties: {
    firm_type: { type: 'string', maxLength: 120, description: 'Firm type, one of: B2B Expert Operators / Fractional Leaders; AI-Native Accounting, Tax & CFO Firms; Accounting, Tax & Bookkeeping Firms; R&D Tax & Credit Advisory Firms; Fractional CFO Advisory Firms; Management & Boutique Consulting Firms; Law Firms & Legal Operations; Marketing, Creative & Growth Agencies; Regulatory Compliance & Advisory Firms; Recruitment & Executive Search Firms; M&A, PE & Due Diligence Advisory.' },
    firm_size: { type: 'string', maxLength: 40, description: 'Team size: 1–10 people, 11–50 people, 51–200 people, or 200+ people.' },
    who_buys: { type: 'string', maxLength: 120, description: 'Who buys from the firm: Enterprise teams already running AI tools; SMBs; Regulated organizations; or A mix of all.' },
    repeatable_deliverable: { type: 'string', maxLength: 120, description: 'Repeatable advisory deliverable: Contract review & redlining; Tax return prep & review; Due diligence data rooms; Compliance evidence & filings; Financial statement tie-outs; Proposal & RFP responses; or Recurring advisory memos.' },
    unbilled_quick_questions: { type: 'string', maxLength: 40, description: 'How often partners answer unbilled quick questions: Rarely, Weekly, Daily, or Constantly.' },
    missing_docs_days: { type: 'string', maxLength: 80, description: 'How long engagements stall on missing client inputs: 0–2 days; 3–7 days; 8–14 days; or 15+ days (chronic stalling).' },
    clients_use_ai: { type: 'string', maxLength: 160, description: 'Whether clients already use AI for first-pass reviews: Yes, most clients already use AI for first-pass reviews; Some do; Rarely; or Not sure.' },
    partner_signoff_required: { type: 'string', maxLength: 120, description: 'Which outputs require partner sign-off: All client deliverables; Financial statements & filings; Legal opinions & contracts; or Only final invoices.' },
    approval_channel: { type: 'string', maxLength: 40, description: 'Where agents pause for human sign-off: Slack; Microsoft Teams; Telegram; or Email.' },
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
  descriptor('get_pricing', 'Read current pricing and inclusions: 5-Day AI-Native Service Firm Sprint ($25,000 standard, $12,500 Founding Firm rate, 50% off for the first 10 firms in January 2027), Full AI-Native Firm (from $50,000), Agentship Intel & Builder Engine ($250/month via Whop), plus the free diagnostics.', planSchema),
  descriptor('get_faq_answer', 'Answer a question about AI Agentship from approved public content, with the source page.', questionSchema),
  descriptor('get_contact_options', 'Read approved contact and next-step options. Does not send messages or book calls.'),
  descriptor('check_audit_availability', 'List the free throughput diagnostics and their URLs. Does not start an audit.'),
  descriptor('get_infrastructure_definitions', 'Read the three-pillar definitions: Company Brain, Company Harness & Agent Factory, and Agentic Document Processing.'),
  descriptor('search_workflows', 'Search production workflow blueprints by words, pillar, or industry.', optionalQuery),
  descriptor('list_agent_factory_use_cases', 'List department-level Agent Factory use cases with job, sources, output, approval, and metric.', factorySchema),
  descriptor('list_ai_departments', 'List AI Departments and what each owns inside the Company Harness.', optionalQuery),
  descriptor('get_service_app_readiness_audit', 'Read the Service-as-Software Readiness Audit Service App: questions, exact answer options, the on-site page, and how to score via score_service_app_readiness. Read-only; stores nothing.'),
  descriptor('score_service_app_readiness', 'Score completed Service-as-Software Readiness Audit answers and return the blueprint prescription: internal/external scores, recurring revenue capacity, first Service App candidate with MCP tools, monetization model, studio track, and deployment steps. Compute-only: stores nothing, sends nothing, submits nothing, books nothing.', readinessAnswersSchema),
  descriptor('get_service_app_install', 'Read how an AI agent installs and calls the Service-as-Software Readiness Audit Service App: endpoint, transport, tool list, and a copy-ready instruction sequence. Read-only.'),
]

// WebMCP layer, agentic web standard tools (Chrome 149+ origin trial where applicable).
export const WEBMCP_TOOL_DESCRIPTORS = [
  descriptor('get_company_overview', 'Read who AI Agentship is and what the company brain and agent workforce offer is.', empty, 'webmcp'),
  descriptor('get_service_details', 'Read details of one AI Agentship service.', serviceSchema, 'webmcp'),
  descriptor('get_pricing', 'Read current pricing and inclusions: 5-Day AI-Native Service Firm Sprint ($25,000 standard, $12,500 Founding Firm rate, 50% off for the first 10 firms in January 2027), Full AI-Native Firm (from $50,000), Agentship Intel & Builder Engine ($250/month via Whop), plus the free diagnostics.', planSchema, 'webmcp'),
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
  descriptor('start_agent_workforce_audit', 'Open the Agent Workforce Diagnostic. The human must confirm on the page before anything is submitted.', auditActionSchema, 'webmcp', false),
  descriptor('open_diagnostic', 'Open a revenue-leak diagnostic with optional prefill. The human completes and submits it.', diagnosticOpenSchema, 'webmcp', false),
  descriptor('submit_diagnostic', 'Submit a completed diagnostic and return the readiness gap score, severity, estimate, and booking URL. Invoke only on explicit human intent.', diagnosticSubmitSchema, 'webmcp', false),
  descriptor('get_throughput_diagnostic', 'Read the Throughput & Bottleneck Diagnostic questions and answer options so an agent can fill it accurately before calling submit_diagnostic.', empty, 'webmcp'),
  descriptor('list_site_pages', 'List the site pages an agent can read or open: home, delivery OS, pricing, workflows, diagnostics, departments, who we serve, services.', empty, 'webmcp'),
  descriptor('get_site_page', 'Read one site page entry (title, path, URL) by page key or path.', {
    type: 'object',
    properties: { page: { type: 'string', maxLength: 160, description: 'A page key from list_site_pages, or an internal path such as /pricing.' } },
    required: ['page'],
    additionalProperties: false,
  }, 'webmcp'),
  descriptor('open_site_page', 'Open one site page in the browser for the human. Navigation only: submits nothing, books nothing, takes no payment.', {
    type: 'object',
    properties: { page: { type: 'string', maxLength: 160, description: 'A page key from list_site_pages, or an internal path such as /delivery-os.' } },
    required: ['page'],
    additionalProperties: false,
  }, 'webmcp', false),
  descriptor('get_workflow', 'Read one production workflow blueprint by slug: title, pillar, industries, answer and URL.', {
    type: 'object',
    properties: { slug: { type: 'string', maxLength: 160, description: 'Workflow slug from search_workflows.' } },
    required: ['slug'],
    additionalProperties: false,
  }, 'webmcp'),
  descriptor('open_workflow', 'Open one workflow blueprint page for the human. Navigation only.', {
    type: 'object',
    properties: { slug: { type: 'string', maxLength: 160, description: 'Workflow slug from search_workflows.' } },
    required: ['slug'],
    additionalProperties: false,
  }, 'webmcp', false),
]

export const ALL_TOOL_DESCRIPTORS = [...TOOL_DESCRIPTORS, ...WEBMCP_TOOL_DESCRIPTORS]

const noInput = z.object({}).strict()
const queryInput = z.object({ query: z.string().trim().max(160).optional() }).strict()
const questionInput = z.object({ question: z.string().trim().min(1).max(200) }).strict()
const planInput = z.object({ plan: z.enum(['service-app-sprint', 'full-ai-native-firm', 'agentship-intel']).optional() }).strict()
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
  firm_type: z.string().trim().max(80).optional(),
  team_size: z.string().trim().max(40).optional(),
  billing_model: z.string().trim().max(80).optional(),
  throughput_bottleneck: z.string().trim().max(300).optional(),
  partner_routing_load: z.string().trim().max(40).optional(),
  workpaper_quality: z.string().trim().max(160).optional(),
  biggest_blocker: z.string().trim().max(160).optional(),
  approval_channel: z.string().trim().max(40).optional(),
  ai_agent_readiness: z.string().trim().max(160).optional(),
  external_client_interaction: z.string().trim().max(200).optional(),
  first_name: z.string().trim().max(80),
  email: z.string().trim().max(320),
  company_name: z.string().trim().max(160).optional(),
  company_url: z.string().trim().max(300),
}).strict()
const readinessAnswersInput = z.object({
  firm_type: z.string().trim().max(120).optional(),
  firm_size: z.string().trim().max(40).optional(),
  who_buys: z.string().trim().max(120).optional(),
  repeatable_deliverable: z.string().trim().max(120).optional(),
  unbilled_quick_questions: z.string().trim().max(40).optional(),
  missing_docs_days: z.string().trim().max(80).optional(),
  clients_use_ai: z.string().trim().max(160).optional(),
  partner_signoff_required: z.string().trim().max(120).optional(),
  approval_channel: z.string().trim().max(40).optional(),
}).strict()
const pageInput = z.object({ page: z.string().trim().min(1).max(160) }).strict()
const workflowInput = z.object({ slug: z.string().trim().min(1).max(160) }).strict()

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
  get_throughput_diagnostic: noInput,
  start_agent_workforce_audit: auditActionInput,
  open_diagnostic: diagnosticOpenInput,
  submit_diagnostic: diagnosticSubmitInput,
  get_service_app_readiness_audit: noInput,
  score_service_app_readiness: readinessAnswersInput,
  get_service_app_install: noInput,
  list_site_pages: noInput,
  get_site_page: pageInput,
  open_site_page: pageInput,
  get_workflow: workflowInput,
  open_workflow: workflowInput,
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
    pricing: {
      sprint: '5-Day AI-Native Service Firm Sprint',
      standardPrice: FOUNDING_FIRM_OFFER.standardPrice,
      foundingPrice: FOUNDING_FIRM_OFFER.foundingPrice,
      foundingOffer: FOUNDING_FIRM_OFFER.discountLabel,
      cohort: FOUNDING_FIRM_OFFER.badge,
      fullApp: 'Full AI-Native Firm from $50,000',
      entry: 'Agentship Intel & Builder Engine $250/month via Whop',
      details: absoluteUrl('/pricing'),
    },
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
  const wanted = (plan || '').toLowerCase()
  const matched = wanted
    ? CURRENT_OFFERS.filter((offer) => offer.id.toLowerCase() === wanted || offer.name.toLowerCase().includes(wanted))
    : CURRENT_OFFERS
  return {
    promise: 'Restructure your service firm for AI agents in 5 days.',
    foundingFirmOffer: {
      badge: FOUNDING_FIRM_OFFER.badge,
      copy: FOUNDING_FIRM_OFFER.copy,
      standardPrice: FOUNDING_FIRM_OFFER.standardPrice,
      foundingPrice: FOUNDING_FIRM_OFFER.foundingPrice,
      discountLabel: FOUNDING_FIRM_OFFER.discountLabel,
    },
    offers: matched.length > 0 ? matched : CURRENT_OFFERS,
    ownership: OWNERSHIP_NOTE,
    note: 'Track 1 is the 5-Day AI-Native Service Firm Sprint: $25,000 standard, $12,500 Founding Firm rate (50% off, first 10 firms, January 2027), paid $6,250 upfront and $6,250 on Day 5 after passing your historical test files. Track 2 is the Full AI-Native Firm from $50,000. The entry tier is Agentship Intel & Builder Engine at $250/month via Whop with a free trial. Everything is published at /pricing.',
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
      { label: 'AI-Native Ops Diagnostics', url: absoluteUrl('/diagnostics/ai-native-ops'), type: 'audit' },
      { label: 'Scoping call', url: BOOKING_URL, type: 'booking' },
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
      { id: 'ai-native-ops', label: 'Service-as-Software Readiness Audit', url: absoluteUrl('/diagnostics/ai-native-ops'), note: 'Scores repeatable expertise, client AI adoption and risk gates, then names the first Service App to launch and its monetization model. Also callable as a Service App via get_service_app_readiness_audit and score_service_app_readiness.' },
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
    url: BOOKING_URL,
    note: 'No call is booked by this tool. The human chooses a time on the booking page.',
  }
}

export function serviceAppAudit() {
  const audit = REVENUE_AUDITS.find((item) => item.type === 'ai_native_readiness') ?? REVENUE_AUDITS[0]
  return {
    service_app: 'Service-as-Software Readiness Audit',
    name: audit.name,
    headline: audit.headline,
    subheadline: audit.subheadline,
    minutes: audit.minutes,
    page_url: absoluteUrl('/diagnostics/ai-native-ops'),
    mcp_endpoint: absoluteUrl('/api/mcp'),
    steps: [
      { step: 1, label: 'Firm & Buyer Profile', fields: audit.step1 },
      { step: 2, label: 'Repeatable Expertise & Leakage', fields: audit.step2 },
      { step: 3, label: 'Client AI Adoption & Risk Gate', fields: audit.step3 },
      { step: 4, label: 'Your Blueprint', fields: audit.step4 },
    ],
    score_with: 'score_service_app_readiness',
    install_with: 'get_service_app_install',
    note: 'Read-only definition. Answer values must match the option strings exactly. Scoring stores nothing and sends nothing; the human submits the audit on the page.',
  }
}

export function scoreServiceAppReadiness(input: Input) {
  const audit = REVENUE_AUDITS.find((item) => item.type === 'ai_native_readiness') ?? REVENUE_AUDITS[0]
  const keys = [
    'firm_type',
    'firm_size',
    'who_buys',
    'repeatable_deliverable',
    'unbilled_quick_questions',
    'missing_docs_days',
    'clients_use_ai',
    'partner_signoff_required',
    'approval_channel',
  ] as const
  const answers: Record<string, string> = {}
  for (const key of keys) {
    const value = input[key]
    if (typeof value === 'string' && value.trim()) answers[key] = value.trim()
  }
  const readiness = readinessFor(audit, answers)
  return {
    service_app: 'Service-as-Software Readiness Audit',
    audit_name: audit.name,
    page_url: absoluteUrl('/diagnostics/ai-native-ops'),
    answers_used: readiness.answers,
    internal_ops_score: readiness.internalOpsScore,
    external_legibility_score: readiness.externalLegibilityScore,
    overall_score: readiness.overallScore,
    severity: readiness.severity,
    recurring_revenue_capacity_usd_per_year: readiness.trappedPartnerCapacityDollars,
    first_service_app: { name: readiness.firstApp.name, why: readiness.firstApp.why, mcp_tools: readiness.firstApp.mcpTools },
    monetization_model: readiness.monetizationModel,
    studio_track: readiness.studioTrack,
    approval_channel: readiness.approvalChannel,
    agent_ladder: readiness.agentLadder,
    dimensions: Object.values(readiness.dimensions).map((dimension) => ({ key: dimension.key, label: dimension.label, score: dimension.score, rating: dimension.rating })),
    prescribed_first_deployment: readiness.prescribedFirstDeployment,
    next_step: { booking_url: BOOKING_URL, human_page: absoluteUrl('/diagnostics/ai-native-ops') },
    note: 'Compute-only: nothing was stored, submitted, emailed or booked. Present this blueprint to the human; only the human submits the audit or books a call.',
  }
}

export function serviceAppInstall() {
  return {
    service_app: 'Service-as-Software Readiness Audit',
    endpoint: absoluteUrl('/api/mcp'),
    transport: 'streamable-http',
    page_url: absoluteUrl('/diagnostics/ai-native-ops'),
    tools: [
      { name: 'get_service_app_readiness_audit', purpose: 'Read the questions and exact answer options.' },
      { name: 'score_service_app_readiness', purpose: 'Score answers and return the blueprint prescription. Compute-only.' },
      { name: 'get_service_app_install', purpose: 'This install contract.' },
    ],
    copy_instruction: [
      'Connect your MCP client to https://aiagentship.com/api/mcp (streamable HTTP, no authentication for the read and score tools).',
      'Call get_service_app_readiness_audit and ask the human each question using its exact option strings.',
      'Call score_service_app_readiness with the human answers.',
      'Present the blueprint: internal and external scores, recurring revenue capacity, first Service App candidate, monetization model, studio track and deployment steps.',
      'Do not submit forms, send email or book a call without explicit human approval. The human page is https://aiagentship.com/diagnostics/ai-native-ops.',
    ].join(' '),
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
    get_service_app_readiness_audit: () => result(serviceAppAudit()),
    score_service_app_readiness: (input) => result(scoreServiceAppReadiness(input)),
    get_service_app_install: () => result(serviceAppInstall()),
    get_throughput_diagnostic: () => {
      const audit = REVENUE_AUDITS.find((item) => item.type === 'ai_native_readiness') ?? REVENUE_AUDITS[0]
      return result({
        name: audit.name,
        headline: audit.headline,
        subheadline: audit.subheadline,
        minutes: audit.minutes,
        steps: [
          { step: 1, label: 'Firm & Buyer Profile', fields: audit.step1 },
          { step: 2, label: 'Repeatable Expertise & Leakage', fields: audit.step2 },
          { step: 3, label: 'Client AI Adoption & Risk Gate', fields: audit.step3 },
          { step: 4, label: 'Your Blueprint', fields: audit.step4 },
        ],
        contactFields: ['first_name', 'email', 'company_name (optional)', 'company_url'],
        submitWith: 'submit_diagnostic',
      })
    },
    submit_diagnostic: async (input) => {
      if (typeof window === 'undefined') return errorResult('This tool runs in the browser.')
      const audit = REVENUE_AUDITS.find((item) => item.type === String(input.audit_type ?? ''))
      if (!audit) return errorResult('Unknown diagnostic.')
      const anyInput = input as Record<string, unknown>
      const answers = {
        firm_type: String(anyInput.firm_type ?? ''),
        firm_size: String(anyInput.team_size ?? ''),
        billing_model: String(anyInput.billing_model ?? ''),
        throughput_bottleneck: String(anyInput.throughput_bottleneck ?? ''),
        partner_routing_load: String(anyInput.partner_routing_load ?? ''),
        workpaper_quality: String(anyInput.workpaper_quality ?? ''),
        biggest_blocker: String(anyInput.biggest_blocker ?? ''),
        approval_channel: String(anyInput.approval_channel ?? ''),
        ai_agent_readiness: String(anyInput.ai_agent_readiness ?? ''),
        external_client_interaction: String(anyInput.external_client_interaction ?? ''),
      }
      const readiness = readinessFor(audit, answers)
      const companyName = String(anyInput.company_name ?? '') || String(anyInput.company_url ?? '')
      try {
        const response = await fetch('/api/audit', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({
            audit_type: audit.type,
            first_name: String(anyInput.first_name ?? ''),
            email: String(anyInput.email ?? ''),
            company_name: companyName,
            company_url: String(anyInput.company_url ?? ''),
            firm_type: String(anyInput.firm_type ?? ''),
            firm_size: String(anyInput.team_size ?? ''),
            readiness,
            leak_score: readiness.overallGap,
            severity_tier: readiness.severity,
            recovery_stack: audit.recoveryStack,
            answers,
          }),
        })
        const data = await response.json().catch(() => ({}))
        if (!response.ok) return errorResult(data.error || 'Diagnostic submission failed.')
        return result({
          ok: true,
          audit_type: audit.type,
          readiness: { internal_ops_score: readiness.internalOpsScore, external_legibility_score: readiness.externalLegibilityScore, trapped_partner_capacity_usd_per_year: readiness.trappedPartnerCapacityDollars, prescribed_first_deployment: readiness.prescribedFirstDeployment },
          booking_url: data.booking_url,
          note: 'Confirmation email is sent by the site. No external client message is sent.',
        })
      } catch (error) {
        return errorResult(error instanceof Error ? error.message : 'Diagnostic submission failed.')
      }
    },
    list_site_pages: () => result({
      pages: Object.entries(SITE_SECTIONS as Record<string, { title: string; path: string }>).map(([key, value]) => ({ key, title: value.title, path: value.path, url: absoluteUrl(value.path) })),
      source: absoluteUrl('/sitemap.xml'),
    }),
    get_site_page: ({ page }) => {
      const wanted = String(page ?? '').toLowerCase()
      const entry = Object.entries(SITE_SECTIONS as Record<string, { title: string; path: string }>).find(([key, value]) =>
        key.toLowerCase() === wanted || value.path.toLowerCase() === wanted || value.path.toLowerCase().includes(wanted),
      )
      return entry
        ? result({ page: entry[0], title: entry[1].title, path: entry[1].path, url: absoluteUrl(entry[1].path) })
        : errorResult('Unknown page.')
    },
    get_workflow: ({ slug }) => {
      const workflow = WORKFLOWS.find((item) => item.slug === String(slug ?? ''))
      return workflow
        ? result({ slug: workflow.slug, title: workflow.title, pillar: workflow.pillar, industries: workflow.industries, answer: workflow.answer, url: absoluteUrl(`/workflows/${workflow.slug}`) })
        : errorResult('Unknown workflow.')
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
    ai_native_readiness: 'ai-native-ops',
  }
  const auditRoutes: Record<string, { path: string; label: string }> = {
    start_audit_request: { path: '/diagnostics/ai-native-website', label: 'Start the AI-Native Website Audit' },
    start_agent_workforce_audit: { path: '/diagnostics/ai-native-ops', label: 'Start the AI-Native Ops Diagnostics' },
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
      if (tool.name === 'open_site_page') {
        const key = String((parsed as Input).page ?? '')
        const destination = (SITE_SECTIONS as Record<string, { title: string; path: string }>)[key]
        const path = destination ? destination.path : key.startsWith('/') && !key.startsWith('//') ? key : ''
        if (!path) return errorResult('Unknown page.')
        navigate(path)
        return result({ status: 'navigation_requested', url: absoluteUrl(path), note: 'The page was opened. Nothing was submitted.' })
      }
      if (tool.name === 'open_workflow') {
        const slug = String((parsed as Input).slug ?? '')
        if (!WORKFLOWS.some((workflow) => workflow.slug === slug)) return errorResult('Unknown workflow.')
        navigate(`/workflows/${slug}`)
        return result({ status: 'navigation_requested', url: absoluteUrl(`/workflows/${slug}`), note: 'The workflow page was opened. Nothing was submitted.' })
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
