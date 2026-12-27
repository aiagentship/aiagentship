export type AuditField = {
  id: string
  label: string
  type: 'single' | 'multi'
  options: string[]
  scored?: boolean
  reverse?: boolean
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
  step2: AuditField[]
  step3: AuditField[]
  bottleneck: { id: string; label: string; options: string[] }
  recoveryStack: string[]
}

// One diagnostic, two halves of the company: the internal systems that run the
// firm, and the external, client-facing layer that wins and serves the work.
// Questions are throughput-focused: where capacity is capped, what work stalls,
// what billable time is lost to low-leverage tasks, and where agents can clear
// the constraint.
// Questions are carried over from the earlier delivery, workforce and website
// diagnostics so historical answers still map to the same n8n field ids.
export const REVENUE_AUDITS: RevenueAudit[] = [
  {
    slug: 'ai-native-ops',
    type: 'ai_native_readiness',
    name: 'AI-Native Ops Diagnostics',
    short: 'Find your throughput bottleneck. Score internal readiness and external readiness, then deploy the first Agent Job at your constraint.',
    headline: 'Where is your firm’s throughput capped?',
    subheadline:
      'Find the single operational bottleneck capping your capacity—partner review time, missing client inputs, scope creep, or unbilled delivery. Score your internal systems and your client-facing layer, then deploy the first governed Agent Job to clear it.',
    cta: 'Find Your Throughput Bottleneck',
    who:
      'Professional service firms, consultancies, agencies, accounting, legal and engineering practices moving from AI tools to an AI-native operating model.',
    diagnoses: [
      'Throughput bottleneck: where capacity is capped today',
      'Internal readiness: Company Brain, governed agent runtime, and Agent Jobs',
      'External readiness: website, client intake, documents, and the agent interface',
      'Where human approval gates are missing',
      'Manual work that should be eliminated, automated or delegated',
      'The gap between AI tools in use and AI-native operations',
    ],
    receive: [
      'Throughput readiness score, split internal vs external',
      'The weaker half and the dimensions that drag it down',
      'Your agent-interface posture: agent to agent, agent product, agent-produced work, or human-only',
      'Your first AI-Native App, and the 30-day plan to ship it',
      'A readiness plan for documents, data, decisions and delivery',
    ],
    minutes: 'About 3 minutes',
    accent: '#0D4A36',
    avatar: '/agents/operations.png',
    agentName: 'AI-Native Ops Agent',
    agentRole: 'THROUGHPUT // INTERNAL + EXTERNAL',
    firstWorkflow:
      'Scores the internal operating layer and the client-facing layer separately, then routes the weakest half to a first Agent Job deployment with approval gates.',
    paidNextStep: 'Delivery OS',
    bottleneck: {
      id: 'readiness_bottleneck',
      label: 'What is the single biggest throughput constraint in your firm today?',
      options: [
        'Partner review time: everything stalls waiting for senior sign-off',
        'Missing client inputs: work stalls before it starts',
        'Scope creep: unbilled work absorbs delivery capacity',
        'Unbilled delivery: hours worked but not invoiced',
      ],
    },
    recoveryStack: [
      'Agent Job: Input Recovery Analyst (clears missing inputs)',
      'Agent Job: Scope-Guard Associate (stops scope creep)',
      'Agent Job: Billing Readiness Officer (turns hours into invoices)',
    ],
    // Internal systems: documents, data, decisions, delivery.
    step2: [
      {
        id: 'company_brain',
        label: 'Where does your firm’s know-how live today?',
        type: 'single',
        options: [
          'In partners’ heads',
          'Scattered docs and drives',
          'Shared drive or Notion, partly structured',
          'Structured Company Brain or SOPs',
        ],
      },
      {
        id: 'data_access',
        label: 'Can agents read your documents, tools and approvals?',
        type: 'single',
        options: ['Yes, easily', 'With a security review', 'Hard', 'No'],
      },
      {
        id: 'document_workflow',
        label: 'How do client documents get processed today?',
        type: 'single',
        options: [
          'Agents extract, verify and file documents with citations',
          'Partly automated, humans check every document',
          'Mostly manual: download, read, re-key',
          'No structured document process',
        ],
      },
      {
        id: 'document_volume',
        label: 'How many client documents does the firm process in a typical month?',
        type: 'single',
        options: ['Under 50', '50–200', '200–1000', '1000+'],
      },
      {
        id: 'approval_process',
        label: 'How are AI outputs approved before they reach a client?',
        type: 'single',
        reverse: true,
        options: ['Clear approval gates', 'Ad hoc approval', 'Nobody approves'],
      },
      {
        id: 'delivery_model',
        label: 'How is delivery run today?',
        type: 'single',
        options: [
          'Mostly human, tools assist',
          'Humans plus some automation',
          'Agents in production for a few tasks',
          'Agent-led with human approval',
        ],
      },
      {
        id: 'ai_use_level',
        label: 'How does your team use AI today?',
        type: 'single',
        options: [
          'Mostly chat tools',
          'Coding agents (Claude Code, Codex, Cursor)',
          'Agents in production for some tasks',
          'Agent workforce with approvals',
        ],
      },
      {
        id: 'partner_review_time',
        label: 'What share of senior partner time goes to review and rework?',
        type: 'single',
        options: [
          'Under 10% of partner time',
          '10–25% of partner time',
          '25–50% of partner time',
          'Over 50% of partner time',
        ],
      },
      {
        id: 'revenue_per_partner',
        label: 'What is your approximate revenue per partner per year?',
        type: 'single',
        options: ['Under $500K', '$500K–$1M', '$1M–$2M', 'Over $2M'],
      },
    ],
    // External, client-facing: AI-native UI, agent interface, agent access.
    step3: [
      {
        id: 'website_readiness',
        label: 'Can AI agents discover, understand and act on your website?',
        type: 'single',
        options: ['Yes: llms.txt, agents.txt and agent actions', 'Partly: structured pages, no agent actions', 'No: a standard marketing site', 'Not sure'],
      },
      {
        id: 'client_agent_interface',
        label: 'How do clients interact with your firm today?',
        type: 'single',
        options: [
          'Agent to agent: our agents serve our clients’ agents',
          'Our agent product, used directly by clients',
          'Agents produce the work, people deliver it',
          'People do everything, no agent in the loop',
        ],
      },
      {
        id: 'agent_product',
        label: 'Do you have an agent product your clients could use?',
        type: 'single',
        options: ['Yes: agents are our product', 'Partly: agents run internally, clients see the output', 'No: we use AI tools but sell human work', 'No agents in production'],
      },
      {
        id: 'client_agent_access',
        label: 'Can your clients’ agents use your firm directly?',
        type: 'single',
        options: ['Yes: API or MCP our clients’ agents can call', 'Yes: agent-ready website with real actions', 'Readable only: docs and pages, no actions', 'No: human-only interface', 'Not sure'],
      },
      {
        id: 'client_intake',
        label: 'How do client requests and documents arrive?',
        type: 'single',
        options: ['Structured intake or portal', 'Shared drive or project tool', 'Email inbox and chasing', 'Scattered across email, chat and drives'],
      },
      {
        id: 'top_outcome',
        label: 'Which throughput outcome matters most in the next 6 months?',
        type: 'single',
        options: ['Higher margin per engagement', 'Capacity without hiring', 'Faster turnaround', 'Better quality and less rework', 'Senior leverage', 'Scale across departments'],
      },
    ],
  },
]

export function getRevenueAudit(slug: string) {
  return REVENUE_AUDITS.find((audit) => audit.slug === slug)
}