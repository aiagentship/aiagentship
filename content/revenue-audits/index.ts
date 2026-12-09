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
  type: 'billable_leak' | 'client_intake' | 'scope_margin' | 'delivery_risk'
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

export const FIRM_TYPES = ['Law Firm', 'Accounting or Bookkeeping', 'Marketing or Creative Agency', 'Consulting', 'IT or MSP', 'BPO or Back Office', 'Civil or Structural Engineering', 'Recruitment or Executive Search', 'Other'] as const
export const BILLABLE_HEADCOUNTS = ['1–5', '6–20', '21–50', '50+'] as const
export const AVG_HOURLY_RATES = ['Under $100', '$100–$200', '$200–$350', '$350+'] as const

export const REVENUE_AUDITS: RevenueAudit[] = [
  {
    slug: 'billable-hour-leak',
    type: 'billable_leak',
    name: 'Billable-Hour Leak Audit',
    short: 'Where revenue leaks between work delivered and cash collected.',
    headline: 'Find out where your firm is losing billable hours, and how much revenue is leaking every month.',
    subheadline: 'Diagnose unlogged time, unbilled scope changes, and slow invoicing across your client to cash chain.',
    cta: 'Get my Billable-Hour Leak Audit',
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
      label: 'Where do senior staff lose the most unbilled hours each week?',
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
      { id: 'unbilled_work_pct', label: 'What percentage of delivered work or scope changes never makes it onto an invoice?', type: 'single', options: ['Under 5%', '5–15%', '15–25%', '25%+'] },
    ],
    step3: [
      { id: 'days_to_invoice', label: 'How many days pass between completing work and sending the invoice?', type: 'single', options: ['1–5 days', '6–15 days', '16–30 days', '30+ days'] },
      { id: 'late_or_disputed_pct', label: 'What share of invoices get corrected, disputed, or paid late?', type: 'single', options: ['Under 10%', '10–25%', '25–50%', '50%+'] },
      { id: 'current_tools', label: 'Which tools does your firm use today?', type: 'multi', scored: false, options: ['Google Drive / SharePoint', 'Slack / Teams', 'QuickBooks / Xero', 'Clio / Karbon / Deltek', 'ClickUp / Asana / Notion'] },
    ],
  },
  {
    slug: 'client-intake',
    type: 'client_intake',
    name: 'Client Input & Intake Audit',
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
    ],
    step3: [
      { id: 'followups_required', label: 'How many manual follow-ups does it usually take to get missing client items?', type: 'single', options: ['1–2', '3–5', '5+'] },
      { id: 'kickoff_delay_days', label: 'How long does missing client info typically delay project kickoff or delivery?', type: 'single', options: ['1–3 days', '4-7 days', '1–2 weeks', '2+ weeks'] },
      { id: 'who_chases', label: 'Who currently chases clients for missing items?', type: 'single', reverse: true, options: ['Senior partners / leads', 'Account / project managers', 'Admin / coordinators'] },
    ],
  },
  {
    slug: 'scope-margin',
    type: 'scope_margin',
    name: 'Scope & Margin Leak Audit',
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
    ],
    step3: [
      { id: 'revision_rounds', label: 'How many revision rounds are typical per deliverable?', type: 'single', options: ['1–2 rounds', '3–4 rounds', '5+ rounds'] },
      { id: 'realtime_budget_visibility', label: 'Can project leads see remaining retainer or fixed-fee budget in real time?', type: 'single', options: ['Yes, live', 'Partially, manual check', 'No, only after close'] },
      { id: 'unbilled_scope_pct', label: 'Roughly what percentage of client work goes unbilled due to scope creep?', type: 'single', options: ['Under 5%', '5–15%', '15–25%', '25%+'] },
    ],
  },
  {
    slug: 'delivery-risk',
    type: 'delivery_risk',
    name: 'Delivery & Deadline Risk Audit',
    short: 'Why deadlines slip and work gets redone.',
    headline: 'Find out why deadlines slip, work gets redone, and nobody knows what is blocked.',
    subheadline: 'Diagnose the handoffs, version-control gaps, approvals, and task chaos slowing your delivery.',
    cta: 'Diagnose my delivery bottlenecks',
    who: 'Agencies, engineering teams, consulting firms, and MSPs already convinced they have an operations problem.',
    diagnoses: ['Work assigned verbally or across chat', 'No single owner, due date, or dependency', 'Deliverables stored in multiple places', 'Teams working from outdated versions'],
    receive: ['Delivery risk score and severity tier', 'Estimated monthly revenue at risk', 'The first agent to deploy', 'A two-week recovery plan'],
    minutes: 'About 2 minutes',
    accent: '#8FB8DC',
    avatar: '/agents/project-management.png',
    agentName: 'Delivery Control Agent',
    agentRole: 'DELIVERY // VERSION + BLOCKERS',
    firstWorkflow: 'Creates a structured task record, assigns ownership, tracks dependencies, flags blocked work, and maintains one source of truth for deliverables.',
    paidNextStep: 'Delivery Control Sprint',
    bottleneck: {
      id: 'delivery_bottleneck',
      label: 'What causes most deadline slips or partner escalations?',
      options: [
        'Late visibility into stalled tasks across departments',
        'Handoff drops between Sales, Project Ops & Delivery',
        'Partner bottleneck on final QA & client approvals',
      ],
    },
    recoveryStack: ['Delivery Control Agent', 'Project Management Expert', 'Client Input Recovery Agent'],
    step2: [
      { id: 'active_engagements', label: 'How many active client projects, matters, or engagements do you run simultaneously?', type: 'single', options: ['1–10', '11–30', '31–75', '75+'] },
      { id: 'top_delay_cause', label: 'What most commonly causes missed deadlines or rework?', type: 'single', options: ['Unclear client instructions', 'Outdated file / drawing versions', 'Waiting on internal partner review', 'Unclear task owner in chat/email'] },
      { id: 'version_control_method', label: 'How do staff confirm which file or deliverable version is current?', type: 'single', options: ['Structured naming / DMS', 'Asking in Slack / email', 'Checking multiple folders'] },
    ],
    step3: [
      { id: 'weekly_status_hours', label: 'How many hours per week does your team spend compiling client status updates?', type: 'single', options: ['Under 3 hrs', '3–8 hrs', '8–15 hrs', '15+ hrs'] },
      { id: 'weakest_handoff', label: 'Which handoff breaks most often in your firm?', type: 'single', options: ['Sales-to-delivery kickoff', 'Delivery-to-client approval', 'Delivery-to-billing close'] },
      { id: 'key_person_risk', label: 'What happens when your lead PM or senior specialist is out for a week?', type: 'single', options: ['Work continues smoothly', 'Approvals & updates slow down', 'Client delivery stalls'] },
    ],
  },
]

export function getRevenueAudit(slug: string) {
  return REVENUE_AUDITS.find((audit) => audit.slug === slug)
}
