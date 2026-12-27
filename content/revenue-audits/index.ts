export type AuditField = {
  id: string
  label: string
  type: 'single' | 'multi'
  options: string[]
  scored?: boolean
  reverse?: boolean
  // For multi-select: which options map to Company Brain connectors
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

// Throughput & Bottleneck Diagnostic — built for a Forward-Deployed
// AI-Native Systems Design Firm. Every question maps directly to quantifying
// trapped partner capacity and prescribing a specific Company Brain +
// Agent Job MCP deployment.
export const REVENUE_AUDITS: RevenueAudit[] = [
  {
    slug: 'ai-native-ops',
    type: 'ai_native_readiness',
    name: 'Throughput & Bottleneck Diagnostic',
    short: 'Find where your firm’s throughput is capped and prescribe the first Company Brain + Agent Job MCP deployment.',
    headline: 'Where is your firm’s throughput capped?',
    subheadline:
      'Nine questions across four steps quantify trapped partner capacity, identify your primary delivery bottleneck, and prescribe the first governed Agent Job to deploy via MCP.',
    cta: 'Generate My Agent Job Blueprint',
    who:
      'Professional service firms, consultancies, agencies, accounting, legal and engineering practices moving from AI tools to an AI-native operating model.',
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
      'Nine questions quantify trapped partner capacity and prescribe the first Company Brain + Agent Job MCP deployment.',
    paidNextStep: 'Delivery OS',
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
          'IT Services & Managed Service Providers (MSPs)',
          'Regulatory Compliance & Advisory Firms',
          'BPOs & Back Office Operations Firms',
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
    step2: [
      {
        id: 'throughput_bottleneck',
        label: 'Primary delivery bottleneck',
        type: 'single',
        options: [
          'Missing client documents, approvals, or credentials stall project kickoffs',
          'Scope creep in Slack/email and partners rewriting junior drafts',
          'Reading 100+ page RFPs, tenders, contracts, or data rooms takes too long',
          'Reconciling hours, scope changes, and deliverables delays invoicing',
        ],
        connectorMap: {
          'Missing client documents, approvals, or credentials stall project kickoffs': 'Client Input Recovery Agent MCP',
          'Scope creep in Slack/email and partners rewriting junior drafts': 'Scope-Guard & Delivery Agent MCP',
          'Reading 100+ page RFPs, tenders, contracts, or data rooms takes too long': 'Tender & Bid / Document Reader MCP',
          'Reconciling hours, scope changes, and deliverables delays invoicing': 'Billing Readiness Agent MCP',
        },
      },
      {
        id: 'partner_routing_load',
        label: 'Roughly how many hours per week do senior partners spend acting as “routers” (chasing inputs, policing scope, or reviewing routine drafts)?',
        type: 'single',
        options: [
          'Under 5 hrs/week (Est. $35k/yr trapped capacity)',
          '5–15 hrs/week (Est. $110k/yr trapped capacity)',
          '15–25 hrs/week (Est. $220k/yr trapped capacity)',
          '25+ hrs/week (Est. $325k+/yr trapped capacity)',
        ],
      },
      {
        id: 'firm_truth_location',
        label: 'Where does firm truth live today?',
        type: 'multi',
        options: [
          'Google Drive / SharePoint',
          'Notion / Confluence',
          'Slack / Microsoft Teams',
          'CRM / ERP / Project Tools',
          'Mostly in senior partners’ heads & email threads',
        ],
        connectorMap: {
          'Google Drive / SharePoint': 'google_drive',
          'Notion / Confluence': 'notion_confluence',
          'Slack / Microsoft Teams': 'slack_teams',
          'CRM / ERP / Project Tools': 'crm_erp_project',
          'Mostly in senior partners’ heads & email threads': 'tribal_knowledge',
        },
      },
    ],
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
    step4: [
      {
        id: 'external_client_friction',
        label: 'External client & bid friction',
        type: 'single',
        options: [
          'Prospects/clients send unstructured emails, calls, and messy PDFs',
          'We respond to formal RFPs/tenders with strict compliance matrices',
          'We use structured intake portals, but manual triage still bottlenecks delivery',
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