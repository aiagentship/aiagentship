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
  step1: AuditField[]
  step2: AuditField[]
  step3: AuditField[]
  step4: AuditField[]
  recoveryStack: string[]
}

// Service-as-Software Readiness Audit for AI Agentship, a Forward-Deployed
// AI Application Development Studio. Identifies which practice area can launch
// first as an agent subscription and estimates recurring revenue capacity.
export const REVENUE_AUDITS: RevenueAudit[] = [
  {
    slug: 'ai-native-ops',
    type: 'ai_native_readiness',
    name: 'Service-as-Software Readiness Audit',
    short: 'Find which practice area can launch first as an agent subscription and estimate your recurring revenue capacity.',
    headline: 'Which of your services can become software your clients’ agents subscribe to?',
    subheadline:
      'Ten questions across four steps score your repeatable expertise, client AI adoption and risk gates, then prescribe your first Service App, monetization model and studio track.',
    cta: 'Audit Your Service-as-Software Potential',
    who:
      'Professional service firms: consulting, accounting, tax & bookkeeping, legal & legal ops, marketing and creative agencies, regulatory and compliance advisory, recruitment and executive search, M&A and PE due diligence.',
    diagnoses: [
      'Which advisory deliverable follows repeatable rules or precedents',
      'How much expertise leaks as unbilled quick questions',
      'Whether your clients already use AI for first-pass reviews',
      'Which outputs strictly require partner sign-off',
      'Your first Service App candidate and monetization model',
    ],
    receive: [
      'Service-as-Software readiness score, internal and external',
      'Estimated recurring revenue capacity (annual $)',
      'Top Service App candidate with MCP tool list',
      'Recommended monetization model',
      'Recommended studio track: Service App or Full AI-Native Firm',
      'Approval gate channel and interactive Approve · Edit · Reject preview',
    ],
    minutes: 'About 3 minutes',
    accent: '#0D4A36',
    avatar: '/agents/operations.png',
    agentName: 'Service-as-Software Agent',
    agentRole: 'SERVICE APP // READINESS + PRESCRIPTION',
    firstWorkflow:
      'Ten questions identify the practice area to launch first as an agent subscription and prescribe the monetization model.',
    paidNextStep: 'Delivery OS',
    // ── Step 1: Firm & Buyer Profile ──
    step1: [
      {
        id: 'firm_type',
        label: 'Firm type',
        type: 'single',
        options: [
          'B2B Expert Operators / Fractional Leaders',
          'AI-Native Accounting, Tax & CFO Firms',
          'Accounting, Tax & Bookkeeping Firms',
          'R&D Tax & Credit Advisory Firms',
          'Fractional CFO Advisory Firms',
          'Management & Boutique Consulting Firms',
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
        id: 'who_buys',
        label: 'Who buys from you today?',
        type: 'single',
        options: ['Enterprise teams already running AI tools', 'SMBs', 'Regulated organizations', 'A mix of all'],
      },
    ],
    // ── Step 2: Repeatable Expertise & Leakage ──
    step2: [
      {
        id: 'repeatable_deliverable',
        label: 'Which advisory deliverable follows repeatable rules or precedents?',
        type: 'single',
        options: [
          'Contract review & redlining',
          'Tax return prep & review',
          'Due diligence data rooms',
          'Compliance evidence & filings',
          'Financial statement tie-outs',
          'Proposal & RFP responses',
          'Recurring advisory memos',
        ],
      },
      {
        id: 'unbilled_quick_questions',
        label: 'How often do partners answer unbilled quick questions that could become metered agent calls?',
        type: 'single',
        options: ['Rarely', 'Weekly', 'Daily', 'Constantly'],
      },
      {
        id: 'missing_docs_days',
        label: 'How many days does a typical engagement sit idle waiting on missing client documents, credentials, or approvals?',
        type: 'single',
        options: ['0–2 days', '3–7 days', '8–14 days', '15+ days (chronic stalling)'],
      },
    ],
    // ── Step 3: Client AI Adoption & Risk Gate ──
    step3: [
      {
        id: 'clients_use_ai',
        label: 'Do your clients already use AI tools for first-pass reviews?',
        type: 'single',
        options: ['Yes, most clients already use AI for first-pass reviews', 'Some do', 'Rarely', 'Not sure'],
      },
      {
        id: 'partner_signoff_required',
        label: 'Which outputs strictly require a partner’s formal sign-off before release?',
        type: 'single',
        options: ['All client deliverables', 'Financial statements & filings', 'Legal opinions & contracts', 'Only final invoices'],
      },
      {
        id: 'approval_channel',
        label: 'Where should agents pause for human sign-off?',
        type: 'single',
        options: ['Slack', 'Microsoft Teams', 'Telegram', 'Email'],
      },
    ],
    // ── Step 4: Prescription ──
    step4: [],
    recoveryStack: [
      'Step 1: Install Permissioned Company Brain (zero migration)',
      'Step 2: Deploy your Service App via MCP Server',
      'Step 3: Wire approval gate in your channel (Approve · Edit · Reject)',
    ],
  },
]

export function getRevenueAudit(slug: string) {
  return REVENUE_AUDITS.find((audit) => audit.slug === slug)
}