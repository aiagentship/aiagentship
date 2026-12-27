import type { RevenueAudit } from '@/content/revenue-audits'

export type ReadinessDimensionKey = 'documents' | 'data' | 'decisions' | 'delivery' | 'client_interface' | 'client_access'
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
  firstApp: { type: 'Internal App' | 'External App' | 'Agent App' | 'Foundation'; name: string; why: string }
  agentLadder: { level: number; label: string; next: string }
  bottleneck: string
  topOutcome: string
  currentStack: string[]
  scoredFields: ReadinessFieldScore[]
  formula: string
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
    label: 'How AI outputs are approved before reaching a client',
    dimension: 'decisions',
    weight: 2,
    gap: { 'Clear approval gates': 0.2, 'Ad hoc approval': 0.6, 'Nobody approves': 1 },
  },
  {
    id: 'delivery_model',
    label: 'How delivery is run today',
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
    id: 'partner_review_time',
    label: 'What share of senior partner time goes to review and rework?',
    dimension: 'delivery',
    weight: 3,
    gap: { 'Under 10% of partner time': 0.15, '10–25% of partner time': 0.4, '25–50% of partner time': 0.7, 'Over 50% of partner time': 1 },
  },
  {
    id: 'revenue_per_partner',
    label: 'What is your approximate revenue per partner per year?',
    dimension: 'data',
    weight: 1,
    gap: { 'Under $500K': 0.8, '$500K–$1M': 0.6, '$1M–$2M': 0.3, 'Over $2M': 0.1 },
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
    id: 'client_intake',
    label: 'How client requests and documents arrive',
    dimension: 'client_interface',
    weight: 1,
    gap: { 'Structured intake or portal': 0.2, 'Shared drive or project tool': 0.5, 'Email inbox and chasing': 0.8, 'Scattered across email, chat and drives': 1 },
  },
  {
    id: 'website_readiness',
    label: 'Whether AI agents can discover and act on the website',
    dimension: 'client_access',
    weight: 1,
    gap: { 'Yes: llms.txt, agents.txt and agent actions': 0.2, 'Partly: structured pages, no agent actions': 0.5, 'No: a standard marketing site': 0.8, 'Not sure': 1 },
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

const FIRST_APPS: Record<string, { type: ReadinessEstimate['firstApp']['type']; name: string; why: string }> = {
  'Build the internal agent workspace': {
    type: 'Internal App',
    name: 'Internal Agent Workspace',
    why: 'Your team needs one place where agents read the Company Brain, produce work and route approvals.',
  },
  'Launch the client-facing agent interface': {
    type: 'External App',
    name: 'Client-facing Agent Interface',
    why: 'Your clients need a direct interface in Slack, Telegram, email or the website, connected to your operators.',
  },
  'Ship an agent-native app (MCP/WebMCP)': {
    type: 'Agent App',
    name: 'Agent-Native App (MCP / WebMCP)',
    why: 'A client’s own agent should be able to call your capability directly, with scoped permissions and an audit trail.',
  },
  'Get the decision foundation right first': {
    type: 'Foundation',
    name: 'Decision Foundation',
    why: 'The Company Brain, approval gates and data access come first; every app gets cheaper after them.',
  },
}

const severityFor = (gap: number): ReadinessSeverity => (gap >= 75 ? 'Critical' : gap >= 55 ? 'High' : gap >= 35 ? 'Moderate' : 'Low')
const ratingFor = (score: number): ReadinessRating => (score >= 75 ? 'Strong' : score >= 50 ? 'Developing' : 'Weak')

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
    ? FIRST_APPS['Launch the client-facing agent interface']
    : weakerHalf === 'internal'
      ? FIRST_APPS['Build the internal agent workspace']
      : FIRST_APPS['Get the decision foundation right first']
  const firstApp = FIRST_APPS[priority] ?? fallback
  const interfaceAnswer = typeof answers.client_agent_interface === 'string' ? answers.client_agent_interface : ''
  const agentLadder = LADDER[interfaceAnswer] ?? {
    level: -1,
    label: 'Not answered',
    next: 'Answer the client interface question to place the firm on the agent ladder.',
  }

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
    firstApp,
    agentLadder,
    bottleneck: typeof answers.bottleneck === 'string' ? answers.bottleneck : '',
    topOutcome: typeof answers.top_outcome === 'string' ? answers.top_outcome : '',
    currentStack: Array.isArray(answers.current_stack) ? answers.current_stack.map(String) : [],
    scoredFields,
    formula: 'gap = round(100 × weighted gap points / max points); score = 100 − gap; internal and external halves are weighted separately; overall is the weighted average of both',
  }
}
