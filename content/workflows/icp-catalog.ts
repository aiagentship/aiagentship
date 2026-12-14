import { INDUSTRIES } from '@/lib/industries'
import { harnessNameFor } from '@/lib/industries/types'

export type WorkflowPath = 'RECOVER' | 'DELIVER'
export type WorkflowMode = 'Sprint' | 'Desk'
export type CatalogPillar =
  | 'Company Brain'
  | 'Agent Factory & Harness'
  | 'Agentic Document Processing'

export type IcpWorkflow = {
  slug: string
  title: string
  icp: string
  icpName: string
  path: WorkflowPath
  mode: WorkflowMode
  pillar: CatalogPillar
  harness: string
  outcome: string
  trigger: string
  brain: string[]
  agents: string[]
  documents: string[]
  checks: string[]
  approval: string
  kpi: string
}

export type CatalogVertical = {
  slug: string
  name: string
  href: string
  harnessName: string
  workflowInput: string
  checks: string[]
}

const CORE_VERTICALS: CatalogVertical[] = INDUSTRIES.map((icp) => ({
  slug: icp.slug,
  name: icp.name,
  href: `/who-we-serve/${icp.slug}`,
  harnessName: icp.harnessName ?? harnessNameFor(icp.slug),
  workflowInput: icp.workflow.input,
  checks: icp.discrepancies.filter((item): item is string => Boolean(item)),
}))

const EXTRA_VERTICALS: CatalogVertical[] = [
  {
    slug: 'fractional-service-firms',
    name: 'Fractional Service Firms',
    href: '/who-we-serve/accounting-tax-audit',
    harnessName: 'The Fractional Advisory Harness',
    workflowInput:
      'Advisory engagement letters, client financial and ops documents, retainer statements, WIP reports',
    checks: [
      'Advisory hours delivered must map to retainer or project billing lines.',
      'Client documents requested must be received before work starts.',
      'Retainer draw must not exceed the monthly minimum.',
      'WIP over 60 days must be escalated or written off with approval.',
    ],
  },
  {
    slug: 'boutique-life-sciences',
    name: 'Boutique Life-Sciences, Regulatory & Clinical Consultancies',
    href: '/who-we-serve/biotech-healthcare',
    harnessName: 'The Regulatory Dossier Harness',
    workflowInput:
      'Dossiers, protocols, consent forms, regulatory submissions, site binders, 500-page source documents',
    checks: [
      'Every dossier change must cite the source section and version.',
      'Consent dates must precede every study procedure.',
      'Submission section lists must match the required structure.',
      'Credential and training records must be current at the visit date.',
    ],
  },
  {
    slug: 'engineering-architecture-environmental',
    name: 'Engineering, Architecture & Environmental Consultancies',
    href: '/who-we-serve/architecture-engineering-infrastructure',
    harnessName: 'The Project Delivery Harness',
    workflowInput:
      'Drawings, specifications, RFIs, submittals, permits, change orders, milestone schedules',
    checks: [
      'Every sheet in an issue set must be the latest revision.',
      'Every RFI response must cite the drawing, spec or code clause.',
      'Every change order must have an approval before billing.',
      'Permit conditions must have an owner and a due date.',
    ],
  },
  {
    slug: 'gtm-growth-revops-agencies',
    name: 'GTM, Growth and RevOps Agencies',
    href: '/who-we-serve/digital-creative-agencies',
    harnessName: 'The GTM Scope Harness',
    workflowInput:
      'Signed SOWs, campaign briefs, Slack threads, ad platform exports, retainer terms, stack subscriptions',
    checks: [
      'Every deliverable must map to a SOW line or an approved change order.',
      'Revision rounds beyond the contract must raise a change order.',
      'Campaign and stack iterations must have a billing line.',
      'Pass-through spend must equal platform invoices.',
    ],
  },
]

export const VERTICALS: CatalogVertical[] = [...CORE_VERTICALS, ...EXTRA_VERTICALS]

const FOCUS: Record<string, string> = {
  'accounting-tax-audit': 'unbilled advisory scope, stalled K-1 and client-document intake, WIP write-offs',
  'pe-vc-deal-teams': 'revenue and ownership discrepancies buried in the data room',
  'ma-corporate-dev': 'change-of-control, assignment and IP clauses missed before signing',
  'commercial-insurance': 'coverage gaps and deductible mismatches before renewal',
  'logistics-freight': 'weight, value and HS-code mismatches that cause port holds',
  'consulting-advisory': 'RFP requirements missed and stale rates in the SOW',
  'b2b-sales-revops': 'contradictory RFP answers and unsupported security claims',
  'digital-creative-agencies': 'Slack scope creep against signed SOWs',
  'construction-real-estate': 'unleveled bids, unapproved change orders, missed lease escalations',
  'biotech-healthcare': 'protocol deviations, consent gaps and dossier revision loops',
  manufacturing: 'BOM revision mismatches and missing supplier certificates',
  'automotive-supply-chain': 'PPAP gaps, stale certificates and capability shortfalls',
  'defense-tech': 'missed certifications and non-compliant FAR/DFARS clauses',
  agritech: 'certificate, origin and quantity mismatches before shipment',
  'natural-resources-mining': 'estimate inconsistencies, expired permits and conflicting claims',
  'legal-compliance': 'obligations lost after signature and deadlines tracked by hand',
  'recruitment-talent-networks': 'duplicate candidates, unverified credentials and slow dossiers',
  'energy-utilities': 'PPA term conflicts and interconnection deadlines buried in studies',
  'wealth-management-family-offices': 'K-1 breaks, capital-call deadlines and trust-deed obligations',
  'mortgage-lenders-title-companies': 'income-calculation rework, missing title endorsements and CD errors',
  'clinical-research-organizations': 'eTMF gaps and expiring site credentials',
  'architecture-engineering-infrastructure': 'stale sheets, RFI backlog and unbilled change orders',
  'export-import-customs-trade-compliance': 'origin, quantity and endorsement mismatches before filing',
  'government-contractors-grant-funded-research': 'unallowable costs and missed grant conditions',
  'it-services-msps': 'requests outside the PSA, late SLA discovery and unbilled changes',
  'bpo-back-office-operations': 'rework, thin QA sampling and unbilled scope changes',
  'fractional-service-firms': 'unbilled advisory scope, stalled client financial/ops document intake, retainer overages and WIP write-offs',
  'boutique-life-sciences': 'FDA/EMA dossier revision loops, 500-page document processing, audit-ready citations',
  'engineering-architecture-environmental': 'unbilled change orders, delayed milestone approvals',
  'gtm-growth-revops-agencies': 'Slack scope creep against signed SOWs, unbilled campaign/stack iterations',
}

type Archetype = {
  key: string
  path: WorkflowPath
  title: string
  pillar: CatalogPillar
  outcome: (firm: string, harness: string, focus: string) => string
  trigger: string
  agents: string[]
  brain: string[]
  docHints: string[]
}

const ARCHETYPES: Archetype[] = [
  {
    key: 'request-to-tracked-work',
    path: 'RECOVER',
    title: 'Client Request to Tracked Work',
    pillar: 'Agent Factory & Harness',
    outcome: (firm, harness, focus) =>
      `Capture every client request at ${firm} into one tracked item with an owner, a deadline and a billing line, so nothing starts in a side channel and ${focus} stops compounding.`,
    trigger: 'A client email, Slack message, call note or portal upload arrives.',
    agents: ['Intake agent', 'Task router', 'Billing-line tagger'],
    brain: ['Engagement letters', 'Client contacts and aliases', 'Service catalog and rate card'],
    docHints: ['Inbound client messages', 'Call transcripts'],
  },
  {
    key: 'missing-input-recovery',
    path: 'RECOVER',
    title: 'Missing Client Input Recovery',
    pillar: 'Agent Factory & Harness',
    outcome: (firm, harness, focus) =>
      `Chase the documents, approvals and credentials that stall work at ${firm}, using ${harness} to keep one missing-item list per engagement and an escalation ladder that addresses ${focus}.`,
    trigger: 'An engagement is waiting on client inputs or internal approvals.',
    agents: ['Client-input recovery agent', 'Document triage agent', 'Escalation agent'],
    brain: ['Work-type checklists', 'Client profiles', 'Prior request threads'],
    docHints: ['Missing-document threads', 'Approval records'],
  },
  {
    key: 'scope-change-capture',
    path: 'RECOVER',
    title: 'Scope Change Detection & Change Order',
    pillar: 'Agent Factory & Harness',
    outcome: (firm, harness, focus) =>
      `Detect out-of-scope work at ${firm} against the signed SOW, price it from the live rate card, and draft the change order before the extra work is absorbed, targeting ${focus}.`,
    trigger: 'A new request, revision round or deliverable does not match the SOW.',
    agents: ['Scope-guard agent', 'Change-order drafter', 'Rate-card guardian'],
    brain: ['Signed SOWs', 'Rate card and discount rules', 'Approved change orders'],
    docHints: ['SOWs and amendments', 'Revision requests'],
  },
  {
    key: 'unlogged-hours-recovery',
    path: 'RECOVER',
    title: 'Unlogged & Unapproved Hours Recovery',
    pillar: 'Agent Factory & Harness',
    outcome: (firm, harness, focus) =>
      `Find work that was done but never logged or approved at ${firm}, using ${harness} to reconcile time entries against delivered artifacts and recover the hours behind ${focus}.`,
    trigger: 'Weekly time reconciliation or month-end close.',
    agents: ['Time-recovery agent', 'Approval agent', 'Realization analyst'],
    brain: ['Time and billing exports', 'Deliverable records', 'Approval policy'],
    docHints: ['Timesheets', 'Delivered files'],
  },
  {
    key: 'billing-evidence',
    path: 'RECOVER',
    title: 'Billing Evidence Assembly',
    pillar: 'Agent Factory & Harness',
    outcome: (firm, harness, focus) =>
      `Assemble invoice-ready evidence at ${firm} from delivery records, approvals and documents, so every line traces to work performed and ${focus} does not become a write-off.`,
    trigger: 'A milestone, close or billing cycle completes.',
    agents: ['Billing-evidence agent', 'Tie-out agent', 'Partner approval agent'],
    brain: ['Engagement fee terms', 'Delivered artifacts', 'Approval trail'],
    docHints: ['Delivery records', 'Invoices and statements'],
  },
  {
    key: 'invoice-error-recovery',
    path: 'RECOVER',
    title: 'Invoice Error & Rework Recovery',
    pillar: 'Agentic Document Processing',
    outcome: (firm, harness, focus) =>
      `Catch invoice errors at ${firm} before the client rejects them: line-item math, rate checks, period overlap and missing support, all verified with source-page proof inside ${harness}.`,
    trigger: 'An invoice draft is ready or a client disputes an invoice.',
    agents: ['Invoice checker', 'Exception reviewer', 'Credit-note drafter'],
    brain: ['Billing rules', 'Rate card', 'Prior invoices'],
    docHints: ['Invoice drafts', 'Client remittances'],
  },
  {
    key: 'cash-velocity',
    path: 'RECOVER',
    title: 'Cash Velocity & Collections',
    pillar: 'Agent Factory & Harness',
    outcome: (firm, harness, focus) =>
      `Follow up on aging invoices at ${firm} with engagement and delivery context, draft every message for approval, and shorten the cash gap behind ${focus}.`,
    trigger: 'An invoice passes its aging threshold.',
    agents: ['Collections agent', 'AR reporting agent', 'Partner escalation agent'],
    brain: ['Payment terms', 'Client history', 'Dispute notes'],
    docHints: ['AR aging', 'Invoice evidence packs'],
  },
  {
    key: 'wip-writeoff',
    path: 'RECOVER',
    title: 'WIP & Write-Off Recovery',
    pillar: 'Agent Factory & Harness',
    outcome: (firm, harness, focus) =>
      `Surface WIP at ${firm} that is heading for a write-off, explain why, and route the decision early, attacking ${focus} before the month closes.`,
    trigger: 'Weekly WIP review or month-end.',
    agents: ['WIP analyst', 'Margin-risk agent', 'Partner escalation agent'],
    brain: ['Fee budgets', 'Realized vs booked hours', 'Write-off policy'],
    docHints: ['WIP reports', 'Engagement budgets'],
  },
  {
    key: 'rate-drift',
    path: 'RECOVER',
    title: 'Rate Card Drift & Discount Approval',
    pillar: 'Company Brain',
    outcome: (firm, harness, focus) =>
      `Catch stale rates and unapproved discounts at ${firm} against one live rate card, with the approval trail ${harness} requires, so pricing stays consistent.`,
    trigger: 'A quote, SOW or invoice is priced.',
    agents: ['Rate-card guardian', 'Discount approver', 'Billing agent'],
    brain: ['Current rate card', 'Approved discount matrix', 'Client pricing terms'],
    docHints: ['Quotes', 'SOWs', 'Invoices'],
  },
  {
    key: 'document-tieout',
    path: 'RECOVER',
    title: 'Document Tie-Out & Exception Detection',
    pillar: 'Agentic Document Processing',
    outcome: (firm, harness, focus) =>
      `Reconcile the documents behind ${focus} at ${firm} and flag exceptions with bounding-box citations before a human reviewer spends the hours.`,
    trigger: 'A document batch arrives for review.',
    agents: ['ADP tie-out agent', 'Exception reviewer', 'Workpaper drafter'],
    brain: ['Reconciliation rules', 'Prior workpapers', 'Client mappings'],
    docHints: ['PDFs, scans and spreadsheets', 'Statements and registers'],
  },
  {
    key: 'approval-bottleneck',
    path: 'RECOVER',
    title: 'Approval Bottleneck Recovery',
    pillar: 'Agent Factory & Harness',
    outcome: (firm, harness, focus) =>
      `Find approvals stuck in inboxes at ${firm}, summarize each with evidence, and route it to the right human in Slack or Telegram so ${focus} does not wait on a queue.`,
    trigger: 'An approval is older than its SLA.',
    agents: ['Approval router', 'Escalation agent', 'Evidence summarizer'],
    brain: ['Approval matrix', 'Delegation rules', 'SLA policy'],
    docHints: ['Pending approvals', 'Inbox threads'],
  },
  {
    key: 'deadline-risk',
    path: 'RECOVER',
    title: 'Deadline Risk Detection',
    pillar: 'Agent Factory & Harness',
    outcome: (firm, harness, focus) =>
      `Find slipping milestones at ${firm} before they slip, by reconciling plans, dependencies and open items, then escalating with a cited risk note.`,
    trigger: 'Daily or weekly delivery review.',
    agents: ['Deadline watcher', 'Dependency checker', 'Escalation agent'],
    brain: ['Engagement timelines', 'Filing and contractual dates', 'Open-item log'],
    docHints: ['Project plans', 'Calendar and docket data'],
  },
  {
    key: 'intake-department',
    path: 'DELIVER',
    title: 'Intake Department as a Service',
    pillar: 'Agent Factory & Harness',
    outcome: (firm, harness, focus) =>
      `Operate intake for ${firm}: classify requests, open records, collect missing inputs and hand complete work to delivery, all on one governed Company Brain.`,
    trigger: 'Always-on department operation.',
    agents: ['Intake agent', 'Document triage agent', 'Client request agent'],
    brain: ['Engagement terms', 'Intake checklists', 'Client profiles'],
    docHints: ['Inbound requests', 'Client files'],
  },
  {
    key: 'delivery-department',
    path: 'DELIVER',
    title: 'Delivery Department as a Service',
    pillar: 'Agent Factory & Harness',
    outcome: (firm, harness, focus) =>
      `Run ${firm}'s core delivery work with domain-trained agents that execute the repeatable steps, self-check, and hand a verified draft to a human owner.`,
    trigger: 'Always-on department operation.',
    agents: ['Delivery agent', 'Workpaper drafter', 'Reviewer QA agent'],
    brain: ['Firm frameworks', 'Prior deliverables', 'Quality standards'],
    docHints: ['Working documents', 'Client source files'],
  },
  {
    key: 'quality-department',
    path: 'DELIVER',
    title: 'Quality & Review Department',
    pillar: 'Agent Factory & Harness',
    outcome: (firm, harness, focus) =>
      `Run QA for ${firm}: check totals, citations, duplicates and missing support before anything reaches a client, and score each agent run against the golden set.`,
    trigger: 'Before any client-facing output.',
    agents: ['QA agent', 'Citation verifier', 'Review coordinator'],
    brain: ['QA rubrics', 'Golden evaluation sets', 'Firm style guide'],
    docHints: ['Draft deliverables', 'Checklists'],
  },
  {
    key: 'finance-department',
    path: 'DELIVER',
    title: 'Finance Department: Billing & Collections',
    pillar: 'Agent Factory & Harness',
    outcome: (firm, harness, focus) =>
      `Run billing and collections for ${firm} from delivery evidence: draft invoices, reconcile retainers, chase AR, and report cash weekly with human approval.`,
    trigger: 'Billing cycle.',
    agents: ['Billing agent', 'Collections agent', 'Cash reporter'],
    brain: ['Fee terms', 'Rate card', 'AR policy'],
    docHints: ['Invoices', 'Remittances'],
  },
  {
    key: 'knowledge-department',
    path: 'DELIVER',
    title: 'Company Brain Department',
    pillar: 'Company Brain',
    outcome: (firm, harness, focus) =>
      `Keep ${firm}'s Company Brain current: ingest new SOPs and transcripts, version every change, enforce department permissions, and retire stale knowledge.`,
    trigger: 'Weekly knowledge review.',
    agents: ['Knowledge keeper', 'SOP updater', 'Permission auditor'],
    brain: ['Company Brain itself', 'Document registry', 'Permission matrix'],
    docHints: ['SOPs', 'Transcripts', 'Templates'],
  },
  {
    key: 'client-success',
    path: 'DELIVER',
    title: 'Client Success & Renewals',
    pillar: 'Agent Factory & Harness',
    outcome: (firm, harness, focus) =>
      `Run status reporting, approval requests and renewal prep for ${firm}, with cited numbers and a next action on every client.`,
    trigger: 'Weekly client cadence or renewal window.',
    agents: ['Status reporter', 'Renewal agent', 'Feedback collector'],
    brain: ['Client plans', 'Contract terms', 'Satisfaction notes'],
    docHints: ['Status reports', 'Contracts'],
  },
  {
    key: 'document-processing',
    path: 'DELIVER',
    title: 'Agentic Document Processing Department',
    pillar: 'Agentic Document Processing',
    outcome: (firm, harness, focus) =>
      `Run document processing for ${firm}: parse messy PDFs and tables, extract fields with source coordinates, cross-check against the ledger or register, and route exceptions.`,
    trigger: 'Document batch arrival.',
    agents: ['Document parser', 'Verification agent', 'Exception router'],
    brain: ['Document schemas', 'Validation rules', 'Prior extractions'],
    docHints: ['PDFs, scans, tables', 'Contracts and statements'],
  },
  {
    key: 'reporting-department',
    path: 'DELIVER',
    title: 'Monthly Client Reporting',
    pillar: 'Agent Factory & Harness',
    outcome: (firm, harness, focus) =>
      `Produce ${firm}'s monthly client report with cited numbers, delivered work, exceptions and next actions, assembled from the harness audit trail rather than memory.`,
    trigger: 'Month end.',
    agents: ['Reporting agent', 'Data checker', 'Client sender (approval)'],
    brain: ['Report templates', 'KPI definitions', 'Client preferences'],
    docHints: ['Ledger and task exports', 'Prior reports'],
  },
]

const MODES: { mode: WorkflowMode; note: string }[] = [
  { mode: 'Sprint', note: 'Deployed as a two-week sprint inside the firm.' },
  { mode: 'Desk', note: 'Operated monthly by the AI Agentship Desk.' },
]

const splitInputs = (input: string): string[] =>
  input
    .split(/[;,]/)
    .map((item) => item.trim())
    .filter(Boolean)
    .slice(0, 6)

const build = (vertical: CatalogVertical, archetype: Archetype, mode: WorkflowMode): IcpWorkflow => {
  const harness = vertical.harnessName
  const focus = FOCUS[vertical.slug] ?? 'work delivered but never billed'
  return {
    slug: `${vertical.slug}-${archetype.key}-${mode.toLowerCase()}`,
    title: archetype.title,
    icp: vertical.slug,
    icpName: vertical.name,
    path: archetype.path,
    mode,
    pillar: archetype.pillar,
    harness,
    outcome: archetype.outcome(vertical.name, harness, focus),
    trigger: archetype.trigger,
    brain: archetype.brain,
    agents: archetype.agents,
    documents: [...new Set([...archetype.docHints, ...splitInputs(vertical.workflowInput)])].slice(0, 6),
    checks: vertical.checks,
    approval: 'Slack or Telegram Approve / Edit / Reject before anything leaves the firm.',
    kpi:
      archetype.path === 'RECOVER'
        ? 'Recovered dollars, days to invoice, DSO, write-off percentage, cost per completed task'
        : 'Cost per completed task, cycle time, rework, approval latency, margin per client',
  }
}

export const ICP_WORKFLOWS: IcpWorkflow[] = VERTICALS.flatMap((vertical) =>
  ARCHETYPES.flatMap((archetype) => MODES.map(({ mode }) => build(vertical, archetype, mode))),
)

export const ICP_WORKFLOW_COUNT = ICP_WORKFLOWS.length
export const ICP_WORKFLOW_ICPS = [...new Set(ICP_WORKFLOWS.map((workflow) => workflow.icp))].map(
  (slug) => ({
    slug,
    name: ICP_WORKFLOWS.find((workflow) => workflow.icp === slug)?.icpName ?? slug,
    count: ICP_WORKFLOWS.filter((workflow) => workflow.icp === slug).length,
  }),
)
export const CATALOG_PATHS: WorkflowPath[] = ['RECOVER', 'DELIVER']
export const CATALOG_MODES: WorkflowMode[] = ['Sprint', 'Desk']
export const CATALOG_PILLARS: CatalogPillar[] = [
  'Company Brain',
  'Agent Factory & Harness',
  'Agentic Document Processing',
]

export const VERTICAL_INDEX = VERTICALS.map(({ slug, name, href }) => ({ slug, name, href }))
export const ARCHETYPE_INDEX = ARCHETYPES.map(({ key, path, title, pillar }) => ({
  key,
  path,
  title,
  pillar,
}))
