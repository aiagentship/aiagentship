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
  // Service-as-Software prescriptions
  monetizationModel: string
  studioTrack: string
  pricingOptions: PricingOption[]
}

export type PricingOption = { name: string; rails: string; when: string; recommended: boolean }

// ── Recurring revenue capacity by unbilled-question frequency ──
const RECURRING_CAPACITY_MAP: Record<string, { label: string; dollars: number }> = {
  Rarely: { label: 'Rarely', dollars: 60000 },
  Weekly: { label: 'Weekly', dollars: 150000 },
  Daily: { label: 'Daily', dollars: 300000 },
  Constantly: { label: 'Constantly', dollars: 450000 },
}

// ── Repeatable deliverable → Service App candidate ──
const SERVICE_APP_MAP: Record<string, { label: string; mcpTools: string[]; why: string; ruleBased: number }> = {
  'Contract review & redlining': {
    label: 'Contract Review Service App',
    mcpTools: ['review_contract_clause', 'redline_suggest', 'cite_precedent'],
    why: 'Clause-by-clause review against your playbook, with redlines and precedent citations your clients’ agents can call.',
    ruleBased: 0.8,
  },
  'Tax return prep & review': {
    label: 'Tax Review Service App',
    mcpTools: ['extract_return_fields', 'cross_check_figures', 'flag_positions'],
    why: 'Structured extraction, figure cross-checks and position flags on every return, before a partner signs.',
    ruleBased: 0.85,
  },
  'Due diligence data rooms': {
    label: 'Diligence Reader Service App',
    mcpTools: ['index_data_room', 'extract_key_terms', 'tie_out_figures'],
    why: 'Indexes a data room, extracts key terms and ties out figures with bounding-box citations on every document.',
    ruleBased: 0.7,
  },
  'Compliance evidence & filings': {
    label: 'Compliance Evidence Service App',
    mcpTools: ['map_obligation', 'check_evidence', 'prepare_filing'],
    why: 'Maps each obligation to its evidence, checks completeness and prepares the filing with citations.',
    ruleBased: 0.75,
  },
  'Financial statement tie-outs': {
    label: 'Tie-Out Verification Service App',
    mcpTools: ['parse_statements', 'reconcile_figures', 'cite_source_page'],
    why: 'Parses statements, reconciles every figure and cites the source page for each tie-out.',
    ruleBased: 0.9,
  },
  'Proposal & RFP responses': {
    label: 'RFP Response Service App',
    mcpTools: ['extract_requirements', 'draft_section', 'check_compliance_matrix'],
    why: 'Extracts requirements, drafts sections from your past wins and checks the compliance matrix before submission.',
    ruleBased: 0.65,
  },
  'Recurring advisory memos': {
    label: 'Advisory Memo Service App',
    mcpTools: ['draft_memo', 'cite_sources', 'route_for_approval'],
    why: 'Drafts memos from approved firm knowledge, cites sources and routes to the right partner for approval.',
    ruleBased: 0.45,
  },
}

const DIMENSIONS: Record<ReadinessDimensionKey, { label: string }> = {
  documents: { label: 'Documents & Evidence' },
  data: { label: 'Firm Knowledge & Pricing' },
  decisions: { label: 'Risk & Sign-off Gates' },
  delivery: { label: 'Repeatable Delivery' },
  client_interface: { label: 'Client AI Adoption' },
  client_access: { label: 'Agent-native Access' },
}

const INTERNAL_DIMS: ReadinessDimensionKey[] = ['documents', 'data', 'decisions', 'delivery']

type RubricEntry = {
  id: string
  label: string
  dimension: ReadinessDimensionKey
  weight: number
  gap: Record<string, number>
}

// Gap weights: 0 = strong, 1 = weak. Service-as-Software readiness:
// a repeatable, rule-based deliverable and clients already using AI are strong.
const RUBRIC: RubricEntry[] = [
  {
    id: 'who_buys',
    label: 'Who buys from you',
    dimension: 'client_interface',
    weight: 1,
    gap: { 'Enterprise teams already running AI tools': 0.3, SMBs: 0.5, 'Regulated organizations': 0.4, 'A mix of all': 0.5 },
  },
  {
    id: 'repeatable_deliverable',
    label: 'Repeatable advisory deliverable',
    dimension: 'delivery',
    weight: 3,
    gap: {
      'Contract review & redlining': 0.2,
      'Tax return prep & review': 0.15,
      'Due diligence data rooms': 0.3,
      'Compliance evidence & filings': 0.25,
      'Financial statement tie-outs': 0.1,
      'Proposal & RFP responses': 0.35,
      'Recurring advisory memos': 0.55,
    },
  },
  {
    id: 'unbilled_quick_questions',
    label: 'Unbilled quick questions',
    dimension: 'delivery',
    weight: 3,
    gap: { Rarely: 0.2, Weekly: 0.5, Daily: 0.8, Constantly: 1 },
  },
  {
    id: 'missing_docs_days',
    label: 'Days stalled on missing client inputs',
    dimension: 'documents',
    weight: 2,
    gap: { '0–2 days': 0.2, '3–7 days': 0.5, '8–14 days': 0.75, '15+ days (chronic stalling)': 1 },
  },
  {
    id: 'clients_use_ai',
    label: 'Clients already use AI for first-pass reviews',
    dimension: 'client_interface',
    weight: 2,
    gap: { 'Yes, most clients already use AI for first-pass reviews': 0.2, 'Some do': 0.4, Rarely: 0.7, 'Not sure': 0.9 },
  },
  {
    id: 'partner_signoff_required',
    label: 'Which outputs require partner sign-off',
    dimension: 'decisions',
    weight: 2,
    gap: { 'All client deliverables': 0.6, 'Financial statements & filings': 0.3, 'Legal opinions & contracts': 0.4, 'Only final invoices': 0.7 },
  },
  {
    id: 'approval_channel',
    label: 'Approval channel',
    dimension: 'decisions',
    weight: 1,
    gap: { Slack: 0.2, 'Microsoft Teams': 0.3, Telegram: 0.3, Email: 0.7 },
  },
]

const severityFor = (gap: number): ReadinessSeverity => (gap >= 75 ? 'Critical' : gap >= 55 ? 'High' : gap >= 35 ? 'Moderate' : 'Low')
const ratingFor = (score: number): ReadinessRating => (score >= 75 ? 'Strong' : score >= 50 ? 'Developing' : 'Weak')

function internalOpsScore(answers: Record<string, string | string[]>): number {
  const repeatable = String(answers['repeatable_deliverable'] ?? '')
  const unbilled = String(answers['unbilled_quick_questions'] ?? '')
  const stalled = String(answers['missing_docs_days'] ?? '')

  const repeatScore = (SERVICE_APP_MAP[repeatable]?.ruleBased ?? 0.5) * 100
  const unbilledScore = unbilled === 'Rarely' ? 90 : unbilled === 'Weekly' ? 65 : unbilled === 'Daily' ? 40 : 25
  const stallScore = stalled.startsWith('0–2') ? 90 : stalled.startsWith('3–7') ? 65 : stalled.startsWith('8–14') ? 45 : 25
  return Math.round((repeatScore + unbilledScore + stallScore) / 3)
}

function externalLegibilityScore(answers: Record<string, string | string[]>): number {
  const clientsAi = String(answers['clients_use_ai'] ?? '')
  const buyers = String(answers['who_buys'] ?? '')
  const aiScore = clientsAi.startsWith('Yes') ? 90 : clientsAi === 'Some do' ? 70 : clientsAi === 'Rarely' ? 40 : 40
  const buyerScore = buyers === 'Enterprise teams already running AI tools' ? 80 : buyers === 'Regulated organizations' ? 70 : buyers === 'A mix of all' ? 60 : 50
  return Math.round((aiScore + buyerScore) / 2)
}

// Service Apps can be priced several ways. Whop is the storefront and access
// rail (subscription, license key, prepaid credit packs); Stripe is the billing
// engine for true postpaid metered calls.
function pricingFor(answers: Record<string, string | string[]>): { headline: string; options: PricingOption[] } {
  const clientsAi = String(answers['clients_use_ai'] ?? '')
  const unbilled = String(answers['unbilled_quick_questions'] ?? '')
  const signoff = String(answers['partner_signoff_required'] ?? '')
  const size = String(answers['firm_size'] ?? '')
  const enterprise = size.startsWith('200') || size.startsWith('51')
  const heavyMeter = unbilled === 'Daily' || unbilled === 'Constantly'

  const options: PricingOption[] = [
    {
      name: 'Workspace subscription',
      rails: 'Whop',
      when: 'Clients pay monthly for access; one MCP key per workspace. Fastest launch.',
      recommended: !heavyMeter && !clientsAi.startsWith('Yes'),
    },
    {
      name: 'Metered calls',
      rails: enterprise ? 'Stripe' : 'Whop credits + your meter',
      when: 'Per-question pricing, invoiced monthly. Needs a meter in the Service App.',
      recommended: heavyMeter && !clientsAi.startsWith('Yes'),
    },
    {
      name: 'Prepaid credit packs',
      rails: 'Whop',
      when: 'Sell packs of agent calls; the app draws down credits. No invoicing needed.',
      recommended: false,
    },
    {
      name: 'Hybrid: subscription + metered overage',
      rails: 'Whop + Stripe',
      when: 'Base workspace fee, metered overage, and a tier that includes partner sign-off.',
      recommended: clientsAi.startsWith('Yes') || signoff === 'All client deliverables',
    },
  ]
  if (!options.some((o) => o.recommended)) options[0].recommended = true
  const recommended = options.find((o) => o.recommended) as PricingOption
  const tier = signoff === 'All client deliverables' ? ', with a partner sign-off tier' : ''
  return { headline: `${recommended.name} (${recommended.rails})${tier}`, options }
}

function studioTrackFor(answers: Record<string, string | string[]>): string {
  const clientsAi = String(answers['clients_use_ai'] ?? '')
  const signoff = String(answers['partner_signoff_required'] ?? '')
  const repeatable = String(answers['repeatable_deliverable'] ?? '')
  if ((signoff === 'All client deliverables' && clientsAi.startsWith('Yes')) || repeatable === 'Recurring advisory memos') {
    return 'Track 2: Full AI-Native Firm (complete product architecture)'
  }
  return 'Track 1: 5-Day AI-Native Service Firm Sprint (launch on Whop, fast practice-area subscription)'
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
    dimPoints[entry.dimension].points += points
    dimPoints[entry.dimension].max += entry.weight
    if (INTERNAL_DIMS.includes(entry.dimension)) { internal.points += points; internal.max += entry.weight }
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

  const repeatable = String(answers['repeatable_deliverable'] ?? '')
  const candidate = SERVICE_APP_MAP[repeatable] ?? SERVICE_APP_MAP['Contract review & redlining']
  const unbilled = String(answers['unbilled_quick_questions'] ?? '')
  const capacity = RECURRING_CAPACITY_MAP[unbilled] ?? { label: 'Not answered', dollars: 0 }
  const channel = String(answers['approval_channel'] ?? 'Slack') || 'Slack'
  const clientsAi = String(answers['clients_use_ai'] ?? '')
  const signoff = String(answers['partner_signoff_required'] ?? '')
  const pricing = pricingFor(answers)

  const agentLadder = clientsAi.startsWith('Yes')
    ? { level: 2, label: 'Agent product ready', next: 'Your clients already use AI: expose your first Service App as MCP actions so their agents can subscribe.' }
    : clientsAi === 'Some do'
      ? { level: 1, label: 'Agent-produced work', next: 'Package one deliverable as a callable Service App, with a partner sign-off gate.' }
      : { level: 0, label: 'Human-only', next: 'Start with a single Service App on one repeatable deliverable, read-only first.' }

  return {
    overallScore,
    overallGap,
    internalScore,
    externalScore,
    externalGap,
    internalGap,
    severity: severityFor(overallGap),
    weakerHalf,
    dimensions,
    answers,
    firstApp: { type: 'Service App', name: candidate.label, why: candidate.why, mcpTools: candidate.mcpTools },
    agentLadder,
    bottleneck: repeatable,
    currentStack: [],
    scoredFields,
    formula: 'gap = round(100 × weighted gap points / max points); score = 100 − gap; internal and external halves weighted separately',
    trappedPartnerCapacity: capacity.label,
    trappedPartnerCapacityDollars: capacity.dollars,
    internalOpsScore: internalOpsScore(answers),
    externalLegibilityScore: externalLegibilityScore(answers),
    prescribedFirstDeployment: {
      step1: 'Install Permissioned Company Brain over your document, email and communication systems. Zero migration: we structure what you already have.',
      step2: `Deploy ${candidate.label} via MCP Server. Tools: ${candidate.mcpTools.join(', ')}.`,
      step3: `Wire ${channel} approval gate: Approve · Edit · Reject on every release${signoff ? ` (${signoff.toLowerCase()})` : ''}, with clickable citations.`,
    },
    approvalChannel: channel,
    monetizationModel: pricing.headline,
    studioTrack: studioTrackFor(answers),
    pricingOptions: pricing.options,
  }
}