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
      'Ten questions across four steps quantify trapped partner capacity, identify your primary delivery bottleneck, and prescribe the first governed Agent Job to deploy via MCP.',
    cta: 'Generate My Agent Job Blueprint',
    who:
      'Professional service firms — consulting, accounting, tax & bookkeeping, legal & legal ops, marketing/creative agencies, regulatory/compliance advisory, recruitment/executive search, M&A/PE due diligence.',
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
    // ── Step 1: Commercial Economics & Capacity Ceiling (3 Questions) ──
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
        id: 'pricing_and_realization',
        label: 'How do you price work, and what is your current fee realization rate?',
        type: 'single',
        options: [
          'Fixed-Fee SOWs — 90%+ realization (tight)',
          'Fixed-Fee SOWs — 80–90% (mild leakage)',
          'Fixed-Fee SOWs — 70–80% (heavy write-downs)',
          'Fixed-Fee SOWs — Under 70% / Not tracked',
          'Monthly Retainers — 90%+ realization (tight)',
          'Monthly Retainers — 80–90% (mild leakage)',
          'Monthly Retainers — 70–80% (heavy write-downs)',
          'Monthly Retainers — Under 70% / Not tracked',
          'Time & Materials — 90%+ realization (tight)',
          'Time & Materials — 80–90% (mild leakage)',
          'Time & Materials — 70–80% (heavy write-downs)',
          'Time & Materials — Under 70% / Not tracked',
          'RFP / Tender-Driven — 90%+ realization (tight)',
          'RFP / Tender-Driven — 80–90% (mild leakage)',
          'RFP / Tender-Driven — 70–80% (heavy write-downs)',
          'RFP / Tender-Driven — Under 70% / Not tracked',
        ],
      },
    ],
    // ── Step 2: Document & Evidence Friction (3 Questions) ──
    step2: [
      {
        id: 'delivery_bottleneck',
        label: 'If you signed 3 new flagship clients tomorrow, what breaks first?',
        type: 'single',
        options: [
          'Partner bandwidth — Senior leaders cannot review drafts or scope new deals any faster.',
          'Intake & onboarding — Projects stall waiting on client files, access, and missing answers.',
          'Bid & proposal capacity — We have to pass on RFPs/tenders because assembling responses takes too long.',
          'Junior rework & QA — Associates spend days fixing formatting, citations, and math errors.',
        ],
        connectorMap: {
          'Partner bandwidth — Senior leaders cannot review drafts or scope new deals any faster.': 'Scope-Guard & Delivery Agent MCP',
          'Intake & onboarding — Projects stall waiting on client files, access, and missing answers.': 'Client Input Recovery Agent MCP',
          'Bid & proposal capacity — We have to pass on RFPs/tenders because assembling responses takes too long.': 'Tender & Bid / Document Reader MCP',
          'Junior rework & QA — Associates spend days fixing formatting, citations, and math errors.': 'Client Input Recovery Agent MCP',
        },
      },
      {
        id: 'missing_docs_days',
        label: 'How many days does a typical engagement sit idle waiting on missing client documents, credentials, or approvals?',
        type: 'single',
        options: ['0–2 days', '3–7 days', '8–14 days', '15+ days (chronic stalling)'],
      },
      {
        id: 'scope_creep_drift',
        label: 'When a client asks for "one quick addition" in Slack, email, or a call, how often does it get delivered without a signed change order?',
        type: 'single',
        options: ['Rarely (<5%)', 'Occasionally (10–20%)', 'Frequently (25–40%)', 'Almost always (40%+ unbilled drift)'],
      },
      {
        id: 'workpaper_quality',
        label: 'When a senior partner spots a mistake in a draft, where does that correction go?',
        type: 'single',
        options: ['Fixed in the doc, forgotten next week (Zero compounding memory)', 'Mentioned in Slack/email, rarely added to SOPs', 'Captured into versioned playbooks and QA checklists'],
      },
    ],
    // ── Step 3: Verification, Auditability & Risk (2 Questions) ──
    step3: [
      {
        id: 'deliverable_risk',
        label: 'What happens if a deliverable goes out with an unverified number, missed contract clause, or wrong citation?',
        type: 'single',
        options: ['Client annoyance / minor rework', 'Fee write-downs or delayed invoice sign-off', 'Regulatory penalties, audit failure, or malpractice liability'],
      },
      {
        id: 'partner_routing_load',
        label: 'How many hours per week do senior leaders spend acting as human routers (chasing status, verifying sources, or approving routine work)?',
        type: 'single',
        options: ['Under 5 hrs/wk', '5–12 hrs/wk', '12–20 hrs/wk', '20+ hrs/wk'],
      },
    ],
    // ── Step 4: Stack, Governance & Blueprint Delivery (2 Questions) ──
    step4: [
      {
        id: 'firm_truth_and_approval_channel',
        label: 'Where do your source documents live, and where should agents pause for human sign-off?',
        type: 'multi',
        options: [
          'Google Drive / SharePoint',
          'Notion / Confluence',
          'Slack / Microsoft Teams',
          'CRM / ERP / Data Rooms',
          'Approval gate: Slack',
          'Approval gate: Microsoft Teams',
          'Approval gate: Telegram',
          'Approval gate: Email',
        ],
        connectorMap: {
          'Google Drive / SharePoint': 'google_drive',
          'Notion / Confluence': 'notion_confluence',
          'Slack / Microsoft Teams': 'slack_teams',
          'CRM / ERP / Data Rooms': 'crm_erp_data',
          'Approval gate: Slack': 'slack',
          'Approval gate: Microsoft Teams': 'msteams',
          'Approval gate: Telegram': 'telegram',
          'Approval gate: Email': 'email',
        },
      },
      {
        id: 'ai_interaction_today',
        label: 'How does your team interact with AI today?',
        type: 'single',
        options: [
          'Ad-hoc copy-pasting into ChatGPT / Claude / Copilot (Prescribes plugging your Agent Job MCP straight into their existing client)',
          'Fragile automations (Zapier/Make/n8n) that break on messy PDFs (Prescribes Agentic Document Processing + Governed Harness)',
          'Locked down due to client confidentiality / data residency (Prescribes Self-Hosted / Own-Infrastructure Deployment)',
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