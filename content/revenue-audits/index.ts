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
  type: 'billable_leak' | 'client_intake' | 'scope_margin' | 'delivery_risk' | 'billing_cash'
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


export const REVENUE_AUDITS: RevenueAudit[] = [
  {
    slug: 'billable-hour-leak',
    type: 'billable_leak',
    name: 'Revenue Leak Diagnostic',
    short: 'Where revenue leaks between work delivered and cash collected.',
    headline: 'Find out where your firm is leaking revenue, and how much margin is disappearing every month.',
    subheadline: 'Diagnose unlogged time, unbilled scope changes, and slow invoicing across your client to cash chain.',
    cta: 'Get my Revenue Recovery Plan',
    who: 'Law firms, accounting firms, agencies, consultants, MSPs, BPOs, engineering practices, and search firms that bill for expertise.',
    diagnoses: ['Time entered late or not at all', 'Delivered work that never reaches an invoice', 'Scope changes absorbed for free', 'Invoices corrected, disputed, or paid late'],
    receive: ['Leak score and severity tier', 'Estimated monthly revenue at risk', 'The first agent to deploy', 'A two-week recovery plan'],
    minutes: 'About 2 minutes',
    accent: '#C9A6E8',
    avatar: '/agents/accounting.png',
    agentName: 'Billing Readiness Agent',
    agentRole: 'BILLING // TIME + SCOPE + CASH',
    firstWorkflow: 'Consolidates time, approved scope changes, expenses, and deliverables into invoice-ready packets, then drafts collections follow-up.',
    paidNextStep: 'Client to Cash Recovery Sprint',
    bottleneck: {
      id: 'billable_bottleneck',
      label: 'Where does your firm leak the most revenue each week?',
      options: [
        'Chasing client files, approvals & missing inputs',
        'Rewriting proposals, SOWs & status updates manually',
        'Absorbing out-of-scope client requests without billing',
        'Reconciling timesheets, invoices & delivery handoffs',
      ],
    },
    recoveryStack: ['Billing Readiness Agent', 'Scope-Guard Agent', 'Client Input Recovery Agent'],
    step2: [
      { id: 'same_day_time_entry', label: 'How often does your team log billable time the same day?', type: 'single', options: ['Always', 'Usually', 'Rarely, reconstructed weekly', 'Never, guessed at month-end'] },
      { id: 'weekly_admin_hours', label: 'How many hours per week does each billable person spend chasing clients or doing admin?', type: 'single', options: ['Under 5 hrs', '5–10 hrs', '10–20 hrs', '20+ hrs'] },
      { id: 'unbilled_work_pct', label: 'What percentage of delivered work or scope changes never makes it onto an invoice?', type: 'single', options: ['Under 5%', '5-15%', '15-25%', '25%+'] },
      { id: 'time_capture_method', label: 'How is time captured today?', type: 'single', options: ['Real time in a practice tool', 'Timer or calendar reconstruction', 'Excel or shared sheet', 'Memory at month end'] },
    ],
    step3: [
      { id: 'days_to_invoice', label: 'How many days pass between completing work and sending the invoice?', type: 'single', options: ['1–5 days', '6–15 days', '16–30 days', '30+ days'] },
      { id: 'late_or_disputed_pct', label: 'What share of invoices get corrected, disputed, or paid late?', type: 'single', options: ['Under 10%', '10-25%', '25-50%', '50%+'] },
      { id: 'write_down_freq', label: 'How often are invoices written down or discounted?', type: 'single', options: ['Rarely', 'Sometimes', 'Often', 'Always'] },
      { id: 'current_tools', label: 'Which tools does your firm use today?', type: 'multi', scored: false, options: ['Google Drive / SharePoint', 'Slack / Teams', 'QuickBooks / Xero', 'Clio / Karbon / Deltek', 'ClickUp / Asana / Notion'] },
    ],
  },
  {
    slug: 'client-intake',
    type: 'client_intake',
    name: 'Client Input & Intake Diagnostic',
    short: 'Why client work stalls before it starts.',
    headline: 'Find out why client work keeps stalling before it starts.',
    subheadline: 'Diagnose the missing documents, approvals, and follow-up that delay delivery and consume billable time.',
    cta: 'Diagnose my client intake bottlenecks',
    who: 'Accounting, law, engineering, and agency teams whose work waits on client documents, signatures, decisions, or approvals.',
    diagnoses: ['Requests arriving through too many channels', 'Incomplete briefs and missing files', 'Missing signatures, credentials, or decisions', 'Senior staff doing the chasing'],
    receive: ['Intake friction score and severity tier', 'Estimated monthly revenue at risk', 'The first agent to deploy', 'A two-week recovery plan'],
    minutes: 'About 2 minutes',
    accent: '#9AD9A8',
    avatar: '/agents/operations.png',
    agentName: 'Client Input Recovery Agent',
    agentRole: 'INTAKE // DOCUMENT CHASING',
    firstWorkflow: 'Identifies missing items, sends personalized follow-ups, logs responses, and routes complete requests to the right owner.',
    paidNextStep: 'Client Input Recovery Sprint',
    bottleneck: {
      id: 'intake_bottleneck',
      label: 'How long does client onboarding & document collection take?',
      options: [
        '1–3 days (mostly manual email follow-ups)',
        '4–10 days (files scattered across email, Drive & Slack)',
        '2+ weeks (projects stall waiting on client paperwork)',
      ],
    },
    recoveryStack: ['Client Input Recovery Agent', 'Delivery Control Agent', 'Billing Readiness Agent'],
    step2: [
      { id: 'request_channels', label: 'Where do client requests and files arrive?', type: 'multi', options: ['Email threads', 'Slack / WhatsApp', 'Client portal', 'Phone / calls'] },
      { id: 'incomplete_request_freq', label: 'How often do client requests arrive missing required documents or approvals?', type: 'single', options: ['Occasionally (under 25%)', 'About half the time (50%)', 'Almost always (75%+)'] },
      { id: 'missing_input_types', label: 'Which missing inputs stall work most often?', type: 'multi', options: ['Bank statements / tax & financial docs', 'Signed contracts / approvals', 'System logins / credentials', 'Project briefs / specs'] },
      { id: 'intake_owner', label: 'Who owns client intake today?', type: 'single', options: ['Dedicated ops role', 'Account manager', 'Partner or senior lead', 'Nobody'] },
    ],
    step3: [
      { id: 'followups_required', label: 'How many manual follow-ups does it usually take to get missing client items?', type: 'single', options: ['1–2', '3–5', '5+'] },
      { id: 'kickoff_delay_days', label: 'How long does missing client info typically delay project kickoff or delivery?', type: 'single', options: ['1–3 days', '4-7 days', '1–2 weeks', '2+ weeks'] },
      { id: 'who_chases', label: 'Who currently chases clients for missing items?', type: 'single', reverse: true, options: ['Senior partners / leads', 'Account / project managers', 'Admin / coordinators'] },
      { id: 'client_response_time', label: 'How fast do clients usually respond to a missing item request?', type: 'single', options: ['Same day', '1-3 days', '4-7 days', 'More than a week'] },
    ],
  },
  {
    slug: 'scope-margin',
    type: 'scope_margin',
    name: 'Scope & Margin Leak Diagnostic',
    short: 'How much out-of-scope work you do for free.',
    headline: 'Find out how much out-of-scope work your firm is doing for free.',
    subheadline: 'Diagnose scope creep, revision loops, unbilled change requests, and retainer margin leakage.',
    cta: 'Find my unbilled scope creep',
    who: 'Agencies, consultants, MSPs, and engineering firms where extra work is quietly absorbed.',
    diagnoses: ['Requests outside the agreed scope', 'Quick changes that become real work', 'Revision loops with unclear approval', 'Retainers that silently become unprofitable'],
    receive: ['Scope leak score and severity tier', 'Estimated monthly unbilled value', 'The first agent to deploy', 'A two-week recovery plan'],
    minutes: 'About 2 minutes',
    accent: '#F0B7A6',
    avatar: '/agents/sales.png',
    agentName: 'Scope-Guard Agent',
    agentRole: 'SCOPE // CHANGE CONTROL',
    firstWorkflow: 'Classifies incoming requests, compares them with approved scope, drafts a change-order response, and routes exceptions for human approval.',
    paidNextStep: 'Scope-Guard Sprint',
    bottleneck: {
      id: 'scope_bottleneck',
      label: 'How often does work slip past the original SOW unbilled?',
      options: [
        'Occasionally (5–10% margin leakage)',
        'Frequently (10–20% unbilled scope creep)',
        'Constantly (no real-time tracking between Slack/email & SOW)',
      ],
    },
    recoveryStack: ['Scope-Guard Agent', 'Billing Readiness Agent', 'Project Management Expert'],
    step2: [
      { id: 'billing_mix', label: 'How do you primarily bill clients?', type: 'single', options: ['Monthly retainers', 'Fixed-fee projects', 'Hourly / T&M', 'Hybrid mix'] },
      { id: 'small_change_freq', label: 'How often do clients ask for one quick change outside the original scope?', type: 'single', options: ['Weekly', 'Monthly', 'Rarely'] },
      { id: 'no_change_order_freq', label: 'How often is that extra work done without a signed change order?', type: 'single', options: ['Always', 'Usually', 'Rarely'] },
      { id: 'change_order_process', label: 'Do you have a written change order process?', type: 'single', options: ['Yes, formal and signed', 'Yes, but informal', 'No, we absorb it', 'No, we renegotiate after'] },
    ],
    step3: [
      { id: 'revision_rounds', label: 'How many revision rounds are typical per deliverable?', type: 'single', options: ['1–2 rounds', '3–4 rounds', '5+ rounds'] },
      { id: 'realtime_budget_visibility', label: 'Can project leads see remaining retainer or fixed-fee budget in real time?', type: 'single', options: ['Yes, live', 'Partially, manual check', 'No, only after close'] },
      { id: 'unbilled_scope_pct', label: 'Roughly what percentage of client work goes unbilled due to scope creep?', type: 'single', options: ['Under 5%', '5-15%', '15-25%', '25%+'] },
      { id: 'approval_owner', label: 'Who approves out of scope work?', type: 'single', options: ['Clear owner with criteria', 'Partner or founder', 'Whoever is on the account', 'Nobody'] },
    ],
  },
  {
    slug: 'billing-cash',
    type: 'billing_cash',
    name: 'Billing & Cash-Velocity Diagnostic',
    short: 'Why invoices go out late, wrong, or unpaid.',
    headline: 'Find out why billing errors and slow invoice approvals are holding your cash hostage.',
    subheadline: 'Diagnose invoice rework, write downs, approval delays, and collections follow up across your client to cash chain.',
    cta: 'Diagnose my billing and cash delays',
    who: 'Finance, billing, and delivery leaders in professional services firms with month end bottlenecks and aging receivables.',
    diagnoses: ['Invoices corrected after sending', 'Missing expenses, disbursements, or approved change orders', 'Approval bottlenecks before invoice release', 'Inconsistent collections follow up'],
    receive: ['Billing and cash risk score', 'Top three revenue leak points', 'The first agent to deploy', 'A two week recovery plan'],
    minutes: 'About 2 minutes',
    accent: '#8FB8DC',
    avatar: '/agents/accounting.png',
    agentName: 'Billing Readiness Agent',
    agentRole: 'BILLING // APPROVAL + CASH',
    firstWorkflow: 'Consolidates time, approved changes, expenses, and deliverables into invoice ready packets, routes approvals, and drafts collections follow up.',
    paidNextStep: 'Billing Readiness Sprint',
    bottleneck: {
      id: 'billing_bottleneck',
      label: 'Where does billing slow down the most?',
      options: [
        'Invoice assembly and evidence',
        'Approval before release',
        'Client disputes and corrections',
        'Collections follow up',
      ],
    },
    recoveryStack: ['Billing Readiness Agent', 'Scope-Guard Agent', 'Client Input Recovery Agent'],
    step2: [
      { id: 'invoice_rework', label: 'How often are invoices corrected after being sent?', type: 'single', options: ['Never', 'Sometimes', 'Often', 'Constantly'] },
      { id: 'missing_evidence', label: 'How often do invoices miss expenses, disbursements, or approved change orders?', type: 'single', options: ['Rarely', 'Sometimes', 'Often', 'Constantly'] },
      { id: 'approval_delay', label: 'How long does partner or finance approval take before an invoice is released?', type: 'single', options: ['Same day', '1-3 days', '4-7 days', '7+ days'] },
      { id: 'invoice_approval_path', label: 'Who approves invoices before they go out?', type: 'single', options: ['Automated with thresholds', 'Finance only', 'Partner and finance', 'No formal approval'] },
    ],
    step3: [
      { id: 'late_paid_pct', label: 'What share of invoices are paid late?', type: 'single', options: ['Under 10%', '10-25%', '25-50%', '50%+'] },
      { id: 'collections_owner', label: 'Who follows up on overdue invoices?', type: 'single', options: ['Dedicated and consistent', 'Part time', 'Ad hoc', 'Nobody'] },
      { id: 'billing_cadence', label: 'How often do you invoice?', type: 'single', options: ['Weekly', 'Biweekly', 'Monthly', 'Milestone only'] },
      { id: 'dispute_causes', label: 'What most often causes invoice disputes?', type: 'multi', options: ['Missing time detail', 'Scope disagreement', 'Expense or disbursement gaps', 'Unclear deliverables'] },
      { id: 'billing_tools', label: 'Which billing tools do you use?', type: 'multi', scored: false, options: ['QuickBooks / Xero', 'FreshBooks', 'Clio', 'Deltek', 'Other'] },
    ],
  },
  {
    slug: 'agent-led-delivery',
    type: 'delivery_risk',
    name: 'Agent-Led Delivery Diagnostic',
    short: 'How much delivery capacity agents can unlock in one department.',
    headline: 'Find out how much of your delivery can run on agents, and what it is worth.',
    subheadline: 'Score one department across capacity, cycle time, rework, margin, and senior leverage - then get the first agent to deploy.',
    cta: 'Get my Agent-Led Delivery Plan',
    who: 'Consulting firms, agencies, accounting and law practices, MSPs, and engineering firms moving from people-led to agent-led delivery.',
    diagnoses: ['Coordination work eating senior hours', 'Rework and handoff delays', 'No visibility into cost per completed task', 'Capacity capped by headcount', 'Knowledge trapped in partners\' heads'],
    receive: ['Delivery readiness score and severity tier', 'Estimated hours and margin unlocked', 'The first agent to deploy', 'A two-week pilot plan'],
    minutes: 'About 2 minutes',
    accent: '#9AD9A8',
    avatar: '/agents/operations.png',
    agentName: 'Delivery Operations Agent',
    agentRole: 'DELIVERY // CAPACITY + QUALITY',
    firstWorkflow: 'Maps one department\'s work, runs the coordination and document layer with agents, and routes exceptions to a human approval gate.',
    paidNextStep: 'Agent-Led Delivery Pilot',
    bottleneck: {
      id: 'delivery_bottleneck',
      label: 'Where does delivery capacity disappear today?',
      options: [
        'Coordination: chasing inputs, statuses, and handoffs',
        'Documents: drafting, checking, and reworking deliverables',
        'Scope: unapproved changes and revision loops',
        'Billing and reporting: reconstructing what was done',
      ],
    },
    recoveryStack: ['Delivery Operations Agent', 'Project Management Expert', 'Billing Readiness Agent'],
    step2: [
      { id: 'department_size', label: 'How many people are in the department you want to transform?', type: 'single', options: ['1–5', '6–20', '21–50', '50+'] },
      { id: 'delivery_model', label: 'How is delivery run today?', type: 'single', options: ['Mostly human, tools assist', 'Humans plus some automation', 'Agents in production for a few tasks', 'Agent-led with human approval'] },
      { id: 'knowledge_base', label: 'Where does the department\'s know-how live?', type: 'single', options: ['In partners\' heads', 'Scattered docs and drives', 'Shared drive or Notion, partly structured', 'Structured Company Brain or SOPs'] },
      { id: 'ops_owner', label: 'Who owns delivery operations?', type: 'single', options: ['Dedicated COO or practice manager', 'Partner or senior lead', 'Office manager wears many hats', 'Nobody'] },
      { id: 'senior_admin_hours', label: 'How many hours per week do senior people spend on coordination, chasing, and rework?', type: 'single', options: ['Under 5 hrs', '5–10 hrs', '10–20 hrs', '20+ hrs'] },
    ],
    step3: [
      { id: 'top_outcome', label: 'Which outcome matters most in the next 6 months?', type: 'single', options: ['Capacity without hiring', 'Faster turnaround', 'Better quality and less rework', 'Higher margin per engagement', 'Senior leverage', 'Scale across departments'] },
      { id: 'cycle_time', label: 'How long does a typical client deliverable take?', type: 'single', options: ['Days', '1–2 weeks', '3–6 weeks', '6+ weeks'] },
      { id: 'rework_rate', label: 'How often is delivered work sent back for rework?', type: 'single', options: ['Under 10%', '10–25%', '25–50%', '50%+'] },
      { id: 'margin_visibility', label: 'Can you see margin by client, matter, or engagement in real time?', type: 'single', options: ['Yes, live dashboard', 'Monthly report', 'Only at year end', 'No idea'] },
      { id: 'data_access', label: 'Can your team give read access to documents, time, and approvals for a pilot?', type: 'single', options: ['Yes, easily', 'With a security review', 'Hard', 'No'] },
    ],
  },
]

export function getRevenueAudit(slug: string) {
  return REVENUE_AUDITS.find((audit) => audit.slug === slug)
}
