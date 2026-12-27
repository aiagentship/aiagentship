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
  currentStack: string[]
  scoredFields: ReadinessFieldScore[]
  formula: string
  trappedPartnerCapacity: string
  trappedPartnerCapacityDollars: number
  internalOpsScore: number
  externalLegibilityScore: number
  prescribedFirstDeployment: { step1: string; step2: string; step3: string }
  approvalChannel: string
}

// ── Trapped partner capacity by weekly routing hours ──
const PARTNER_CAPACITY_MAP: Record<string, { label: string; dollars: number }> = {
  'Under 5 hrs/wk': { label: 'Under 5 hrs/wk', dollars: 35000 },
  '5–12 hrs/wk': { label: '5–12 hrs/wk', dollars: 110000 },
  '12–20 hrs/wk': { label: '12–20 hrs/wk', dollars: 220000 },
  '20+ hrs/wk': { label: '20+ hrs/wk', dollars: 325000 },
}

// ── Throughput bottleneck → prescribed Agent Job MCP ──
const BOTTLENECK_TO_AGENT_JOB: Record<string, { label: string; mcpTools: string[]; why: string }> = {
  'Partner bandwidth: senior leaders cannot review drafts or scope new deals any faster.': {
    label: 'Scope-Guard & Delivery Agent',
    mcpTools: ['classify_scope_change', 'draft_change_order', 'flag_margin_risk'],
    why: 'Classifies incoming requests against the approved SOW or retainer, drafts change-order responses, logs approved changes, and flags margin risk before partners spend hours reviewing.',
  },
  'Intake & onboarding: projects stall waiting on client files, access, and missing answers.': {
    label: 'Client Input Recovery Agent',
    mcpTools: ['get_client_documents', 'check_approval_status', 'route_to_owner'],
    why: 'Captures every client request, identifies missing documents, approvals and credentials, chases the right person, and routes complete work to the right owner so work starts immediately.',
  },
  'Bid & proposal capacity: we pass on RFPs/tenders because assembling responses takes too long.': {
    label: 'Tender & Bid Document Reader',
    mcpTools: ['extract_tender_requirements', 'cross_reference_compliance_matrix', 'flag_deadline_risks'],
    why: 'Reads 100+ page RFPs, tenders, contracts and data rooms with bounding-box citations, cross-references compliance matrices, and flags deadline risks.',
  },
  'Junior rework & QA: associates spend days fixing formatting, citations, and math errors.': {
    label: 'Scope-Guard & Delivery Agent',
    mcpTools: ['classify_scope_change', 'draft_change_order', 'flag_margin_risk'],
    why: 'Codifies partner feedback into SKILL.md playbooks so junior drafts hit the mark the first time, cutting partner review time.',
  },
}

const DIMENSIONS: Record<ReadinessDimensionKey, { label: string }> = {
  documents: { label: 'Documents' },
  data: { label: 'Data & Company Brain' },
  decisions: { label: 'Decisions & Governance' },
  delivery: { label: 'Delivery & Agent Use' },
  client_interface: { label: 'Client-facing AI-Native UI' },
  client_access: { label: 'Agent-native Access' },
}

type RubricEntry = {
  id: string
  label: string
  dimension: ReadinessDimensionKey
  weight: number
  gap: Record<string, number>
}

// Gap weights: 0 = strong, 1 = weak. Answers not in a map fall back to 0.5.
const RUBRIC: RubricEntry[] = [
  {
    id: 'billing_model',
    label: 'Billing model',
    dimension: 'data',
    weight: 1,
    gap: { 'Fixed-Fee SOWs': 0.4, 'Monthly Retainers': 0.4, 'Hourly / Time & Materials': 0.6, 'RFP / Tender-Driven': 0.5 },
  },
  {
    id: 'throughput_bottleneck',
    label: 'Primary delivery bottleneck',
    dimension: 'delivery',
    weight: 3,
    gap: {
      'Partner bandwidth: senior leaders cannot review drafts or scope new deals any faster.': 1,
      'Intake & onboarding: projects stall waiting on client files, access, and missing answers.': 0.8,
      'Bid & proposal capacity: we pass on RFPs/tenders because assembling responses takes too long.': 0.6,
      'Junior rework & QA: associates spend days fixing formatting, citations, and math errors.': 0.5,
    },
  },
  {
    id: 'partner_routing_load',
    label: 'Senior partner routing load',
    dimension: 'delivery',
    weight: 3,
    gap: { 'Under 5 hrs/wk': 0.15, '5–12 hrs/wk': 0.4, '12–20 hrs/wk': 0.7, '20+ hrs/wk': 1 },
  },
  {
    id: 'workpaper_quality',
    label: 'Workpaper correction capture',
    dimension: 'documents',
    weight: 2,
    gap: {
      'Fixed in the doc, forgotten next week (zero compounding memory)': 1,
      'Mentioned in Slack/email, rarely added to SOPs': 0.7,
      'Captured into versioned playbooks and QA checklists': 0.2,
    },
  },
  {
    id: 'biggest_blocker',
    label: 'Biggest AI execution blocker',
    dimension: 'decisions',
    weight: 2,
    gap: {
      'Fear of hallucinations or unverified math on client deliverables': 0.7,
      'Client confidentiality, compliance, or data residency rules': 0.5,
      'No control over what AI sends externally to clients': 0.8,
      'Agents forget our rules and repeat the same mistakes': 0.9,
    },
  },
  {
    id: 'ai_agent_readiness',
    label: 'AI & agent readiness',
    dimension: 'delivery',
    weight: 1,
    gap: {
      'Team uses Claude, ChatGPT, or Copilot manually (lots of copy-pasting)': 1,
      'We built basic zaps/scripts, but they break on messy documents': 0.7,
      'No formal AI workflows deployed yet': 1,
    },
  },
  {
    id: 'external_client_interaction',
    label: 'Client interaction model',
    dimension: 'client_interface',
    weight: 2,
    gap: {
      'Unstructured: emails, calls, messy PDFs, no system': 1,
      'Structured intake portal, but manual triage still bottlenecks delivery': 0.6,
      'Agent-ready: llms.txt, agents.txt, MCP/WebMCP actions available': 0.1,
    },
  },
]

const LADDER: Record<string, { level: number; label: string; next: string }> = {
  'Agent-ready: llms.txt, agents.txt, MCP/WebMCP actions available': {
    level: 3,
    label: 'Agent to agent',
    next: 'Protect the lead: scoped permissions, rate limits, idempotency and an audit trail on every automated call.',
  },
  'Structured intake portal, but manual triage still bottlenecks delivery': {
    level: 2,
    label: 'Agent product',
    next: 'Expose the intake as MCP/WebMCP actions so your clients’ agents can call it directly.',
  },
  'Unstructured: emails, calls, messy PDFs, no system': {
    level: 1,
    label: 'Agent-produced work',
    next: 'Package the agent as a product your clients use directly, with an approval gate on every external action.',
  },
}

const severityFor = (gap: number): ReadinessSeverity => (gap >= 75 ? 'Critical' : gap >= 55 ? 'High' : gap >= 35 ? 'Moderate' : 'Low')
const ratingFor = (score: number): ReadinessRating => (score >= 75 ? 'Strong' : score >= 50 ? 'Developing' : 'Weak')

function internalOpsScore(answers: Record<string, string | string[]>): number {
  const routing = String(answers['partner_routing_load'] ?? '')
  const workpaper = String(answers['workpaper_quality'] ?? '')
  const ai = String(answers['ai_agent_readiness'] ?? '')

  const routingScore = routing.startsWith('Under 5') ? 90 : routing.startsWith('5–12') ? 65 : routing.startsWith('12–20') ? 40 : 20
  const wpScore = workpaper.startsWith('Captured') ? 90 : workpaper.startsWith('Mentioned') ? 60 : 30
  const aiScore = ai.startsWith('No formal') ? 35 : ai.startsWith('We built') ? 55 : 80
  return Math.round((routingScore + wpScore + aiScore) / 3)
}

function externalLegibilityScore(answers: Record<string, string | string[]>): number {
  const billing = String(answers['billing_model'] ?? '')
  const friction = String(answers['external_client_interaction'] ?? '')
  const billingScore = billing === 'Fixed-Fee SOWs' || billing === 'Monthly Retainers' ? 75 : billing === 'RFP / Tender-Driven' ? 60 : 45
  const frictionScore = friction.startsWith('Agent-ready') ? 90 : friction.startsWith('Structured') ? 65 : 30
  return Math.round((billingScore + frictionScore) / 2)
}

function prescribedFirstDeployment(answers: Record<string, string | string[]>): { step1: string; step2: string; step3: string } {
  const bottleneck = String(answers['throughput_bottleneck'] ?? '')
  const approvalChannel = String(answers['approval_channel'] ?? 'Slack')
  const job = BOTTLENECK_TO_AGENT_JOB[bottleneck] ?? BOTTLENECK_TO_AGENT_JOB['Partner bandwidth: senior leaders cannot review drafts or scope new deals any faster.']
  return {
    step1: 'Install Permissioned Company Brain over your Drive, Notion, Slack and transcripts. Zero migration: we structure what you already have.',
    step2: `Deploy ${job.label} via MCP Server. Tools: ${job.mcpTools.join(', ')}. ${job.why}`,
    step3: `Wire ${approvalChannel} approval gate: interactive Approve · Edit · Reject cards with clickable citations on every external action.`,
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
  const internalDims: ReadinessDimensionKey[] = ['documents', 'data', 'decisions', 'delivery']

  for (const entry of RUBRIC) {
    const raw = answers[entry.id]
    const answer = Array.isArray(raw) ? raw.join(', ') : String(raw ?? '')
    const normalized = entry.gap[answer] ?? 0.5
    const points = normalized * entry.weight
    dimPoints[entry.dimension].points += points
    dimPoints[entry.dimension].max += entry.weight
    if (internalDims.includes(entry.dimension)) { internal.points += points; internal.max += entry.weight }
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

  const fallback = weakerHalf === 'external'
    ? { type: 'External App', name: 'Client-facing Agent Interface', why: 'Your clients need a direct interface in Slack, Telegram, email or the website, connected to your operators.', mcpTools: ['get_company_overview', 'get_contact_options', 'check_audit_availability'] }
    : { type: 'Internal App', name: 'Internal Agent Workspace', why: 'Your team needs one place where agents read the Company Brain, produce work and route approvals.', mcpTools: ['get_company_overview', 'get_services', 'get_pricing', 'get_faq_answer'] }

  const interactionAnswer = String(answers['external_client_interaction'] ?? '')
  const agentLadder = LADDER[interactionAnswer] ?? {
    level: -1,
    label: 'Not answered',
    next: 'Answer the client interaction question to place the firm on the agent ladder.',
  }

  const routingAnswer = String(answers['partner_routing_load'] ?? '')
  const capacityInfo = PARTNER_CAPACITY_MAP[routingAnswer] ?? { label: 'Not answered', dollars: 0 }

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
    firstApp: fallback,
    agentLadder,
    bottleneck: String(answers['throughput_bottleneck'] ?? ''),
    currentStack: [],
    scoredFields,
    formula: 'gap = round(100 × weighted gap points / max points); score = 100 − gap; internal and external halves weighted separately; overall is the weighted average of both',
    trappedPartnerCapacity: capacityInfo.label,
    trappedPartnerCapacityDollars: capacityInfo.dollars,
    internalOpsScore: internalOpsScore(answers),
    externalLegibilityScore: externalLegibilityScore(answers),
    prescribedFirstDeployment: prescribedFirstDeployment(answers),
    approvalChannel: String(answers['approval_channel'] ?? 'Slack') || 'Slack',
  }
}