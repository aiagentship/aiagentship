export type RevenueAuditOption = { label: string; score: number; pattern?: string }
export type RevenueAuditQuestion = { id: string; prompt: string; options: RevenueAuditOption[] }

export type RevenueAudit = {
  slug: string
  type: string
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
  estimator: 'revenue' | 'rework' | 'delay'
  agentName: string
  agentRole: string
  firstWorkflow: string
  paidNextStep: string
  resultLead: string
  questions: RevenueAuditQuestion[]
}

const q = (id: string, prompt: string, options: RevenueAuditOption[]): RevenueAuditQuestion => ({ id, prompt, options })

export const REVENUE_AUDITS: RevenueAudit[] = [
  {
    slug: 'billable-hour-leak',
    type: 'billable-hour-leak',
    name: 'Billable-Hour Leak Audit',
    short: 'Where revenue leaks between work delivered and cash collected.',
    headline: 'Find out where your firm is losing billable hours, and how much revenue is leaking every month.',
    subheadline: 'For law firms, accounting firms, agencies, consulting firms, and engineering firms that bill for expertise.',
    cta: 'Get my Billable-Hour Leak Audit',
    who: 'Service firms that bill for expertise and suspect work is performed, but not fully captured, invoiced, or collected.',
    diagnoses: ['Time entered late, incompletely, or not at all', 'Work performed outside the system of record', 'Approved billable time that never reaches an invoice', 'Missing expenses, disbursements, or change orders', 'Late invoices, disputes, and aging receivables'],
    receive: ['Billable-Hour Leak Score (0-100)', 'Leak severity and estimated monthly revenue at risk', 'Top three leakage points', 'First AI agent to deploy', 'A 14-day recovery plan'],
    minutes: 'About 3 minutes',
    accent: '#C9A6E8',
    avatar: '/agents/accounting.png',
    estimator: 'revenue',
    agentName: 'Billing Readiness Agent',
    agentRole: 'BILLING // TIME + SCOPE + CASH',
    firstWorkflow: 'Consolidates time, approved scope changes, expenses, and deliverables into invoice-ready billing packets, then drafts collections follow-up.',
    paidNextStep: 'Client-to-Cash Recovery Sprint',
    resultLead: 'Your firm has a',
    questions: [
      q('time-capture', 'How often do team members enter time same-day?', [{ label: 'Always', score: 0 }, { label: 'Sometimes', score: 1, pattern: 'Late time capture' }, { label: 'Rarely', score: 2, pattern: 'Late time capture' }, { label: 'Never', score: 3, pattern: 'Late time capture' }]),
      q('admin-load', 'How much time per week does each billable person spend on admin, follow-up, or coordination?', [{ label: 'Under 2 hours', score: 0 }, { label: '2 to 5 hours', score: 1, pattern: 'Admin crowding out billable work' }, { label: '5 to 10 hours', score: 2, pattern: 'Admin crowding out billable work' }, { label: '10+ hours', score: 3, pattern: 'Admin crowding out billable work' }]),
      q('unlogged-work', 'How often is client work performed but not logged?', [{ label: 'Never', score: 0 }, { label: 'Sometimes', score: 1, pattern: 'Unlogged work' }, { label: 'Often', score: 2, pattern: 'Unlogged work' }, { label: 'Almost always', score: 3, pattern: 'Unlogged work' }]),
      q('invoice-rework', 'How often are invoices corrected after being sent?', [{ label: 'Never', score: 0 }, { label: 'Occasionally', score: 1, pattern: 'Invoice rework' }, { label: 'Often', score: 2, pattern: 'Invoice rework' }, { label: 'Constantly', score: 3, pattern: 'Invoice rework' }]),
      q('work-to-invoice', 'How many days pass between work completion and invoice issuance?', [{ label: 'Under 3 days', score: 0 }, { label: '3 to 7 days', score: 1, pattern: 'Slow billing' }, { label: '8 to 14 days', score: 2, pattern: 'Slow billing' }, { label: 'More than 14 days', score: 3, pattern: 'Slow billing' }]),
      q('billing-reconciliation', 'Do you track approved billable hours against hours actually invoiced?', [{ label: 'Yes, reconciled', score: 0 }, { label: 'Partly', score: 1, pattern: 'No billing reconciliation' }, { label: 'No', score: 3, pattern: 'No billing reconciliation' }]),
      q('billing-evidence', 'How often do invoices miss expenses, disbursements, or approved change orders?', [{ label: 'Rarely', score: 0 }, { label: 'Sometimes', score: 1, pattern: 'Missing billing evidence' }, { label: 'Often', score: 2, pattern: 'Missing billing evidence' }, { label: 'Constantly', score: 3, pattern: 'Missing billing evidence' }]),
      q('collections', 'How consistently are overdue invoices followed up?', [{ label: 'Dedicated and consistent', score: 0 }, { label: 'Someone part-time', score: 1, pattern: 'No collections owner' }, { label: 'Ad hoc', score: 2, pattern: 'No collections owner' }, { label: 'Not at all', score: 3, pattern: 'No collections owner' }]),
    ],
  },
  {
    slug: 'client-input-intake',
    type: 'client-input-intake',
    name: 'Client Input & Intake Audit',
    short: 'Why client work stalls before it starts.',
    headline: 'Find out why client work keeps stalling before it starts.',
    subheadline: 'Diagnose the missing documents, approvals, and follow-up that delay delivery and consume billable time.',
    cta: 'Diagnose my client intake bottlenecks',
    who: 'Accounting, law, engineering, and agency teams whose work waits on client documents, signatures, decisions, or approvals.',
    diagnoses: ['Requests arriving through too many channels', 'Incomplete briefs, intake forms, or engagement details', 'Missing files, signatures, credentials, or decisions', 'Manual chasing by senior staff', 'No owner, due date, or escalation for client inputs'],
    receive: ['Client Input Friction Score', 'Top bottleneck: intake, documents, approvals, or clarification', 'Estimated hours lost per week', 'Client Input Recovery Agent blueprint', 'First workflow to automate'],
    minutes: 'About 2 minutes',
    accent: '#9AD9A8',
    avatar: '/agents/operations.png',
    estimator: 'rework',
    agentName: 'Client Input Recovery Agent',
    agentRole: 'INTAKE // DOCUMENT CHASING',
    firstWorkflow: 'Identifies missing items, sends personalized follow-ups, logs responses, and routes complete requests to the right owner.',
    paidNextStep: 'Client Input Recovery Sprint',
    resultLead: 'Your firm has a',
    questions: [
      q('channels', 'Where do client requests arrive?', [{ label: 'One structured place', score: 0 }, { label: 'Mostly email or portal', score: 1, pattern: 'Multi-channel intake' }, { label: 'Many channels', score: 2, pattern: 'Multi-channel intake' }, { label: 'Everywhere, no system', score: 3, pattern: 'Multi-channel intake' }]),
      q('incomplete', 'How often do requests arrive incomplete?', [{ label: 'Rarely', score: 0 }, { label: 'Sometimes', score: 1, pattern: 'Incomplete intake' }, { label: 'Often', score: 2, pattern: 'Incomplete intake' }, { label: 'Almost always', score: 3, pattern: 'Incomplete intake' }]),
      q('missing-input', 'What client input most often delays work?', [{ label: 'Documents', score: 1, pattern: 'Missing documents' }, { label: 'Signatures', score: 2, pattern: 'Missing signatures' }, { label: 'Credentials or access', score: 2, pattern: 'Missing credentials' }, { label: 'Decisions or approvals', score: 3, pattern: 'Missing decisions' }]),
      q('chaser', 'Who currently chases clients for missing information?', [{ label: 'Dedicated coordinator', score: 0 }, { label: 'Account owner', score: 1, pattern: 'Senior staff chasing' }, { label: 'Whoever is free', score: 2, pattern: 'Senior staff chasing' }, { label: 'Nobody consistently', score: 3, pattern: 'No chasing owner' }]),
      q('followups', 'How many follow-ups does it usually take to get a response?', [{ label: 'One', score: 0 }, { label: 'Two or three', score: 1, pattern: 'Repeated follow-up' }, { label: 'Four or more', score: 2, pattern: 'Repeated follow-up' }, { label: 'Unknown', score: 3, pattern: 'No follow-up tracking' }]),
      q('start-delay', 'How long from first client request to work beginning?', [{ label: 'Under 2 days', score: 0 }, { label: '2 to 5 days', score: 1, pattern: 'Slow kickoff' }, { label: '6 to 10 days', score: 2, pattern: 'Slow kickoff' }, { label: 'More than 10 days', score: 3, pattern: 'Slow kickoff' }]),
      q('checklist', 'Do you have a standard intake checklist per service or engagement type?', [{ label: 'Yes', score: 0 }, { label: 'Some services', score: 1, pattern: 'No standard checklist' }, { label: 'No', score: 3, pattern: 'No standard checklist' }]),
      q('visibility', 'Can staff instantly see what is missing for each active client?', [{ label: 'Yes', score: 0 }, { label: 'Partly', score: 1, pattern: 'No missing-item visibility' }, { label: 'No', score: 3, pattern: 'No missing-item visibility' }]),
    ],
  },
  {
    slug: 'scope-margin-leak',
    type: 'scope-margin-leak',
    name: 'Scope & Margin Leak Audit',
    short: 'How much out-of-scope work you do for free.',
    headline: 'Find out how much out-of-scope work your firm is doing for free.',
    subheadline: 'Diagnose scope creep, revision loops, unbilled change requests, and retainer margin leakage.',
    cta: 'Find my unbilled scope creep',
    who: 'Agencies, consultants, MSPs, and engineering firms where extra work is quietly absorbed.',
    diagnoses: ['Requests outside the agreed scope', 'Quick changes that become significant work', 'Multiple revision rounds with unclear approval', 'No change-order process', 'Retainers that silently become unprofitable'],
    receive: ['Scope Leak Score', 'Estimated monthly unbilled scope value', 'Top three scope-creep patterns', 'Client-level margin-risk list', 'Scope-Guard Agent blueprint and change-request workflow'],
    minutes: 'About 3 minutes',
    accent: '#F0B7A6',
    avatar: '/agents/sales.png',
    estimator: 'revenue',
    agentName: 'Scope-Guard Agent',
    agentRole: 'SCOPE // CHANGE CONTROL',
    firstWorkflow: 'Classifies incoming requests, compares them with approved scope, drafts a change-order response, and routes exceptions for human approval.',
    paidNextStep: 'Scope-Guard Sprint',
    resultLead: 'Your firm has a',
    questions: [
      q('model-mix', 'Do you sell retainers, fixed-fee projects, hourly work, or a mix?', [{ label: 'Retainers', score: 1, pattern: 'Retainer over-service' }, { label: 'Fixed-fee projects', score: 2, pattern: 'Fixed-fee overrun' }, { label: 'Hourly', score: 1 }, { label: 'A mix', score: 2, pattern: 'Mixed billing complexity' }]),
      q('requests', 'How often do clients request work outside the original scope?', [{ label: 'Rarely', score: 0 }, { label: 'Monthly', score: 1, pattern: 'Frequent out-of-scope requests' }, { label: 'Weekly', score: 2, pattern: 'Frequent out-of-scope requests' }, { label: 'Constantly', score: 3, pattern: 'Frequent out-of-scope requests' }]),
      q('no-change-order', 'How often is extra work performed without a formal change order?', [{ label: 'Never', score: 0 }, { label: 'Sometimes', score: 1, pattern: 'Unlogged extra work' }, { label: 'Often', score: 2, pattern: 'Unlogged extra work' }, { label: 'Always', score: 3, pattern: 'Unlogged extra work' }]),
      q('decider', 'Who decides whether a request is in scope?', [{ label: 'A clear owner with criteria', score: 0 }, { label: 'A partner or founder', score: 1, pattern: 'Unclear scope authority' }, { label: 'Whoever is on the account', score: 2, pattern: 'Unclear scope authority' }, { label: 'Nobody', score: 3, pattern: 'Unclear scope authority' }]),
      q('revisions', 'How many revision rounds are typical per deliverable?', [{ label: 'One', score: 0 }, { label: 'Two', score: 1, pattern: 'Revision loops' }, { label: 'Three', score: 2, pattern: 'Revision loops' }, { label: 'Four or more', score: 3, pattern: 'Revision loops' }]),
      q('tracking', 'Do you track hours against retainer or fixed-fee budgets?', [{ label: 'Yes', score: 0 }, { label: 'Partly', score: 1, pattern: 'No budget tracking' }, { label: 'No', score: 3, pattern: 'No budget tracking' }]),
      q('overrun', 'How often do fixed-fee projects exceed planned hours?', [{ label: 'Rarely', score: 0 }, { label: 'Sometimes', score: 1, pattern: 'Fixed-fee overrun' }, { label: 'Often', score: 2, pattern: 'Fixed-fee overrun' }, { label: 'Always', score: 3, pattern: 'Fixed-fee overrun' }]),
      q('disputes', 'How often are invoices disputed over scope or revisions?', [{ label: 'Rarely', score: 0 }, { label: 'Sometimes', score: 1, pattern: 'Invoice disputes' }, { label: 'Often', score: 2, pattern: 'Invoice disputes' }, { label: 'Constantly', score: 3, pattern: 'Invoice disputes' }]),
    ],
  },
  {
    slug: 'delivery-deadline-risk',
    type: 'delivery-deadline-risk',
    name: 'Delivery & Deadline Risk Audit',
    short: 'Why deadlines slip and work gets redone.',
    headline: 'Find out why deadlines slip, work gets redone, and nobody knows what is blocked.',
    subheadline: 'Diagnose the handoffs, version-control gaps, approvals, and task chaos slowing your delivery.',
    cta: 'Diagnose my delivery bottlenecks',
    who: 'Agencies, engineering teams, consulting firms, and MSPs already convinced they have an operations problem.',
    diagnoses: ['Work assigned verbally or across chat', 'No single owner, due date, or dependency', 'Deliverables stored in multiple places', 'Teams working from outdated versions', 'Approval loops that stall progress'],
    receive: ['Delivery Risk Score', 'Top three workflow breakdowns', 'Estimated rework hours per month', 'Delayed-deadline risk map', 'Delivery Control Agent blueprint'],
    minutes: 'About 3 minutes',
    accent: '#8FB8DC',
    avatar: '/agents/project-management.png',
    estimator: 'rework',
    agentName: 'Delivery Control Agent',
    agentRole: 'DELIVERY // VERSION + BLOCKERS',
    firstWorkflow: 'Creates a structured task record, assigns ownership, tracks dependencies, flags blocked work, and maintains one source of truth for deliverables.',
    paidNextStep: 'Delivery Control Sprint',
    resultLead: 'Your firm has a',
    questions: [
      q('tracking', 'Where are tasks tracked today?', [{ label: 'One system', score: 0 }, { label: 'Mostly one system', score: 1, pattern: 'Fragmented task tracking' }, { label: 'Chat plus files', score: 2, pattern: 'Fragmented task tracking' }, { label: 'Nowhere consistent', score: 3, pattern: 'Fragmented task tracking' }]),
      q('slippage', 'How often do deadlines slip?', [{ label: 'Rarely', score: 0 }, { label: 'Monthly', score: 1, pattern: 'Recurring slips' }, { label: 'Weekly', score: 2, pattern: 'Recurring slips' }, { label: 'Constantly', score: 3, pattern: 'Recurring slips' }]),
      q('cause', 'What most commonly causes a missed deadline?', [{ label: 'Client input', score: 1, pattern: 'Client input delays' }, { label: 'Internal review', score: 2, pattern: 'Approval stalls' }, { label: 'Version confusion', score: 3, pattern: 'Version confusion' }, { label: 'Unclear instructions', score: 3, pattern: 'Unclear instructions' }]),
      q('versions', 'How do staff know which document version is current?', [{ label: 'Version control', score: 0 }, { label: 'Naming convention', score: 1, pattern: 'Version risk' }, { label: 'Ask someone', score: 2, pattern: 'Version risk' }, { label: 'They guess', score: 3, pattern: 'Version risk' }]),
      q('rework', 'How often is work redone because instructions were unclear?', [{ label: 'Rarely', score: 0 }, { label: 'Sometimes', score: 1, pattern: 'Instruction rework' }, { label: 'Often', score: 2, pattern: 'Instruction rework' }, { label: 'Constantly', score: 3, pattern: 'Instruction rework' }]),
      q('status-owner', 'Who is responsible for status updates?', [{ label: 'A PM with a system', score: 0 }, { label: 'A PM, manually', score: 1, pattern: 'Manual status assembly' }, { label: 'Everyone', score: 2, pattern: 'Manual status assembly' }, { label: 'Nobody', score: 3, pattern: 'Manual status assembly' }]),
      q('blocked-visibility', 'Can leadership see blocked work in real time?', [{ label: 'Yes', score: 0 }, { label: 'Weekly', score: 1, pattern: 'Late blocker discovery' }, { label: 'On request', score: 2, pattern: 'Late blocker discovery' }, { label: 'No', score: 3, pattern: 'Late blocker discovery' }]),
      q('key-person', 'What happens when a key person is unavailable?', [{ label: 'Documented backup', score: 0 }, { label: 'Someone covers', score: 1, pattern: 'Key-person dependency' }, { label: 'Work stalls', score: 2, pattern: 'Key-person dependency' }, { label: 'It becomes a crisis', score: 3, pattern: 'Key-person dependency' }]),
    ],
  },
]

export function getRevenueAudit(slug: string) {
  return REVENUE_AUDITS.find((audit) => audit.slug === slug)
}
