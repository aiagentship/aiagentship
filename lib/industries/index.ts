import type { IndustryVertical } from "./types.ts"
import { fallbackDeploymentPricingFor } from "./types.ts"
export { harnessNameFor, categoryFor, HARNESS_NAMES, REGULATED_SLUGS, fallbackDeploymentPricingFor, complexityFor, COMPLEXITY_GROUPS } from "./types.ts"
export type { IndustryCategory, ComplexityGroup } from "./types.ts"

export const INDUSTRIES: IndustryVertical[] = [
  {
    slug: "accounting-tax-audit",
    name: "Accounting, Tax & Audit Firms",
    harnessName: "The Close & Tie-Out Harness",
    category: "standard",
    heroSub:
      "Unbilled advisory scope, stalled K-1 and client-document intake, WIP write-offs. Turn the shoebox into audit-ready workpapers and recover the hours before review instead of after.",
    revenueEngine: "Fixed-fee monthly closes, tax returns, and audit engagements where firm profitability depends on senior-to-junior leverage and hitting strict filing deadlines without write-offs.",
    keyActivities: [
      "Chasing and collecting monthly bank statements, credit card PDFs, K-1s, W-2s, and payroll registers across hundreds of client entities.",
      "Reconciling ending cash balances and transaction line items against trial balance ledgers in Excel workpapers.",
      "Cross-checking vendor receipts and supporting schedules for audit readiness and tax compliance.",
    ],
    workflow: {
      input: "Client shoebox PDFs, scanned receipts, multi-bank statements, payroll registers, trial balances",
      extraction: "Ledger and transaction extraction with source coordinates",
      validation: "Automated ledger matching and missing receipt flagging",
      output: "Audit-ready Excel workpapers with source page links",
    },
    discrepancies: [
      "Payroll register totals must reconcile to the general ledger before close.",
      "Duplicate receipts are flagged when vendor, amount, and date repeat.",
      "Bank statement ending balances must tie to the trial balance.",
      "Invoice totals must equal the sum of line items.",
    ],
    deploymentPricing: {
      tier: 'Company Brain + Agentic Document Processing',
      price: 'See pricing',
      body: 'Start with the 5-Day AI-Native Service Firm Sprint, then scope the ADP Document Harness or a full Company Harness. 100% owned infrastructure, Slack & Telegram approval gates, and no forced migration.',
    },
    faqs: [
      {
        q: "How is our data protected?",
        a: "Documents are processed under a zero-data-retention (ZDR) policy; raw files are never stored or used for training. Extracted fields are encrypted at rest and in transit.",
      },
      {
        q: "Can we deploy in our own VPC?",
        a: "Yes. Private VPC deployment keeps all processing inside your network boundary, with no data leaving your environment.",
      },
      {
        q: "Which tools does it integrate with?",
        a: "It connects to general ledgers and document portals, and exports Excel workpapers with source page links.",
      },
    ],
  },
  {
    slug: "consulting-advisory",
    name: "Consulting & Advisory Firms",
    harnessName: "The RFP & Discovery Harness",
    category: "standard",
    heroSub:
      "Turn a lengthy RFP and discovery dump into a first-draft SOW before the deadline. Catch missed requirements, stale rates, and scope conflicts early.",
    revenueEngine: "High-margin advisory retainers and fixed-scope engagements where utilization rates suffer when senior partners spend unbillable hours on RFP responses and discovery prep.",
    keyActivities: [
      "Shredding 80+ page client RFPs into structured compliance matrices and mandatory response checklists.",
      "Synthesizing client discovery packets, historical reports, and interview notes into scoped SOWs and proposals.",
      "Cross-checking proposed project staffing and pricing against firm rate cards and past case studies.",
    ],
    workflow: {
      input: "RFPs, client discovery dumps, past proposals, rate cards",
      extraction: "Requirement, scope, and pricing extraction",
      validation: "Compliance matrix mapping and case-study matching",
      output: "First-draft SOW, pricing table, and scope risk brief",
    },
    discrepancies: [
      "Every RFP compliance requirement must be mapped to a proposal response.",
      "Rate cards must use current pricing before submission.",
      "Deliverable counts must agree across proposal drafts.",
      "Scope assumptions must be reconciled against the client brief.",
    ],
    deploymentPricing: {
      tier: 'Company Brain + Agentic Document Processing',
      price: 'See pricing',
      body: 'Start with the 5-Day AI-Native Service Firm Sprint, then scope the ADP Document Harness or a full Company Harness. 100% owned infrastructure, Slack & Telegram approval gates, and no forced migration.',
    },
    faqs: [
      {
        q: "How is our data protected?",
        a: "Documents are processed under a zero-data-retention (ZDR) policy; raw files are never stored or used for training. Extracted fields are encrypted at rest and in transit.",
      },
      {
        q: "Can we deploy in our own VPC?",
        a: "Yes. Private VPC deployment keeps all processing inside your network boundary, with no data leaving your environment.",
      },
      {
        q: "Which tools does it integrate with?",
        a: "It connects to proposal repositories and pricing sheets, and exports SOW drafts with compliance matrices.",
      },
    ],
  },
  {
    slug: "digital-creative-agencies",
    name: "Digital & Creative Agencies",
    harnessName: "The Client Intake & Scope Harness",
    category: "standard",
    heroSub:
      "Slack scope creep against signed SOWs. Catch it before it eats your margin, match deliverables to SOWs, and ship client reports on time.",
    revenueEngine: "Monthly retainers and campaign sprints where margins depend on fast client onboarding and preventing unbilled scope creep.",
    keyActivities: [
      "Collecting and verifying client onboarding questionnaires, brand guidelines, ad account exports, and creative briefs.",
      "Cross-checking incoming client revision requests and campaign briefs against signed SOW deliverable limits.",
      "Compiling multi-channel performance exports into client-ready monthly reporting decks.",
    ],
    workflow: {
      input: "Client briefs, brand guidelines, ad platform exports, SOWs",
      extraction: "Deliverable and metric extraction",
      validation: "Scope-creep detection and deliverable versus SOW matching",
      output: "Approved SOWs and client reports",
    },
    discrepancies: [
      "Deliverables in ad exports must match the SOW count.",
      "Unapproved change orders must be flagged before billing.",
      "Brand guideline conflicts must be caught before launch.",
      "Client report metrics must reconcile to platform exports.",
    ],
    deploymentPricing: {
      tier: 'Company Brain + Agentic Document Processing',
      price: 'See pricing',
      body: 'Start with the 5-Day AI-Native Service Firm Sprint, then scope the ADP Document Harness or a full Company Harness. 100% owned infrastructure, Slack & Telegram approval gates, and no forced migration.',
    },
    faqs: [
      {
        q: "How is our data protected?",
        a: "Documents are processed under a zero-data-retention (ZDR) policy; raw files are never stored or used for training. Extracted fields are encrypted at rest and in transit.",
      },
      {
        q: "Can we deploy in our own VPC?",
        a: "Yes. Private VPC deployment keeps all processing inside your network boundary, with no data leaving your environment.",
      },
      {
        q: "Which tools does it integrate with?",
        a: "It connects to ad platforms and project tools, and exports approved SOWs and client reports.",
      },
    ],
  },
  {
    slug: "legal-compliance",
    name: "Legal & Compliance Operations",
    harnessName: "The Contract & Matter Harness",
    category: "regulated",
    heroSub:
      "We install an owned AI contract and matter harness inside your DMS, Google Drive, and Slack in 5 days, auditing MSAs, extracting obligations, and compiling matter intake packets with clickable page-level proof.",
    revenueEngine: "Billable hours and fixed-fee matter engagements where realization rates and malpractice protection depend on fast contract turnaround and zero missed obligations.",
    keyActivities: [
      "Chasing clients and counterparties over email for signed agreements, corporate formation docs, KYC/AML records, missing exhibits.",
      "Cross-checking redlined MSAs, NDAs, vendor agreements against firm playbooks for non-standard liability caps, indemnification, termination clauses.",
      "Extracting key dates, renewal windows, obligations from legacy contracts into structured Excel/DMS matter trackers.",
    ],
    workflow: {
      input: "Redlined MSAs, NDAs, KYC/AML records, corporate formation docs, leases, matter intake",
      extraction: "Multi-model vision extraction of clauses, dates, parties, obligations",
      validation: "Audit MSAs vs hidden amendments, flag deviations from fallback clauses, verify KYC/AML",
      output: "Verified Contract Variance & Obligation Matrix (.xlsx/Google Sheets/DMS) with clickable bounding-box citations",
    },
    discrepancies: [
      "Hidden amendments vs liability caps.",
      "Non-standard indemnification/termination vs playbook.",
      "KYC/AML missing pages or expired.",
      "Key dates vs across exhibits.",
    ],
    deploymentPricing: {
      tier: 'Company Brain + Agentic Document Processing',
      price: 'See pricing',
      body: 'Start with the 5-Day AI-Native Service Firm Sprint, then scope the ADP Document Harness or a full Company Harness. 100% owned infrastructure, Slack & Telegram approval gates. Private VPC deployment available inside your own AWS/Azure/GCP VPC with zero external data movement.',
    },
    faqs: [
      {
        q: "How is our data protected?",
        a: "Documents are processed under a zero-data-retention (ZDR) policy; raw files are never stored or used for training. Extracted fields are encrypted at rest and in transit, with regulated deployments available in a private environment.",
      },
      {
        q: "Can we deploy in our own VPC?",
        a: "Yes. Private VPC deployment keeps all processing inside your network boundary, with no data leaving your environment and zero external data movement.",
      },
      {
        q: "Which tools does it integrate with?",
        a: "It connects to your DMS (iManage, NetDocuments, SharePoint, Google Drive) and Slack, and exports the Verified Contract Variance & Obligation Matrix as .xlsx/Google Sheets with DMS sync and clickable page-level citations.",
      },
    ],
  },
  {
    slug: "recruitment-talent-networks",
    name: "Recruitment Agencies & Talent Networks",
    harnessName: "The Candidate & Placement Harness",
    category: "standard",
    heroSub:
      "We install an owned AI talent pipeline inside your ATS, Google Drive, and Slack in 5 days, parsing messy CVs, verifying credentials, and generating client-ready candidate dossiers automatically.",
    revenueEngine: "Placement fees and contractor markups where speed-to-submit wins exclusive requisitions and rapid credential verification prevents delayed start dates.",
    keyActivities: [
      "Manually re-keying unstructured PDF resumes, portfolios, work histories into ATS/CRM and standardized templates.",
      "Chasing candidates for right-to-work IDs, background checks, tax forms, certifications.",
      "Cross-checking credentials and rate cards against client MSAs and requisitions.",
    ],
    workflow: {
      input: "PDF resumes, portfolios, work histories, right-to-work certs, tax forms, MSAs",
      extraction: "Parse messy CVs",
      validation: "Validate certs and expiration, flag gaps vs requirements, verify onboarding",
      output: "Standardized Client Submission Dossier and Verified ATS/Spreadsheet Placement Tracker",
    },
    discrepancies: [
      "Expired or missing certs.",
      "Claims vs verified credentials.",
      "Rate cards vs MSA.",
      "Right-to-work or tax incomplete.",
    ],
    deploymentPricing: {
      tier: 'Company Brain + Agentic Document Processing',
      price: 'See pricing',
      body: 'Start with the 5-Day AI-Native Service Firm Sprint, then scope the ADP Document Harness or a full Company Harness. 100% owned infrastructure, Slack & Telegram approval gates. Private VPC deployment available inside your own AWS/Azure/GCP VPC with zero external data movement.',
    },
    faqs: [
      {
        q: "How is our data protected?",
        a: "Documents are processed under a zero-data-retention (ZDR) policy; raw files are never stored or used for training. Extracted fields are encrypted at rest and in transit.",
      },
      {
        q: "Can we deploy in our own VPC?",
        a: "Yes. Private VPC deployment keeps all processing inside your network boundary, with no data leaving your environment.",
      },
      {
        q: "Which tools does it integrate with?",
        a: "It connects to your ATS (Greenhouse, Lever, Workable, Bullhorn), Google Drive, and Slack, and exports Standardized Client Submission Dossiers plus a verified placement tracker as .xlsx/Google Sheets with approval gates.",
      },
    ],
  },
  {
    slug: "regulatory-compliance-advisory",
    name: "Regulatory Compliance & Advisory Firms",
    harnessName: "The Evidence & Filing Harness",
    category: "regulated",
    heroSub: "Missed filings, scattered evidence, and stale regulatory references. Keep obligations, evidence, and filing calendars in one cited compliance memory, and catch gaps before an examiner does.",
    revenueEngine: "Advisory retainers, monitoring fees, and remediation projects depend on trustworthy evidence, on-time filings, and audit-ready documentation.",
    keyActivities: ["Tracking obligations, deadlines, and regulatory changes across clients.", "Collecting and reconciling policies, evidence, attestations, and training records.", "Preparing cited filing packets, gap analyses, and remediation plans."],
    workflow: { input: "Regulations, client policies, evidence documents, attestations, filing calendars, prior exam findings", extraction: "Obligation, control, evidence, deadline, and finding extraction with source citations", validation: "Cross-check evidence against each obligation, flag missing or stale items, and reconcile filing dates", output: "Cited compliance matrix, gap list, filing packet draft, and remediation plan" },
    discrepancies: ["Every obligation must map to current evidence.", "Stale policies are flagged when regulations change.", "Filing deadlines and missing attestations are listed before submission.", "Exam findings must trace to a remediation owner."],
    deploymentPricing: { tier: "Company Brain + Agentic Document Processing", price: "See pricing", body: "Start with a cited compliance Company Brain, then add ADP for evidence review or a full Company Harness." },
    faqs: [{ q: "Can it replace a compliance officer?", a: "No. It organizes obligations and evidence and drafts cited packets; compliance owners keep judgment and sign-off." }, { q: "Does it give legal advice?", a: "No. It summarizes and cites regulatory sources; licensed professionals interpret them." }],
  },
  {
    slug: "it-services-msps",
    name: "IT Services & Managed Service Providers (MSPs)",
    harnessName: "The Ticket, SLA & Billing Harness",
    category: "standard",
    heroSub: "Stop losing unbilled tickets and project overruns between support and delivery. Turn every client request into a tracked ticket, a clear owner, an SLA clock, and a billing line.",
    revenueEngine: "Recurring managed service fees, project work, licenses, hardware, and time and materials revenue depend on fast triage, SLA compliance, clean handoffs, and complete billing.",
    keyActivities: [
      "Triaging requests arriving by phone, email, chat, portal, and text into a single ticket queue with priority and owner.",
      "Tracking SLA response and resolution clocks per client contract while gathering access, device details, and missing context.",
      "Reconciling recurring fees, licenses, project hours, and change requests into accurate invoices.",
    ],
    workflow: {
      input: "Client tickets, alerts, emails, chat, device details, project handoffs, recurring contracts",
      extraction: "Ticket, device, owner, SLA, priority, change-request, and billing-line extraction",
      validation: "SLA clock, duplicate ticket, missing context, and unbilled change checks",
      output: "Triaged ticket queue, SLA risk list, and billing-ready change log",
    },
    discrepancies: [
      "Every client request must become a ticket before work starts.",
      "SLA response and resolution clocks must be tracked per contract.",
      "Change requests must have an approval record and an invoice line.",
      "Recurring fees, licenses, and project hours must reconcile to the contract.",
    ],
    deploymentPricing: { tier: "Company Brain + Agentic Document Processing", price: "See pricing", body: "Start with an MSP Company Brain, then add the Harness for ticket triage and billing readiness or ADP for contract and invoice parsing." },
    faqs: [
      { q: "Does it replace our PSA or RMM?", a: "No. It works with your existing stack and adds a governed agent layer for triage, context, SLA risk, and billing evidence." },
      { q: "Can it see every client request?", a: "Only the channels you connect. Unconnected channels stay invisible, which is exactly the gap the intake workflow closes." },
      { q: "Who approves changes?", a: "Technicians and service managers approve in Slack or Telegram before anything is sent or billed." },
    ],
  },
  {
    slug: "bpo-back-office-operations",
    name: "BPOs & Back Office Operations Firms",
    harnessName: "The Volume, Quality & Margin Harness",
    category: "standard",
    heroSub: "Protect margin on high volume back office delivery. Turn repetitive client tickets, compliance checks, and document workflows into governed AI operated work with quality evidence and human approval.",
    revenueEngine: "Per-seat, per-transaction, and outcome-based back office contracts depend on throughput, quality, SLA compliance, and margin per client.",
    keyActivities: [
      "Processing high volumes of client tickets, documents, and data-entry requests against client-specific SOPs.",
      "Maintaining compliance evidence, quality samples, exception logs, and client reporting.",
      "Preparing billing support and reconciling delivered volume against contract terms.",
    ],
    workflow: {
      input: "Client tickets, documents, SOPs, compliance checklists, quality samples, contracts",
      extraction: "Request, field, document, SLA, and quality-check extraction with source regions",
      validation: "SOP conformance, duplicate work, exception, and contract-volume checks",
      output: "Governed work queue, exception log, quality evidence, and billing support",
    },
    discrepancies: [
      "Client SOP versions must match the work being processed.",
      "Delivered volume must reconcile to the contract billing basis.",
      "Quality samples must reflect every exception pattern.",
      "Personal or regulated data must follow the client's handling rules.",
    ],
    deploymentPricing: { tier: "Company Brain + Agentic Document Processing", price: "See pricing", body: "Start with a client-governed Company Brain, then add ADP for document-heavy work or the Harness for routed delivery and billing evidence." },
    faqs: [
      { q: "Is this replacing our team?", a: "It is an operating layer. Agents handle repetitive processing; your team handles exceptions, client relationships, and approvals." },
      { q: "How is client data separated?", a: "Permissioned Company Brain spaces and scoped MCP tools keep client boundaries, with audit logs of what each agent accessed." },
      { q: "Can it handle multiple clients and SOPs?", a: "Yes, scoped by client, with SOP versioning and approval gates before client-facing output." },
    ],
  },
]

export function getIndustry(slug: string): IndustryVertical | undefined {
  return INDUSTRIES.find((i) => i.slug === slug)
}

export function deploymentPricingFor(slug: string): { tier: string; price: string; body: string } {
  return getIndustry(slug)?.deploymentPricing ?? fallbackDeploymentPricingFor(slug)
}
