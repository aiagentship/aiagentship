import { INDUSTRIES } from '@/lib/industries'
import { harnessNameFor } from '@/lib/industries/types'

export type WorkflowPath = 'Internal App' | 'External App'
export type DeliveryModule = 'Onboarding' | 'Delivery' | 'Handoff'
export type WorkflowMode = 'Onboarding' | 'Delivery'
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
  module: DeliveryModule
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
  'accounting-tax-audit': 'client document collection, K-1 and statement intake, workpaper filing, tie-outs and version control',
  'consulting-advisory': 'RFP and proposal documents, SOW versions, client intake files and scoping evidence',
  'digital-creative-agencies': 'creative briefs, SOW and change-order files, asset folders, revision versions and approvals',
  manufacturing: 'BOM revisions, supplier certificates, quality documents and spec versions',
  agritech: 'origin certificates, inspection files, shipment documents and batch records',
  'legal-compliance': 'matter intake, conflict checks, contract versions, correspondence files and retention',
  'recruitment-talent-networks': 'candidate CVs, credential files, right-to-work documents and placement packs',
  'it-services-msps': 'client asset documents, onboarding files, SOP versions and ticket evidence',
  'bpo-back-office-operations': 'client document batches, QA samples, exception logs and SLA evidence',
  'fractional-service-firms': 'client financial document intake, statement and ops files, engagement document versions',
  'boutique-life-sciences': 'regulatory dossier versions, 500-page submission files and audit-ready citations',
  'engineering-architecture-environmental': 'RFIs, submittals, drawing revisions, change-order files and project evidence',
  'gtm-growth-revops-agencies': 'campaign briefs, SOW and change-order files, creative versions and client approval records',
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
    path: 'Internal App',
    title: 'Client Request & Document Intake',
    pillar: 'Agent Factory & Harness',
    outcome: (firm, harness, focus) =>
      `Capture every client request and inbound file at ${firm} into one tracked item with an owner, a deadline, a client folder and a document checklist, so nothing starts in a side channel and ${focus} stops compounding.`,
    trigger: 'A client email, Slack message, call note or portal upload arrives.',
    agents: ['Intake agent', 'Document triage agent', 'Task router'],
    brain: ['Engagement letters', 'Client contacts and aliases', 'File conventions and service catalog'],
    docHints: ['Inbound client messages and files', 'Call transcripts'],
  },
  {
    key: 'missing-input-recovery',
    path: 'Internal App',
    title: 'Missing Client Document Recovery',
    pillar: 'Agent Factory & Harness',
    outcome: (firm, harness, focus) =>
      `Chase the documents, approvals and credentials that stall client work at ${firm}, using ${harness} to keep one missing-item list per engagement, draft the follow-ups and escalate, unblocking ${focus}.`,
    trigger: 'An engagement is waiting on client documents or internal approvals.',
    agents: ['Client-input recovery agent', 'Document triage agent', 'Escalation agent'],
    brain: ['Work-type document checklists', 'Client profiles', 'Prior request threads'],
    docHints: ['Missing-document threads', 'Approval records', 'Intake checklists'],
  },
  {
    key: 'scope-change-capture',
    path: 'Internal App',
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
    key: 'document-version-control',
    path: 'Internal App',
    title: 'Document Version Control & Approval',
    pillar: 'Agent Factory & Harness',
    outcome: (firm, harness, focus) =>
      `Keep one current version of every client document at ${firm} with an owner, a change summary and an approval trail inside ${harness}, so no one works from a stale file or recycles an old clause while addressing ${focus}.`,
    trigger: 'A document is edited, shared with a client or sent for review.',
    agents: ['Version-control agent', 'Change summarizer', 'Approval router'],
    brain: ['Document registry', 'Approval matrix', 'Template versions and clauses'],
    docHints: ['Drafts and final documents', 'Redlines and comments', 'Client approvals'],
  },
  {
    key: 'billing-evidence',
    path: 'Internal App',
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
    key: 'document-intake-triage',
    path: 'Internal App',
    title: 'Document Intake Triage & Indexing',
    pillar: 'Agentic Document Processing',
    outcome: (firm, harness, focus) =>
      `Every inbound client document at ${firm} is classified, named to your file convention, tagged by client and matter and routed to the right folder and owner, so ${focus} never waits in an inbox or a downloads folder.`,
    trigger: 'A client document arrives by email, portal, shared drive or chat.',
    agents: ['Intake triage agent', 'File-naming agent', 'Document router'],
    brain: ['File naming and folder conventions', 'Client and matter index', 'Document type schemas'],
    docHints: ['Inbound PDFs, scans and attachments', 'Client emails', 'Portal uploads'],
  },
  {
    key: 'cash-velocity',
    path: 'Internal App',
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
    key: 'document-retrieval-dossier',
    path: 'Internal App',
    title: 'Client Document Request & Retrieval',
    pillar: 'Agentic Document Processing',
    outcome: (firm, harness, focus) =>
      `Answer client, auditor and colleague document requests at ${firm} by retrieving the right files and cited fields from one document registry inside ${harness}, and assembling a client-ready dossier instead of searching shared drives for ${focus}.`,
    trigger: 'A client, auditor or colleague asks for documents, evidence or status.',
    agents: ['Retrieval agent', 'Citation checker', 'Dossier assembler'],
    brain: ['Document registry', 'Client history', 'Access permissions and retention rules'],
    docHints: ['Document requests', 'Document index', 'Prior dossiers and evidence packs'],
  },
  {
    key: 'file-organization',
    path: 'Internal App',
    title: 'Matter & Client File Organization',
    pillar: 'Company Brain',
    outcome: (firm, harness, focus) =>
      `Organize files at ${firm} into a consistent client-and-matter folder structure with naming rules, versions and permissions, and keep a document registry agents can retrieve from, fixing ${focus} at the source.`,
    trigger: 'A new client or matter opens, or a shared drive audit runs.',
    agents: ['File organization agent', 'Naming convention checker', 'Permission auditor'],
    brain: ['Folder taxonomy', 'Naming conventions', 'Retention and permission rules'],
    docHints: ['Shared drive folders', 'Matter files', 'DMS exports'],
  },
  {
    key: 'document-tieout',
    path: 'Internal App',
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
    path: 'Internal App',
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
    path: 'Internal App',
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
    path: 'External App',
    title: 'Document Intake Department as a Service',
    pillar: 'Agent Factory & Harness',
    outcome: (firm, harness, focus) =>
      `Operate document intake for ${firm}: classify requests and files, open records, name and file documents, collect missing inputs and hand complete work to delivery, all on one governed Company Brain.`,
    trigger: 'Always-on document intake operation.',
    agents: ['Intake agent', 'Document triage agent', 'File-naming agent'],
    brain: ['Engagement terms', 'Intake and document checklists', 'Client profiles and file conventions'],
    docHints: ['Inbound requests', 'Client files and uploads'],
  },
  {
    key: 'delivery-department',
    path: 'External App',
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
    path: 'External App',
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
    path: 'External App',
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
    path: 'External App',
    title: 'Company Brain & Document Registry Department',
    pillar: 'Company Brain',
    outcome: (firm, harness, focus) =>
      `Keep ${firm}'s Company Brain and document registry current: ingest new SOPs, transcripts and templates, version every change, enforce permissions and retire stale files.`,
    trigger: 'Weekly knowledge and document registry review.',
    agents: ['Knowledge keeper', 'Document registry updater', 'Permission auditor'],
    brain: ['Company Brain itself', 'Document registry', 'Permission matrix'],
    docHints: ['SOPs', 'Transcripts', 'Templates', 'Document registry exports'],
  },
  {
    key: 'client-success',
    path: 'External App',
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
    path: 'External App',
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
    path: 'External App',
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
  { mode: 'Onboarding', note: 'Delivered as the 5-Day AI-Native Service Firm Sprint inside the firm.' },
  { mode: 'Delivery', note: 'Operated monthly by the AI Agentship delivery team.' },
]

const MODULE_BY_ARCHETYPE: Record<string, DeliveryModule> = {
  'request-to-tracked-work': 'Onboarding',
  'missing-input-recovery': 'Onboarding',
  'intake-department': 'Onboarding',
  'scope-change-capture': 'Delivery',
  'document-version-control': 'Delivery',
  'approval-bottleneck': 'Delivery',
  'deadline-risk': 'Delivery',
  'document-tieout': 'Delivery',
  'delivery-department': 'Delivery',
  'quality-department': 'Delivery',
  'knowledge-department': 'Delivery',
  'client-success': 'Delivery',
  'document-processing': 'Delivery',
  'reporting-department': 'Delivery',
  'billing-evidence': 'Handoff',
  'document-intake-triage': 'Onboarding',
  'cash-velocity': 'Handoff',
  'document-retrieval-dossier': 'Handoff',
  'file-organization': 'Onboarding',
  'finance-department': 'Handoff',
}

const splitInputs = (input: string): string[] =>
  input
    .split(/[;,]/)
    .map((item) => item.trim())
    .filter(Boolean)
    .slice(0, 6)

const build = (vertical: CatalogVertical, archetype: Archetype, mode: WorkflowMode): IcpWorkflow => {
  const harness = vertical.harnessName
  const focus = FOCUS[vertical.slug] ?? 'client documents, files and approvals that stall or get lost'
  return {
    slug: `${vertical.slug}-${archetype.key}-${mode.toLowerCase()}`,
    title: archetype.title,
    icp: vertical.slug,
    icpName: vertical.name,
    path: archetype.path,
    module: MODULE_BY_ARCHETYPE[archetype.key] ?? 'Delivery',
    mode,
    pillar: archetype.pillar,
    harness,
    outcome: archetype.outcome(vertical.name, harness, focus),
    trigger: archetype.trigger,
    brain: archetype.brain,
    agents: archetype.agents,
    documents: [...new Set([...archetype.docHints, ...splitInputs(vertical.workflowInput)])].slice(0, 6),
    checks: vertical.checks,
    approval: 'Slack or Telegram Approve / Edit / Reject before a document leaves the firm or changes a client file.',
    kpi:
      archetype.path === 'Internal App'
        ? 'Documents processed, citation accuracy, time to filed, approval latency, cost per document'
        : 'Cycle time, exception rate, approval latency, client response time, cost per document',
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
export const CATALOG_PATHS: WorkflowPath[] = ['Internal App', 'External App']
export const CATALOG_MODULES: DeliveryModule[] = ['Onboarding', 'Delivery', 'Handoff']
export const CATALOG_MODES: WorkflowMode[] = ['Onboarding', 'Delivery']
export const CATALOG_PILLARS: CatalogPillar[] = [
  'Company Brain',
  'Agent Factory & Harness',
  'Agentic Document Processing',
]

export const VERTICAL_INDEX = VERTICALS.map(({ slug, name, href }) => ({ slug, name, href }))
export const ARCHETYPE_INDEX = ARCHETYPES.map(({ key, path, title, pillar }) => ({
  key,
  path,
  module: MODULE_BY_ARCHETYPE[key] ?? 'Delivery',
  title,
  pillar,
}))
