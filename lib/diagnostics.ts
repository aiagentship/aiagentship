import type { RevenueAudit } from '@/content/revenue-audits'

export type ReadinessDimensionKey =
  | 'documents'
  | 'data'
  | 'decisions'
  | 'delivery'
  | 'client_interface'
  | 'client_access'

export type ReadinessRating = 'Strong' | 'Developing' | 'Weak'
export type ReadinessSeverity = 'Critical' | 'High' | 'Moderate' | 'Low'

export type ReadinessDimension = {
  key: ReadinessDimensionKey
  label: string
  score: number
  gap: number
  rating: ReadinessRating
}

export type ReadinessFieldScore = {
  id: string
  label: string
  answer: string
  dimension: ReadinessDimensionKey
  normalized: number
  weight: number
  points: number
}

export type ReadinessEstimate = {
  overallScore: number
  overallGap: number
  internalScore: number
  internalGap: number
  externalScore: number
  externalGap: number
  severity: ReadinessSeverity
  weakerHalf: 'internal' | 'external' | 'both'
  dimensions: Record<ReadinessDimensionKey, ReadinessDimension>
  answers: Record<string, string | string[]>
  firstApp: { type: string; name: string; why: string; mcpTools: string[] }
  agentLadder: { level: number; label: string; next: string }
  bottleneck: string
  topOutcome: string
  currentStack: string[]
  scoredFields: ReadinessFieldScore[]
  formula: string
  // Throughput-specific fields
  trappedPartnerCapacity: string
  trappedPartnerCapacityDollars: number
  internalOpsScore: number
  externalLegibilityScore: number
  prescribedFirstDeployment: {
    step1: string
    step2: string
    step3: string
  }
  approvalChannel: string
}

// ── Throughput capacity estimates from Q4 (partner routing load) ──
const PARTNER_CAPACITY_MAP: Record<string, { label: string; dollars: number }> = {
  'Under 5 hrs/week (Est. $35k/yr trapped capacity)': {
    label: 'Under 5 hrs/week',
    dollars: 35000,
  },
  '5–15 hrs/week (Est. $110k/yr trapped capacity)': {
    label: '5–15 hrs/week',
    dollars: 110000,
  },
  '15–25 hrs/week (Est. $220k/yr trapped capacity)': {
    label: '15–25 hrs/week',
    dollars: 220000,
  },
  '25+ hrs/week (Est. $325k+/yr trapped capacity)': {
    label: '25+ hrs/week',
    dollars: 325000,
  },
}

// ── Throughput bottleneck → prescribed Agent Job MCP ──
const BOTTLENECK_TO_AGENT_JOB: Record<
  string,
  { label: string; mcpTools: string[]; why: string }
> = {
  'Partner review queue: everything waits for senior sign-off': {
    label: 'Scope-Guard & Delivery Agent',
    mcpTools: ['classify_scope_change', 'draft_change_order', 'flag_margin_risk'],
    why: 'Classifies incoming requests against the approved SOW or retainer, drafts change-order responses, logs approved changes, and flags margin risk — before partners spend hours reviewing.',
  },
  'Missing client inputs: documents, approvals, credentials stall kickoffs': {
    label: 'Client Input Recovery Agent',
    mcpTools: ['get_client_documents', 'check_approval_status', 'route_to_owner'],
    why: 'Captures every client request, identifies missing documents/approvals/credentials, chases the right person, and routes complete work to the right owner — so work starts immediately.',
  },
  'Scope creep: unbilled work absorbs delivery capacity': {
    label: 'Scope-Guard & Delivery Agent',
    mcpTools: ['classify_scope_change', 'draft_change_order', 'flag_margin_risk'],
    why: 'Catches unbilled scope expansion with clause citations and drafts deliverables — protecting margin on every engagement.',
  },
  'Rework: junior drafts come back from partners with heavy edits': {
    label: 'Client Input Recovery Agent',
    mcpTools: ['get_client_documents', 'check_approval_status', 'route_to_owner'],
    why: 'Codifies partner feedback into SKILL.md playbooks so junior drafts hit the mark the first time, reducing partner review time.',
  },
  'Unbilled delivery: hours worked but not invoiced': {
    label: 'Billing Readiness Officer',
    mcpTools: ['reconcile_hours_to_scope', 'assemble_invoice_evidence', 'flag_write_downs'],
    why: 'Consolidates time, approved changes, expenses, and deliverables into invoice-ready packets — turning worked hours into collected cash.',
  },
}

// ── Company Brain connector labels ──
const CONNECTOR_LABELS: Record<string, string> = {
  google_drive: 'Google Drive / SharePoint',
  notion_confluence: 'Notion / Confluence',
  slack_teams: 'Slack / Microsoft Teams',
  crm_erp_project: 'CRM / ERP / Project Tools',
  tribal_knowledge: "Senior partners' heads & email threads",
}

const DIMENSIONS: Record<ReadinessDimensionKey, { label: string; half: 'internal' | 'external' }> = {
  documents: { label: 'Documents', half: 'internal' },
  data: { label: 'Data & Company Brain', half: 'internal' },
  decisions: { label: 'Decisions & Governance', half: 'internal' },
  delivery: { label: 'Delivery & Agent Use', half: 'internal' },
  client_interface: { label: 'Client-facing AI-Native UI', half: 'external' },
  client_access: { label: 'Agent-native Access', half: 'external' },
}

type RubricEntry = {
  id: string
  label: string
  dimension: ReadinessDimensionKey
  weight: number
  gap: Record<string, number>
}

// Gap weights: 0 = strong, 1 = weak. Every question is scored on the same edges.
// Questions mapped to dimensions based on professional services research:
// - Partner review queue → delivery (partner time is the constraint)
// - Workpaper quality → documents (upstream quality drives review speed)
// - Realization rate → data (pricing/billing data integrity)
// - Client intake → client_interface (how work enters the firm)
// - Approval gates → decisions (governance layer)
const RUBRIC: RubricEntry[] = [
  {
    id: 'company_brain',
    label: 'Where the firm’s know-how lives',
    dimension: 'data',
    weight: 2,
    gap: { 'In partners’ heads': 1, 'Scattered docs and drives': 0.8, 'Shared drive or Notion, partly structured': 0.5, 'Structured Company Brain or SOPs': 0.2 },
  },
  {
    id: 'data_access',
    label: 'Can agents read documents, tools and approvals',
    dimension: 'data',
    weight: 1,
    gap: { 'Yes, easily': 0.2, 'With a security review': 0.5, Hard: 0.8, No: 1 },
  },
  {
    id: 'document_workflow',
    label: 'How client documents are processed',
    dimension: 'documents',
    weight: 2,
    gap: {
      'Agents extract, verify and file documents with citations': 0.2,
      'Partly automated, humans check every document': 0.45,
      'Mostly manual: download, read, re-key': 0.8,
      'No structured document process': 1,
    },
  },
  {
    id: 'document_volume',
    label: 'Client documents processed per month',
    dimension: 'documents',
    weight: 1,
    gap: { 'Under 50': 0.2, '50–200': 0.5, '200–1000': 0.8, '1000+': 1 },
  },
  {
    id: 'approval_process',
    label: 'How AI outputs are approved before they reach a client',
    dimension: 'decisions',
    weight: 2,
    gap: { 'Clear approval gates': 0.2, 'Ad hoc approval': 0.6, 'Nobody approves': 1 },
  },
  {
    id: 'delivery_model',
    label: 'How is delivery run today',
    dimension: 'delivery',
    weight: 2,
    gap: { 'Mostly human, tools assist': 1, 'Humans plus some automation': 0.7, 'Agents in production for a few tasks': 0.4, 'Agent-led with human approval': 0.15 },
  },
  {
    id: 'ai_use_level',
    label: 'How the team uses AI today',
    dimension: 'delivery',
    weight: 1,
    gap: { 'Mostly chat tools': 1, 'Coding agents (Claude Code, Codex, Cursor)': 0.7, 'Agents in production for some tasks': 0.4, 'Agent workforce with approvals': 0.15 },
  },
  {
    id: 'partner_routing_load',
    label: 'What share of senior partner time goes to review and rework?',
    dimension: 'delivery',
    weight: 3,
    gap: { 'Under 10% of partner time': 0.15, '10–25% of partner time': 0.4, '25–50% of partner time': 0.7, 'Over 50% of partner time': 1 },
  },
  {
    id: 'realization_rate',
    label: 'What % of standard billing rate is actually collected?',
    dimension: 'data',
    weight: 2,
    gap: { '90%+ (strong realization)': 0.1, '80–90% (some leakage)': 0.4, '70–80% (significant leakage)': 0.7, 'Below 70% (heavy discounting/write-offs)': 1 },
  },
  {
    id: 'workpaper_quality',
    label: 'What % of prepared client work comes back for revision?',
    dimension: 'documents',
    weight: 2,
    gap: { 'Under 10% (clean work)': 0.15, '10–25% (minor edits)': 0.45, '25–50% (significant rework)': 0.75, 'Over 50% (frequent rework)': 1 },
  },
  {
    id: 'client_intake_quality',
    label: 'How client requests and documents arrive',
    dimension: 'client_interface',
    weight: 1,
    gap: { 'Structured intake portal (organized, complete)': 0.2, 'Email + shared drive (scattered but trackable)': 0.5, 'Email inbox and chasing (disorganized, missing inputs)': 0.8, 'Calls + Slack + email (no system at all)': 1 },
  },
  {
    id: 'client_agent_interface',
    label: 'How clients interact with the firm',
    dimension: 'client_interface',
    weight: 2,
    gap: { 'Agent to agent: our agents serve our clients’ agents': 0.1, 'Our agent product, used directly by clients': 0.3, 'Agents produce the work, people deliver it': 0.6, 'People do everything, no agent in the loop': 1 },
  },
  {
    id: 'agent_product',
    label: 'Whether an agent product exists',
    dimension: 'client_interface',
    weight: 1,
    gap: { 'Yes: agents are our product': 0.1, 'Partly: agents run internally, clients see the output': 0.5, 'No: we use AI tools but sell human work': 0.8, 'No agents in production': 1 },
  },
  {
    id: 'client_agent_access',
    label: 'Whether clients’ agents can use the firm directly',
    dimension: 'client_access',
    weight: 2,
    gap: {
      'Yes: API or MCP our clients’ agents can call': 0.1,
      'Yes: agent-ready website with real actions': 0.3,
      'Readable only: docs and pages, no actions': 0.6,
      'No: human-only interface': 0.9,
      'Not sure': 1,
    },
  },
]

const LADDER: Record<string, { level: number; label: string; next: string }> = {
  'Agent to agent: our agents serve our clients’ agents': {
    level: 3,
    label: 'Agent to agent',
    next: 'Protect the lead: scoped permissions, rate limits, idempotency and an audit trail on every automated call.',
  },
  'Our agent product, used directly by clients': {
    level: 2,
    label: 'Agent product',
    next: 'Expose the product as MCP/WebMCP actions so your clients’ agents can call it directly.',
  },
  'Agents produce the work, people deliver it': {
    level: 1,
    label: 'Agent-produced work',
    next: 'Package the agent as a product your clients use directly, with an approval gate on every external action.',
  },
  'People do everything, no agent in the loop': {
    level: 0,
    label: 'Human-only',
    next: 'Put an agent in the loop to produce the work, with a person approving every external action.',
  },
}

const FIRST_APPS: Record<string, { type: ReadinessEstimate['firstApp']['type']; name: string; why: string; mcpTools: string[] }> = {
  'Build the internal agent workspace': {
    type: 'Internal App',
    name: 'Internal Agent Workspace',
    why: 'Your team needs one place where agents read the Company Brain, produce work and route approvals.',
    mcpTools: ['get_company_overview', 'get_services', 'get_pricing', 'get_faq_answer', 'get_contact_options', 'check_audit_availability'],
  },
  'Launch the client-facing agent interface': {
    type: 'External App',
    name: 'Client-facing Agent Interface',
    why: 'Your clients need a direct interface in Slack, Telegram, email or the website, connected to your operators.',
    mcpTools: ['get_company_overview', 'get_contact_options', 'check_audit_availability'],
  },
  'Ship an agent-native app (MCP/WebMCP)': {
    type: 'Agent App',
    name: 'Agent-Native App (MCP / WebMCP)',
    why: 'A client’s own agent should be able to call your capability directly, with scoped permissions and an audit trail.',
    mcpTools: ['get_company_overview', 'get_services', 'get_pricing', 'get_faq_answer'],
  },
  'Get the decision foundation right first': {
    type: 'Foundation',
    name: 'Decision Foundation',
    why: 'The Company Brain, approval gates and data access come first; every app gets cheaper after them.',
    mcpTools: ['get_company_overview', 'get_infrastructure_definitions', 'check_audit_availability'],
  },
}

const severityFor = (gap: number): ReadinessSeverity => (gap >= 75 ? 'Critical' : gap >= 55 ? 'High' : gap >= 35 ? 'Moderate' : 'Low')
const ratingFor = (score: number): ReadinessRating => (score >= 75 ? 'Strong' : score >= 50 ? 'Developing' : 'Weak')

// ── Throughput scoring helpers ──
function internalOpsScore(answers: Record<string, string | string[]>): number {
  // Based on Q4 (partner_routing_load), Q5 (firm_truth_location), Q8 (ai_agent_readiness), Q7 (workpaper_quality)
  const partnerRouting = answers['partner_routing_load'] as string
  const firmTruth = answers['firm_truth_location'] as string[]
  const aiReadiness = answers['ai_agent_readiness'] as string
  const workpaper = answers['workpaper_quality'] as string

  // Partner routing: under 5 hrs = strong (25+ hrs = weak)
  const routingScore = partnerRouting.startsWith('Under 5')
    ? 90
    : partnerRouting.startsWith('5–15')
      ? 65
      : partnerRouting.startsWith('15–25')
        ? 40
        : 20

  // Firm truth: structured connectors = strong, tribal heads = weak
  const truthScore = Array.isArray(firmTruth) && firmTruth.includes("Mostly in senior partners’ heads & email threads")
    ? 30
    : Array.isArray(firmTruth) && firmTruth.length >= 3
      ? 75
      : 50

  // AI readiness: no workflows = weak, agent workforce = strong
  const aiScore = aiReadiness === 'No formal AI workflows deployed yet'
    ? 35
    : aiReadiness === 'We built basic zaps/scripts, but they break on messy documents'
      ? 55
      : 80

  // Workpaper quality: frequent rework = weak, clean work = strong
  const wpScore = workpaper === 'Under 10% (clean work)'
    ? 90
    : workpaper === '10–25% (minor edits)'
      ? 70
      : workpaper === '25–50% (significant rework)'
        ? 45
        : 25

  return Math.round((routingScore + truthScore + aiScore + wpScore) / 4)
}

function externalLegibilityScore(answers: Record<string, string | string[]>): number {
  // Based on Q2 (billing_model) and Q9 (external_client_interaction)
  const billing = answers['billing_model'] as string
  const friction = answers['external_client_interaction'] as string

  // Billing model: fixed-fee and retainer are more legible than hourly
  const billingScore =
    billing === 'Fixed-Fee SOWs' || billing === 'Monthly Retainers'
      ? 75
      : billing === 'RFP / Tender-Driven'
        ? 60
        : 40

  // External friction: agent-ready = strong, unstructured = weak
  const frictionScore =
    friction === 'Agent-ready: llms.txt, agents.txt, MCP/WebMCP actions available'
      ? 90
      : friction === 'Structured intake portal, but manual triage still bottlenecks delivery'
        ? 65
        : friction === 'Unstructured: emails, calls, messy PDFs, no system'
          ? 30
          : 50

  return Math.round((billingScore + frictionScore) / 2)
}

function prescribedFirstDeployment(answers: Record<string, string | string[]>): {
  step1: string
  step2: string
  step3: string
} {
  const bottleneck = answers['throughput_bottleneck'] as string
  const firmTruth = answers['firm_truth_location'] as string[]
  const approvalChannel = answers['approval_channel'] as string

  const job = BOTTLENECK_TO_AGENT_JOB[bottleneck] ?? BOTTLENECK_TO_AGENT_JOB[
    'Partner review queue: everything waits for senior sign-off'
  ]

  const connectors = Array.isArray(firmTruth)
    ? firmTruth.map((f) => CONNECTOR_LABELS[f] ?? f).join(', ')
    : 'Client systems'

  return {
    step1: `Install Permissioned Company Brain connecting: ${connectors}. Zero migration — we structure what you already have.`,
    step2: `Deploy ${job.label} via MCP Server — tools: ${job.mcpTools.join(', ')}. ${job.why}`,
    step3: `Wire ${approvalChannel} approval gate — interactive Approve · Edit · Reject cards with clickable citations on every external action.`,
  }
}

export function readinessFor(audit: RevenueAudit, answers: Record<string, string | string[]>): ReadinessEstimate {
  const scoredFields: ReadinessFieldScore[] = []
  const dimPoints: Record<ReadinessDimensionKey, { points: number; max: number }> = {
    documents: { points: 0, max: 0 },
    data: { points: 0, max: 0 },
    decisions: { points: 0, max: 0 },
    delivery: { points: 0, max: 0 },
    client_interface: { points: 0, max: 0 },
    client_access: { points: 0, max: 0 },
  }
  const internal: { points: number; max: number } = { points: 0, max: 0 }
  const external: { points: number; max: number } = { points: 0, max: 0 }

  for (const entry of RUBRIC) {
    const raw = answers[entry.id]
    const answer = Array.isArray(raw) ? raw.join(', ') : String(raw ?? '')
    const normalized = entry.gap[answer] ?? 0.5
    const points = normalized * entry.weight
    const dim = DIMENSIONS[entry.dimension]
    dimPoints[entry.dimension].points += points
    dimPoints[entry.dimension].max += entry.weight
    if (dim.half === 'internal') { internal.points += points; internal.max += entry.weight }
    else { external.points += points; external.max += entry.weight }
    scoredFields.push({ id: entry.id, label: entry.label, answer: answer || 'Not answered', dimension: entry.dimension, normalized, weight: entry.weight, points: Number(points.toFixed(2)) })
  }

  const gapFor = (bucket: { points: number; max: number }) => (bucket.max > 0 ? Math.round((bucket.points / bucket.max) * 100) : 0)
  const dimensions = Object.fromEntries(
    (Object.keys(DIMENSIONS) as ReadinessDimensionKey[]).map((key) => {
      const gap = gapFor(dimPoints[key])
      const score = 100 - gap
      return [key, { key, label: DIMENSIONS[key].label, gap, score, rating: ratingFor(score) }]
    }),
  ) as Record<ReadinessDimensionKey, ReadinessDimension>

  const overallGap = gapFor({ points: internal.points + external.points, max: internal.max + external.max })
  const internalGap = gapFor(internal)
  const externalGap = gapFor(external)
  const internalScore = 100 - internalGap
  const externalScore = 100 - externalGap
  const overallScore = 100 - overallGap
  const weakerHalf = internalGap === externalGap ? 'both' : internalGap > externalGap ? 'internal' : 'external'

  const priority = typeof answers.first_priority === 'string' ? answers.first_priority : ''
  const fallback = weakerHalf === 'external'
    ? { type: 'External App', name: 'Client-facing Agent Interface', why: 'Your clients need a direct interface in Slack, Telegram, email or the website, connected to your operators.', mcpTools: ['get_company_overview', 'get_contact_options', 'check_audit_availability'] }
    : weakerHalf === 'internal'
      ? { type: 'Internal App', name: 'Internal Agent Workspace', why: 'Your team needs one place where agents read the Company Brain, produce work and route approvals.', mcpTools: ['get_company_overview', 'get_services', 'get_pricing', 'get_faq_answer'] }
      : { type: 'Foundation', name: 'Decision Foundation', why: 'The Company Brain, approval gates and data access come first; every app gets cheaper after them.', mcpTools: ['get_company_overview', 'get_infrastructure_definitions', 'check_audit_availability'] }

  const interfaceAnswer = typeof answers.client_agent_interface === 'string' ? answers.client_agent_interface : ''
  const agentLadder = LADDER[interfaceAnswer] ?? {
    level: -1,
    label: 'Not answered',
    next: 'Answer the client interface question to place the firm on the agent ladder.',
  }

  // Throughput-specific computations
  const routingAnswer = typeof answers.partner_routing_load === 'string' ? answers.partner_routing_load : ''
  const capacityInfo = PARTNER_CAPACITY_MAP[routingAnswer] ?? { label: 'Not answered', dollars: 0 }
  const internalOps = internalOpsScore(answers)
  const externalLegibility = externalLegibilityScore(answers)
  const deployment = prescribedFirstDeployment(answers)

  return {
    overallScore,
    overallGap,
    internalScore,
    internalGap,
    externalScore,
    externalGap,
    severity: severityFor(overallGap),
    weakerHalf,
    dimensions,
    answers,
    firstApp: { type: fallback.type, name: fallback.name, why: fallback.why, mcpTools: fallback.mcpTools },
    agentLadder,
    bottleneck: typeof answers.throughput_bottleneck === 'string' ? answers.throughput_bottleneck : '',
    topOutcome: typeof answers.top_outcome === 'string' ? answers.top_outcome : '',
    currentStack: Array.isArray(answers.current_stack) ? answers.current_stack.map(String) : [],
    scoredFields,
    formula: 'gap = round(100 × weighted gap points / max points); score = 100 − gap; internal and external halves are weighted separately; overall is the weighted average of both',
    trappedPartnerCapacity: capacityInfo.label,
    trappedPartnerCapacityDollars: capacityInfo.dollars,
    internalOpsScore: internalOpsScore(answers),
    externalLegibilityScore: externalLegibilityScore(answers),
    prescribedFirstDeployment: deployment,
    approvalChannel: typeof answers.approval_channel === 'string' ? answers.approval_channel : 'Slack',
  }
}