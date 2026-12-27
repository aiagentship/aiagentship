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
  'Under 5 hrs/wk': { label: 'Under 5 hrs/wk', dollars: 35000 },
  '5–12 hrs/wk': { label: '5–12 hrs/wk', dollars: 110000 },
  '12–20 hrs/wk': { label: '12–20 hrs/wk', dollars: 220000 },
  '20+ hrs/wk': { label: '20+ hrs/wk', dollars: 325000 },
}

// ── Throughput bottleneck → prescribed Agent Job MCP ──
const BOTTLENECK_TO_AGENT_JOB: Record<
  string,
  { label: string; mcpTools: string[]; why: string }
> = {
  'Partner bandwidth — Senior leaders cannot review drafts or scope new deals any faster.': {
    label: 'Scope-Guard & Delivery Agent',
    mcpTools: ['classify_scope_change', 'draft_change_order', 'flag_margin_risk'],
    why: 'Classifies incoming requests against the approved SOW or retainer, drafts change-order responses, logs approved changes, and flags margin risk — before partners spend hours reviewing.',
  },
  'Intake & onboarding — Projects stall waiting on client files, access, and missing answers.': {
    label: 'Client Input Recovery Agent',
    mcpTools: ['get_client_documents', 'check_approval_status', 'route_to_owner'],
    why: 'Captures every client request, identifies missing documents/approvals/credentials, chases the right person, and routes complete work to the right owner — so work starts immediately.',
  },
  'Bid & proposal capacity — We have to pass on RFPs/tenders because assembling responses takes too long.': {
    label: 'Tender & Bid / Document Reader MCP',
    mcpTools: ['extract_tender_requirements', 'cross_reference_compliance_matrix', 'flag_deadline_risks'],
    why: 'Reads 100+ page RFPs, tenders, contracts, and data rooms with bounding-box citations, cross-references compliance matrices, and flags deadline risks.',
  },
  'Junior rework & QA — Associates spend days fixing formatting, citations, and math errors.': {
    label: 'Client Input Recovery Agent',
    mcpTools: ['get_client_documents', 'check_approval_status', 'route_to_owner'],
    why: 'Codifies partner feedback into SKILL.md playbooks so junior drafts hit the mark the first time, reducing partner review time.',
  },
}

// ── Company Brain connector labels ──
const CONNECTOR_LABELS: Record<string, string> = {
  google_drive: 'Google Drive / SharePoint',
  notion_confluence: 'Notion / Confluence',
  slack_teams: 'Slack / Microsoft Teams',
  crm_erp_project: 'CRM / ERP / Data Rooms',
  slack: 'Slack',
  msteams: 'Microsoft Teams',
  telegram: 'Telegram',
  email: 'Email',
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

// Gap weights: 0 = strong, 1 = weak. Every question maps to a rubric entry.
// Question → rubric field mapping:
//   firm_type → data (context, not scored)
//   team_size → data (context, not scored)
//   pricing_and_realization → data (realization rate)
//   throughput_bottleneck → delivery (primary bottleneck)
//   partner_routing_load → delivery (partner time)
//   workpaper_quality → documents (rework rate)
//   client_intake_quality → client_interface (intake quality)
//   biggest_blocker → decisions (approval gates)
//   approval_channel → client_interface (not scored, used for PDF)
//   ai_agent_readiness → delivery (AI usage)
//   external_client_interaction → client_interface (external readiness)
const RUBRIC: RubricEntry[] = [
  {
    id: 'realization_rate',
    label: 'Fee realization rate',
    dimension: 'data',
    weight: 2,
    gap: { '90%+ (strong realization)': 0.1, '80–90% (mild leakage)': 0.4, '70–80% (heavy write-downs)': 0.7, 'Under 70% / Not tracked': 1 },
  },
  {
    id: 'throughput_bottleneck',
    label: 'Primary delivery bottleneck',
    dimension: 'delivery',
    weight: 3,
    gap: {
      'Partner bandwidth — Senior leaders cannot review drafts or scope new deals any faster.': 1,
      'Intake & onboarding — Projects stall waiting on client files, access, and missing answers.': 0.8,
      'Bid & proposal capacity — We have to pass on RFPs/tenders because assembling responses takes too long.': 0.6,
      'Junior rework & QA — Associates spend days fixing formatting, citations, and math errors.': 0.5,
    },
  },
  {
    id: 'partner_routing_load',
    label: 'Senior partner routing load (hrs/week)',
    dimension: 'delivery',
    weight: 3,
    gap: { 'Under 5 hrs/wk': 0.15, '5–12 hrs/wk': 0.4, '12–20 hrs/wk': 0.7, '20+ hrs/wk': 1 },
  },
  {
    id: 'workpaper_quality',
    label: 'Workpaper quality (% coming back for revision)',
    dimension: 'documents',
    weight: 2,
    gap: { 'Under 10% (clean work)': 0.15, '10–25% (minor edits)': 0.45, '25–50% (significant rework)': 0.75, 'Over 50% (frequent rework)': 1 },
  },
  {
    id: 'client_intake_quality',
    label: 'Client intake quality',
    dimension: 'client_interface',
    weight: 2,
    gap: { 'Structured intake portal (organized, complete)': 0.2, 'Email + shared drive (scattered but trackable)': 0.5, 'Email inbox + chasing (disorganized, missing inputs)': 0.8, 'Calls + Slack + email (no system at all)': 1 },
  },
  {
    id: 'biggest_blocker',
    label: 'Biggest blocker to AI execution',
    dimension: 'decisions',
    weight: 2,
    gap: { 'Fear of hallucinations or unverified math on client deliverables': 0.7, 'Client confidentiality, compliance, or data residency rules': 0.5, 'No control over what AI sends externally to clients': 0.8, 'Agents forget our rules and repeat the same mistakes': 0.9 },
  },
  {
    id: 'approval_process',
    label: 'Approval gate configuration',
    dimension: 'decisions',
    weight: 2,
    gap: { 'Clear approval gates in Slack/Teams/Telegram/Email': 0.2, 'Ad hoc approvals': 0.6, 'No approval gates': 1 },
  },
  {
    id: 'ai_use_level',
    label: 'AI & agent readiness',
    dimension: 'delivery',
    weight: 1,
    gap: { 'Team uses Claude, ChatGPT, or Copilot manually (lots of copy-pasting)': 1, 'We built basic zaps/scripts, but they break on messy documents': 0.7, 'No formal AI workflows deployed yet': 1 },
  },
  {
    id: 'client_agent_interface',
    label: 'Client interaction model',
    dimension: 'client_interface',
    weight: 2,
    gap: { 'Unstructured: emails, calls, messy PDFs, no system': 1, 'Structured intake portal, but manual triage still bottlenecks delivery': 0.6, 'Agent-ready: llms.txt, agents.txt, MCP/WebMCP actions available': 0.1 },
  },
  {
    id: 'agent_product',
    label: 'Agent product existence',
    dimension: 'client_interface',
    weight: 1,
    gap: { 'Agent to agent: our agents serve our clients’ agents': 0.1, 'Our agent product, used directly by clients': 0.3, 'Agents produce the work, people deliver it': 0.6, 'People do everything, no agent in the loop': 1 },
  },
  {
    id: 'client_agent_access',
    label: 'Client agent access',
    dimension: 'client_access',
    weight: 2,
    gap: { 'Yes: API or MCP our clients’ agents can call': 0.1, 'Yes: agent-ready website with real actions': 0.3, 'Readable only: docs and pages, no actions': 0.6, 'No: human-only interface': 0.9, 'Not sure': 1 },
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

function internalOpsScore(answers: Record<string, string | string[]>): number {
  const partnerRouting = answers['partner_routing_load'] as string
  const firmTruth = answers['firm_truth_location'] as string[]
  const aiReadiness = answers['ai_agent_readiness'] as string
  const workpaper = answers['workpaper_quality'] as string

  const routingScore = partnerRouting.startsWith('Under 5')
    ? 90
    : partnerRouting.startsWith('5–12')
      ? 65
      : partnerRouting.startsWith('12–20')
        ? 40
        : 20

  const truthScore = Array.isArray(firmTruth) && firmTruth.includes("Mostly in senior partners’ heads & email threads")
    ? 30
    : Array.isArray(firmTruth) && firmTruth.length >= 3
      ? 75
      : 50

  const aiScore = aiReadiness === 'No formal AI workflows deployed yet'
    ? 35
    : aiReadiness === 'We built basic zaps/scripts, but they break on messy documents'
      ? 55
      : 80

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
  const billing = answers['pricing_and_realization'] as string
  const friction = answers['external_client_interaction'] as string

  const billingScore =
    billing === 'Fixed-Fee SOWs — 90%+ realization (tight)' || billing === 'Monthly Retainers — 90%+ realization (tight)'
      ? 75
      : billing?.includes('80–90%')
        ? 60
        : billing?.includes('70–80%')
          ? 40
          : 30

  const frictionScore =
    friction === 'Agent-ready: llms.txt, agents.txt, MCP/WebMCP actions available'
      ? 90
      : friction === 'Structured intake portal, but manual triage still bottlenecks delivery'
        ? 65
        : 30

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
    'Partner bandwidth — Senior leaders cannot review drafts or scope new deals any faster.'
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
    internalOpsScore: internalOps,
    externalLegibilityScore: externalLegibility,
    prescribedFirstDeployment: deployment,
    approvalChannel: typeof answers.approval_channel === 'string' ? answers.approval_channel : 'Slack',
  }
}