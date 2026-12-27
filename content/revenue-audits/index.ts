export type AuditField = {
  id: string
  label: string
  type: 'single' | 'multi'
  options: string[]
  scored?: boolean
  reverse?: boolean
  connectorMap?: Record<string, string>
}

export type RevenueAudit = {
  slug: string
  type: 'ai_native_readiness' | 'delivery_risk' | 'agent_workforce'
  name: string
  short: string
  headline: string
  subheadline: string
  cta: string
  who: string
  diagnoses: string[]
  receive: string[]
  minutes: string
  accent: string
  avatar: string
  agentName: string
  agentRole: string
  firstWorkflow: string
  paidNextStep: string
  step1: AuditField[]      // Firm Profile & Commercial Model
  step2: AuditField[]      // Throughput Bottleneck & Capacity Leak
  step3: AuditField[]      // Governance, Stack & Approval Gates
  step4: AuditField[]      // External Legibility & Blueprint Unlock
  recoveryStack: string[]
}

// Throughput & Bottleneck Diagnostic for AI Agentship, a Forward-Deployed
// AI-Native Systems Design Firm. Questions map to trapped partner capacity
// and a prescribed Company Brain + Agent Job MCP deployment.
export const REVENUE_AUDITS: RevenueAudit[] = [
  {
    slug: 'ai-native-ops',
    type: 'ai_native_readiness',
    name: 'Throughput & Bottleneck Diagnostic',
    short: 'Find where your firm’s throughput is capped and prescribe the first Company Brain + Agent Job MCP deployment.',
    headline: 'Where is your firm’s throughput capped?',
    subheadline:
      'Ten questions across four steps quantify trapped partner capacity, identify your primary delivery bottleneck, and prescribe the first governed Agent Job to deploy via MCP.',
    cta: 'Generate My Agent Job Blueprint',
    who:
      'Professional service firms: consulting, accounting, tax & bookkeeping, legal & legal ops, marketing and creative agencies, regulatory and compliance advisory, recruitment and executive search, M&A and PE due diligence.',
    diagnoses: [
      'Throughput bottleneck: where partner capacity is trapped',
      'Internal Ops Score: documents, data, decisions, delivery',
      'External Legibility Score: how clients and their agents meet you',
      'Prescribed first deployment: Company Brain connectors + Agent Job MCP',
      'Estimated trapped partner capacity per year',
    ],
    receive: [
      'Dual readiness score: Internal Ops + External Legibility (0–100 each)',
      'Estimated trapped partner capacity (annual $ value)',
      'Prescribed first deployment with explicit MCP tools',
      'Company Brain connector list (zero migration)',
      'Approval gate channel and interactive Approve · Edit · Reject preview',
      '30-day plan to first live Agent Job',
    ],
    minutes: 'About 3 minutes',
    accent: '#0D4A36',
    avatar: '/agents/operations.png',
    agentName: 'Throughput Diagnostic Agent',
    agentRole: 'THROUGHPUT // CAPACITY + PRESCRIPTION',
    firstWorkflow:
      'Ten questions quantify trapped partner capacity and prescribe the first Company Brain + Agent Job MCP deployment.',
    paidNextStep: 'Delivery OS',
    // ── Step 1: Firm Profile & Commercial Model ──
    step1: [
      {
        id: 'firm_type',
        label: 'Firm type',
        type: 'single',
        options: [
          'Management & Boutique Consulting Firms',
          'Accounting, Tax & Bookkeeping Firms',
          'Law Firms & Legal Operations',
          'Marketing, Creative & Growth Agencies',
          'Regulatory Compliance & Advisory Firms',
          'Recruitment & Executive Search Firms',
          'M&A, PE & Due Diligence Advisory',
        ],
      },
      {
        id: 'firm_size',
        label: 'Team size',
        type: 'single',
        options: ['1–10 people', '11–50 people', '51–200 people', '200+ people'],
      },
      {
        id: 'billing_model',
        label: 'Primary billing model',
        type: 'single',
        options: ['Fixed-Fee SOWs', 'Monthly Retainers', 'Hourly / Time & Materials', 'RFP / Tender-Driven'],
      },
    ],
    // ── Step 2: Throughput Bottleneck & Capacity Leak ──
    step2: [
      {
        id: 'throughput_bottleneck',
        label: 'If you signed 3 new flagship clients tomorrow, what breaks first?',
        type: 'single',
        options: [
          'Partner bandwidth: senior leaders cannot review drafts or scope new deals any faster.',
          'Intake & onboarding: projects stall waiting on client files, access, and missing answers.',
          'Bid & proposal capacity: we pass on RFPs/tenders because assembling responses takes too long.',
          'Junior rework & QA: associates spend days fixing formatting, citations, and math errors.',
        ],
        connectorMap: {
          'Partner bandwidth: senior leaders cannot review drafts or scope new deals any faster.': 'Scope-Guard & Delivery Agent MCP',
          'Intake & onboarding: projects stall waiting on client files, access, and missing answers.': 'Client Input Recovery Agent MCP',
          'Bid & proposal capacity: we pass on RFPs/tenders because assembling responses takes too long.': 'Tender & Bid / Document Reader MCP',
          'Junior rework & QA: associates spend days fixing formatting, citations, and math errors.': 'Client Input Recovery Agent MCP',
        },
      },
      {
        id: 'partner_routing_load',
        label: 'How many hours per week do senior leaders spend as human routers (chasing status, verifying sources, approving routine work)?',
        type: 'single',
        options: ['Under 5 hrs/wk', '5–12 hrs/wk', '12–20 hrs/wk', '20+ hrs/wk'],
      },
      {
        id: 'workpaper_quality',
        label: 'When a senior partner spots a mistake in a draft, where does that correction go?',
        type: 'single',
        options: [
          'Fixed in the doc, forgotten next week (zero compounding memory)',
          'Mentioned in Slack/email, rarely added to SOPs',
          'Captured into versioned playbooks and QA checklists',
        ],
      },
    ],
    // ── Step 3: Governance, Stack & Approval Gates ──
    step3: [
      {
        id: 'biggest_blocker',
        label: 'Biggest blocker to AI execution',
        type: 'single',
        options: [
          'Fear of hallucinations or unverified math on client deliverables',
          'Client confidentiality, compliance, or data residency rules',
          'No control over what AI sends externally to clients',
          'Agents forget our rules and repeat the same mistakes',
        ],
      },
      {
        id: 'approval_channel',
        label: 'Primary approval channel',
        type: 'single',
        options: ['Slack', 'Microsoft Teams', 'Telegram', 'Email'],
      },
      {
        id: 'ai_agent_readiness',
        label: 'Current AI & agent readiness',
        type: 'single',
        options: [
          'Team uses Claude, ChatGPT, or Copilot manually (lots of copy-pasting)',
          'We built basic zaps/scripts, but they break on messy documents',
          'No formal AI workflows deployed yet',
        ],
      },
    ],
    // ── Step 4: External Legibility & Blueprint Unlock ──
    step4: [
      {
        id: 'external_client_interaction',
        label: 'How do clients and prospects interact with your firm?',
        type: 'single',
        options: [
          'Unstructured: emails, calls, messy PDFs, no system',
          'Structured intake portal, but manual triage still bottlenecks delivery',
          'Agent-ready: llms.txt, agents.txt, MCP/WebMCP actions available',
        ],
      },
    ],
    recoveryStack: [
      'Step 1: Install Permissioned Company Brain (zero migration)',
      'Step 2: Deploy prescribed Agent Job via MCP Server',
      'Step 3: Wire approval gate in your channel (Approve · Edit · Reject)',
    ],
  },
]

export function getRevenueAudit(slug: string) {
  return REVENUE_AUDITS.find((audit) => audit.slug === slug)
}