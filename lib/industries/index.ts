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
      price: 'From $10,000 Recovery Map + $500/mo runtime',
      body: 'Start with a two weeks Company Brain deployment, then scope the ADP Document Harness or a full Company Harness. 100% owned infrastructure, Slack & Telegram approval gates, and no forced migration.',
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
    slug: "pe-vc-deal-teams",
    name: "PE & VC Deal Teams",
    harnessName: "The Diligence Harness",
    category: "standard",
    heroSub:
      "Compress weeks of financial diligence into a defensible red-flag matrix and investment memo. Surface revenue, ownership, and cash discrepancies across the data room before the term sheet is signed.",
    revenueEngine: "Carry and management fees driven by deal velocity, screening more opportunities, winning competitive allocations, and catching financial red flags before signing term sheets.",
    keyActivities: [
      "Ingesting, renaming, and indexing unstructured Virtual Data Room (VDR) zip folders across dozens of active targets.",
      "Cross-checking pitch deck ARR, retention, and margin claims against raw bank statements and Quality of Earnings (QoE) schedules.",
      "Drafting Investment Committee (IC) memos and diligence Q&A trackers grounded in verified source files.",
    ],
    workflow: {
      input: "Pitch decks, CIMs, Quality of Earnings workbooks, SAFE notes, cap tables, bank statements, customer cohorts",
      extraction: "Revenue, EBITDA, cash, and ownership extraction with bounding boxes",
      validation: "Revenue-to-cash reconciliation, customer concentration, and dilution rule checks",
      output: "Diligence red-flag matrix, IC memo draft, and model-ready inputs",
    },
    discrepancies: [
      "Revenue quoted in a pitch deck must reconcile to bank deposits.",
      "Customer concentration must account for subsidiaries sharing a parent account.",
      "EBITDA adjustments must be tested for recurrence across consecutive quarters.",
      "SAFE and side-letter terms must be reflected in ownership and dilution calculations.",
    ],
    deploymentPricing: {
      tier: 'Company Brain + Agentic Document Processing',
      price: 'From $10,000 Recovery Map + $500/mo runtime',
      body: 'Start with a two weeks Company Brain deployment, then scope the ADP Document Harness or a full Company Harness. 100% owned infrastructure, Slack & Telegram approval gates, and no forced migration.',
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
        a: "It connects to data rooms, accounting exports, and modeling spreadsheets, and outputs model-ready inputs with source coordinates.",
      },
    ],
  },
  {
    slug: "ma-corporate-dev",
    name: "M&A & Corporate Development",
    harnessName: "The Deal-Room Harness",
    category: "standard",
    heroSub:
      "Abstract thousands of contract clauses before the LOI expires. Flag change-of-control, assignment, and IP gaps across the data room in days instead of weeks.",
    revenueEngine: "Accretive acquisitions and clean post-merger integrations where deal certainty and speed to close prevent valuation erosion and broken transactions.",
    keyActivities: [
      "Auditing seller disclosure schedules against customer/vendor MSAs and hidden contract amendments.",
      "Extracting change-of-control, assignment, and termination clauses across hundreds of legacy agreements.",
      "Reconciling multi-entity historical financial statements and working-capital schedules prior to closing.",
    ],
    workflow: {
      input: "Vendor MSAs, employment contracts, IP assignments, leases, disclosure schedules",
      extraction: "Clause and term extraction across the full data room",
      validation: "Change-of-control and assignment clause detection with cross-document reconciliation",
      output: "Clause abstraction table with page bounding boxes",
    },
    discrepancies: [
      "Every IP assignment must cover inventions from all key contributors.",
      "Change-of-control clauses must be surfaced before close, not after.",
      "Lease assignments must confirm landlord consent requirements.",
      "Disclosure schedules must reconcile to the underlying contracts.",
    ],
    deploymentPricing: {
      tier: 'Company Brain + Agentic Document Processing',
      price: 'From $10,000 Recovery Map + $500/mo runtime',
      body: 'Start with a two weeks Company Brain deployment, then scope the ADP Document Harness or a full Company Harness. 100% owned infrastructure, Slack & Telegram approval gates, and no forced migration.',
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
        a: "It connects to virtual data rooms and contract management systems, and exports clause tables with page-level citations.",
      },
    ],
  },
  {
    slug: "commercial-insurance",
    name: "Commercial Insurance Brokers",
    harnessName: "The Policy & Quote Harness",
    category: "standard",
    heroSub:
      "Compare carrier quotes side by side before renewal day. Catch coverage gaps, deductible mismatches, and excluded perils before the client signs.",
    revenueEngine: "Placement commissions and annual policy renewals where retention and Errors & Omissions (E&O) protection depend on accurate coverage comparisons and rapid quote turnarounds.",
    keyActivities: [
      "Parsing multi-carrier quote PDFs arriving in inconsistent formats and comparing limits, deductibles, and exclusions side by side.",
      "Cross-checking client ACORD applications and multi-year loss runs against carrier binding requirements.",
      "Auditing incoming Certificates of Insurance (COIs) and policy endorsements against contractual requirements.",
    ],
    workflow: {
      input: "Carrier policy quotes, loss runs, ACORD forms, schedules of values",
      extraction: "Coverage, limit, deductible, and exclusion extraction",
      validation: "Side-by-side policy comparison with exclusion and deductible gap detection",
      output: "Client-ready coverage comparison matrix",
    },
    discrepancies: [
      "Coverage in a new quote must be compared to the expiring policy for dropped perils.",
      "Deductibles must match across quotes for the same peril.",
      "Schedules of values must reflect current replacement costs.",
      "Flag exclusions that remove previously covered risks.",
    ],
    deploymentPricing: {
      tier: 'Company Brain + Agentic Document Processing',
      price: 'From $10,000 Recovery Map + $500/mo runtime',
      body: 'Start with a two weeks Company Brain deployment, then scope the ADP Document Harness or a full Company Harness. 100% owned infrastructure, Slack & Telegram approval gates, and no forced migration.',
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
        a: "It connects to carrier portals and agency management systems, and exports client-ready comparison matrices.",
      },
    ],
  },
  {
    slug: "logistics-freight",
    name: "Logistics & Freight Forwarders",
    harnessName: "The Customs & Manifest Harness",
    category: "standard",
    heroSub:
      "Validate every document before the container reaches port. Catch weight, value, and HS code mismatches that cause holds and fines.",
    revenueEngine: "Per-shipment brokerage margins and volume contracts where profitability relies on rapid customs clearance and avoiding demurrage, detention, or misdeclaration penalties.",
    keyActivities: [
      "Extracting line-item SKUs, weights, piece counts, and HS codes from emailed Commercial Invoices and Packing Lists.",
      "Cross-checking Bills of Lading (BOL), Air Waybills, and Certificates of Origin for exact data alignment before customs filing.",
      "Routing exception alerts when shipper documents conflict with carrier manifests or destination import rules.",
    ],
    workflow: {
      input: "Bills of lading, commercial invoices, packing lists, certificates of origin",
      extraction: "Weight, value, and HS code extraction",
      validation: "Cross-document weight, value, and HS code validation before port arrival",
      output: "Customs-ready clearance packet",
    },
    discrepancies: [
      "Bill of lading weights must match commercial invoice weights.",
      "HS codes must be consistent across invoice and customs entry.",
      "Certificate of origin country must match the shipping route.",
      "Invoice totals must reconcile to packing list quantities.",
    ],
    deploymentPricing: {
      tier: 'Company Brain + Agentic Document Processing',
      price: 'From $10,000 Recovery Map + $500/mo runtime',
      body: 'Start with a two weeks Company Brain deployment, then scope the ADP Document Harness or a full Company Harness. 100% owned infrastructure, Slack & Telegram approval gates, and no forced migration.',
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
        a: "It connects to customs filing systems and TMS platforms, and exports clearance packets with validated fields.",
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
      price: 'From $10,000 Recovery Map + $500/mo runtime',
      body: 'Start with a two weeks Company Brain deployment, then scope the ADP Document Harness or a full Company Harness. 100% owned infrastructure, Slack & Telegram approval gates, and no forced migration.',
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
    slug: "b2b-sales-revops",
    name: "B2B Sales & Enterprise Revenue",
    harnessName: "The RevOps & Contract Harness",
    category: "standard",
    heroSub:
      "Answer enterprise RFPs and security questionnaires in days, not weeks. Catch contradictory answers, non-standard terms, and revenue recognition errors before signature.",
    revenueEngine: "Net-new ARR velocity where quarterly quota attainment depends on shortening enterprise procurement, InfoSec review, and legal redline cycles.",
    keyActivities: [
      "Completing repetitive 100-300 question enterprise InfoSec and vendor onboarding spreadsheets using approved security documentation.",
      "Reviewing redlined customer MSAs and order forms against standard fallback terms for payment, SLA, and liability caps.",
      "Syncing approved contract terms, billing schedules, and renewal dates into CRM records.",
    ],
    workflow: {
      input: "Enterprise RFPs, security questionnaires, redlined MSAs, order forms",
      extraction: "Security answer and term extraction",
      validation: "Auto-filled security answers with non-standard liability and payment term alerts",
      output: "Ready-to-send RFP response and redline summary",
    },
    discrepancies: [
      "Security answers must agree with the SOC 2 report.",
      "Flag liability and indemnity terms that deviate from standard.",
      "Order form payment terms must match the MSA.",
      "Revenue recognition triggers must align with contract language.",
    ],
    deploymentPricing: {
      tier: 'Company Brain + Agentic Document Processing',
      price: 'From $10,000 Recovery Map + $500/mo runtime',
      body: 'Start with a two weeks Company Brain deployment, then scope the ADP Document Harness or a full Company Harness. 100% owned infrastructure, Slack & Telegram approval gates, and no forced migration.',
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
        a: "It connects to CRM, security questionnaire libraries, and contract tools, and exports ready-to-send responses.",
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
      price: 'From $10,000 Recovery Map + $500/mo runtime',
      body: 'Start with a two weeks Company Brain deployment, then scope the ADP Document Harness or a full Company Harness. 100% owned infrastructure, Slack & Telegram approval gates, and no forced migration.',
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
    slug: "construction-real-estate",
    name: "Construction & Commercial Real Estate",
    harnessName: "The Draw & Underwriting Harness",
    category: "standard",
    heroSub:
      "Level bids, flag unapproved change orders, and abstract leases in days. Catch scope gaps and missed escalations before hitting the bottom line.",
    revenueEngine: "Development fees, loan originations, and asset yields where cash flow depends on error-free draw releases and rapid property underwriting.",
    keyActivities: [
      "Reconciling subcontractor AIA pay applications (G702/G703) against approved change orders and conditional/unconditional lien waivers.",
      "Cross-checking T12 operating statements against tenant rent rolls, lease abstracts, and estoppel certificates during acquisition underwriting.",
      "Flagging budget overruns or missing compliance waivers before releasing construction draw funds.",
    ],
    workflow: {
      input: "Subcontractor bids, change orders, AIA pay apps, commercial leases",
      extraction: "Bid, change-order, and lease-term extraction",
      validation: "Bid leveling, unapproved change-order flagging, and lease abstract reconciliation",
      output: "Approved pay-app and lease summary",
    },
    discrepancies: [
      "Change orders must have owner sign-off before inclusion.",
      "Subcontractor bids must be leveled to a common scope.",
      "Lease abstracts must capture escalation and option clauses.",
      "Pay applications must reconcile to approved change orders.",
    ],
    deploymentPricing: {
      tier: 'Company Brain + Agentic Document Processing',
      price: 'From $10,000 Recovery Map + $500/mo runtime',
      body: 'Start with a two weeks Company Brain deployment, then scope the ADP Document Harness or a full Company Harness. 100% owned infrastructure, Slack & Telegram approval gates, and no forced migration.',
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
        a: "It connects to project management and lease administration systems, and exports pay-app and lease summaries.",
      },
    ],
  },
  {
    slug: "biotech-healthcare",
    name: "Biotech & Healthcare",
    harnessName: "The Regulatory & Trial Harness",
    category: "regulated",
    heroSub:
      "FDA/EMA dossier revision loops, 500-page submissions, audit-ready citations. Turn protocol deviations and regulatory submissions into review-ready packages in days, and catch consent, dosing and filing gaps before the regulator does.",
    revenueEngine: "R&D milestones, clinical trial progression, and regulatory approvals where documentation accuracy directly governs FDA/GMP compliance and commercialization timelines.",
    keyActivities: [
      "Auditing batch manufacturing records and supplier Certificates of Analysis (CoAs) against release specifications.",
      "Cross-checking clinical trial protocols, IRB submissions, and investigator site files for missing signatures or deviations.",
      "Compiling traceable quality matrices for regulatory inspections and vendor qualification audits.",
    ],
    workflow: {
      input: "Clinical protocols, informed consent forms, lab results, regulatory submissions, safety reports",
      extraction: "Patient, dosing, endpoint, and citation extraction with source coordinates",
      validation: "Protocol deviation detection, consent coverage checks, and submission consistency review",
      output: "Review-ready regulatory package and deviation log",
    },
    discrepancies: [
      "Informed consent must cover every enrolled subject.",
      "Dosing records must match the approved protocol.",
      "Adverse event reports must be filed within required timelines.",
      "Submission documents must reconcile across modules.",
    ],
    deploymentPricing: {
      tier: 'Regulated / Enterprise Private VPC',
      price: 'Custom Scope',
      body: 'Deployed inside your own AWS/Azure/GCP VPC with zero external data movement, custom ERP/VDR integrations, and dedicated engineer support. Scope through the 60s Company Harness or Document Workflow Audit. For regulated, technical, and industrial enterprise.',
    },
    faqs: [
      {
        q: "How is our data protected?",
        a: "Documents are processed under a zero-data-retention (ZDR) policy; raw files are never stored or used for training. Extracted fields are encrypted at rest and in transit, with regulated deployments available in a private environment.",
      },
      {
        q: "Can we deploy in our own VPC?",
        a: "Yes. Regulated deployments run in a Private VPC with zero external data movement and dedicated engineer support.",
      },
      {
        q: "Which tools does it integrate with?",
        a: "It connects to clinical data systems and regulatory filing workflows, and exports review-ready packages with source citations.",
      },
    ],
  },
  {
    slug: "manufacturing",
    name: "Manufacturing",
    harnessName: "The BOM & Quality Harness",
    category: "regulated",
    heroSub:
      "Reconcile bills of materials against quality records and supplier certs before production. Catch revision mismatches, missing certifications, and nonconformance gaps early.",
    revenueEngine: "Production throughput and gross margin protection, preventing costly line stoppages, scrap, and supplier pricing discrepancies.",
    keyActivities: [
      "Reconciling Engineering Change Orders (ECOs) and multi-level Bills of Materials (BOMs) against supplier quotes and purchase orders.",
      "Verifying incoming raw-material Certificates of Analysis (CoAs) and test reports against engineering tolerance specs.",
      "Matching supplier invoices against PO pricing and receiving logs prior to ERP payment approval.",
    ],
    workflow: {
      input: "Bills of materials, inspection reports, supplier certificates, change notices, quality plans",
      extraction: "Part, revision, tolerance, and certificate extraction",
      validation: "BOM revision reconciliation, certificate coverage checks, and nonconformance flagging",
      output: "Approved BOM and quality packet",
    },
    discrepancies: [
      "BOM revisions must match the engineering change notice.",
      "Supplier certificates must cover every controlled part.",
      "Inspection results must fall within stated tolerances.",
      "Nonconformance records must link to corrective actions.",
    ],
    deploymentPricing: {
      tier: 'Regulated / Enterprise Private VPC',
      price: 'Custom Scope',
      body: 'Deployed inside your own AWS/Azure/GCP VPC with zero external data movement, custom ERP/VDR integrations, and dedicated engineer support. Scope through the 60s Company Harness or Document Workflow Audit. For regulated, technical, and industrial enterprise.',
    },
    faqs: [
      {
        q: "How is our data protected?",
        a: "Documents are processed under a zero-data-retention (ZDR) policy; raw files are never stored or used for training. Extracted fields are encrypted at rest and in transit, with regulated deployments available in a private environment.",
      },
      {
        q: "Can we deploy in our own VPC?",
        a: "Yes. Regulated deployments run in a Private VPC with zero external data movement and dedicated engineer support.",
      },
      {
        q: "Which tools does it integrate with?",
        a: "It connects to ERP and quality management systems, and exports approved BOM and quality packets.",
      },
    ],
  },
  {
    slug: "automotive-supply-chain",
    name: "Automotive & Supply Chain",
    harnessName: "The PPAP & Supplier Harness",
    category: "regulated",
    heroSub:
      "Validate PPAP packages and supplier documents before launch. Catch missing certifications, capability gaps, and part mismatches across the supply base.",
    revenueEngine: "High-volume Tier-1/Tier-2 supply contracts where program launches and OEM scorecards depend on zero-defect PPAP submissions and tariff compliance.",
    keyActivities: [
      "Auditing 18-element Production Part Approval Process (PPAP) packets for completeness across engineering drawings, control plans, and dimensional reports.",
      "Cross-checking part revision numbers and IMDS material declarations across multi-tier supplier PDFs.",
      "Verifying USMCA/country-of-origin certificates and customs documentation across cross-border shipments.",
    ],
    workflow: {
      input: "PPAP packages, capability studies, supplier certificates, part drawings, change requests",
      extraction: "Part, revision, capability, and certificate extraction",
      validation: "PPAP completeness checks, capability threshold review, and part-to-drawing reconciliation",
      output: "Approved PPAP and supplier quality summary",
    },
    discrepancies: [
      "PPAP submissions must include all required elements.",
      "Capability indices must meet the stated thresholds.",
      "Part revisions must match the approved drawing.",
      "Supplier certificates must be current and in scope.",
    ],
    deploymentPricing: {
      tier: 'Regulated / Enterprise Private VPC',
      price: 'Custom Scope',
      body: 'Deployed inside your own AWS/Azure/GCP VPC with zero external data movement, custom ERP/VDR integrations, and dedicated engineer support. Scope through the 60s Company Harness or Document Workflow Audit. For regulated, technical, and industrial enterprise.',
    },
    faqs: [
      {
        q: "How is our data protected?",
        a: "Documents are processed under a zero-data-retention (ZDR) policy; raw files are never stored or used for training. Extracted fields are encrypted at rest and in transit, with regulated deployments available in a private environment.",
      },
      {
        q: "Can we deploy in our own VPC?",
        a: "Yes. Regulated deployments run in a Private VPC with zero external data movement and dedicated engineer support.",
      },
      {
        q: "Which tools does it integrate with?",
        a: "It connects to quality and supplier management systems, and exports approved PPAP and supplier quality summaries.",
      },
    ],
  },
  {
    slug: "defense-tech",
    name: "Defense Tech & Contractors",
    harnessName: "The Defense RFP & Compliance Harness",
    category: "regulated",
    heroSub:
      "Respond to defense RFPs and compliance requirements with confidence. Catch missing certifications, non-compliant clauses, and traceability gaps before submission.",
    revenueEngine: "Government contract awards (SBIR, AFWERX, DoD solicitations) and program execution where strict compliance with CUI/ITAR and solicitation rules determines win rates.",
    keyActivities: [
      "Shredding 300-page government RFPs and BAAs (Sections L & M) into exhaustive \"shall\" compliance matrices.",
      "Verifying subcontractor certifications and flow-down clauses (DFARS, AS9100, CMMC, ITAR) inside private VPC environments.",
      "Drafting grounded technical volume outlines from past performance libraries with page-level source citations.",
    ],
    workflow: {
      input: "Defense RFPs, DFARS clauses, compliance matrices, certifications, technical volumes",
      extraction: "Requirement, clause, and certification extraction",
      validation: "Compliance matrix mapping and non-compliant clause detection",
      output: "Submission-ready proposal package and compliance matrix",
    },
    discrepancies: [
      "Every RFP requirement must be mapped to a proposal response.",
      "DFARS and ITAR clauses must be identified and addressed.",
      "Certifications must be current and cover the required scope.",
      "Traceability matrices must reconcile across technical volumes.",
    ],
    deploymentPricing: {
      tier: 'Regulated / Enterprise Private VPC',
      price: 'Custom Scope',
      body: 'Deployed inside your own AWS/Azure/GCP VPC with zero external data movement, custom ERP/VDR integrations, and dedicated engineer support. Scope through the 60s Company Harness or Document Workflow Audit. For regulated, technical, and industrial enterprise.',
    },
    faqs: [
      {
        q: "How is our data protected?",
        a: "Documents are processed under a zero-data-retention (ZDR) policy; raw files are never stored or used for training. Extracted fields are encrypted at rest and in transit, with regulated deployments available in a private environment.",
      },
      {
        q: "Can we deploy in our own VPC?",
        a: "Yes. Regulated deployments run in a Private VPC with zero external data movement and dedicated engineer support.",
      },
      {
        q: "Which tools does it integrate with?",
        a: "It connects to proposal repositories and compliance tracking systems, and exports submission-ready packages with matrices.",
      },
    ],
  },
  {
    slug: "agritech",
    name: "Agritech & Food Export",
    harnessName: "The Agri-Traceability & Export Harness",
    category: "regulated",
    heroSub:
      "Validate traceability and export documents before shipment. Catch certificate, origin, and quantity mismatches that delay clearance and risk rejection.",
    revenueEngine: "Perishable export velocity and premium certified-crop margins where border rejections or expired supplier certifications cause immediate inventory loss.",
    keyActivities: [
      "Collecting and digitizing handwritten grower field logs, harvest tickets, and cooperative intake sheets.",
      "Cross-checking batch pesticide, moisture, and heavy-metal lab reports against destination country import thresholds.",
      "Auditing GlobalG.A.P./organic certificates, phytosanitary certs, and export manifests before shipment dispatch.",
    ],
    workflow: {
      input: "Certificates of origin, phytosanitary certificates, export declarations, packing lists, farm records",
      extraction: "Quantity, origin, certificate, and lot extraction",
      validation: "Traceability reconciliation and certificate coverage checks",
      output: "Export-ready documentation packet",
    },
    discrepancies: [
      "Certificate quantities must match packing list quantities.",
      "Origin and lot records must reconcile to farm records.",
      "Phytosanitary certificates must be current at shipment.",
      "Export declarations must match commercial invoices.",
    ],
    deploymentPricing: {
      tier: 'Regulated / Enterprise Private VPC',
      price: 'Custom Scope',
      body: 'Deployed inside your own AWS/Azure/GCP VPC with zero external data movement, custom ERP/VDR integrations, and dedicated engineer support. Scope through the 60s Company Harness or Document Workflow Audit. For regulated, technical, and industrial enterprise.',
    },
    faqs: [
      {
        q: "How is our data protected?",
        a: "Documents are processed under a zero-data-retention (ZDR) policy; raw files are never stored or used for training. Extracted fields are encrypted at rest and in transit, with regulated deployments available in a private environment.",
      },
      {
        q: "Can we deploy in our own VPC?",
        a: "Yes. Regulated deployments run in a Private VPC with zero external data movement and dedicated engineer support.",
      },
      {
        q: "Which tools does it integrate with?",
        a: "It connects to export filing and traceability systems, and exports documentation packets with validated fields.",
      },
    ],
  },
  {
    slug: "natural-resources-mining",
    name: "Natural Resources & Mining",
    harnessName: "The Resource & Permit Diligence Harness",
    category: "regulated",
    heroSub:
      "Diligence resource estimates and permit packages before the deal closes. Catch data gaps, expired permits, and conflicting claims early in the process.",
    revenueEngine: "Resource valuation, joint-venture development, and uninterrupted operating permits where technical accuracy and environmental compliance govern asset value.",
    keyActivities: [
      "Extracting drill-hole coordinates, lithology logs, and multi-element assay tables from multi-hundred-page NI 43-101 / JORC reports.",
      "Cross-checking contractor water-quality, air-monitoring, and safety lab PDFs against regulatory permit thresholds.",
      "Reconciling production volumes and grade reports against joint-venture royalty and land-tenure schedules.",
    ],
    workflow: {
      input: "Assay reports, resource estimates, permit applications, environmental studies, title records",
      extraction: "Grade, tonnage, permit, and claim extraction",
      validation: "Resource estimate reconciliation and permit status checks",
      output: "Diligence-ready resource and permit summary",
    },
    discrepancies: [
      "Resource estimates must reconcile to underlying assay data.",
      "Permits must be current and cover the claimed area.",
      "Title records must match the claim boundaries.",
      "Environmental commitments must be reflected in the project plan.",
    ],
    deploymentPricing: {
      tier: 'Regulated / Enterprise Private VPC',
      price: 'Custom Scope',
      body: 'Deployed inside your own AWS/Azure/GCP VPC with zero external data movement, custom ERP/VDR integrations, and dedicated engineer support. Scope through the 60s Company Harness or Document Workflow Audit. For regulated, technical, and industrial enterprise.',
    },
    faqs: [
      {
        q: "How is our data protected?",
        a: "Documents are processed under a zero-data-retention (ZDR) policy; raw files are never stored or used for training. Extracted fields are encrypted at rest and in transit, with regulated deployments available in a private environment.",
      },
      {
        q: "Can we deploy in our own VPC?",
        a: "Yes. Regulated deployments run in a Private VPC with zero external data movement and dedicated engineer support.",
      },
      {
        q: "Which tools does it integrate with?",
        a: "It connects to document repositories and permitting trackers, and exports diligence summaries with source citations.",
      },
    ],
  },
  {
    slug: "legal-compliance",
    name: "Legal & Compliance Operations",
    harnessName: "The Contract & Matter Harness",
    category: "regulated",
    heroSub:
      "We install an owned AI contract and matter harness inside your DMS, Google Drive, and Slack in two weeks, auditing MSAs, extracting obligations, and compiling matter intake packets with clickable page-level proof.",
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
      price: 'From $10,000 Recovery Map + $500/mo runtime',
      body: 'Start with a two weeks Company Brain deployment, then scope the ADP Document Harness or a full Company Harness. 100% owned infrastructure, Slack & Telegram approval gates. Private VPC deployment available inside your own AWS/Azure/GCP VPC with zero external data movement.',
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
      "We install an owned AI talent pipeline inside your ATS, Google Drive, and Slack in two weeks, parsing messy CVs, verifying credentials, and generating client-ready candidate dossiers automatically.",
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
      price: 'From $10,000 Recovery Map + $500/mo runtime',
      body: 'Start with a two weeks Company Brain deployment, then scope the ADP Document Harness or a full Company Harness. 100% owned infrastructure, Slack & Telegram approval gates. Private VPC deployment available inside your own AWS/Azure/GCP VPC with zero external data movement.',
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
    slug: "energy-utilities",
    name: "Energy & Utilities",
    harnessName: "The Grid, Lease & Permit Harness",
    category: "regulated",
    heroSub:
      "We deploy a Private VPC document harness inside your engineering and legal stack, reconciling Power Purchase Agreements, interconnection studies, land leases, and environmental permits with audit-ready proof.",
    revenueEngine: "Project development milestones, power generation yields, infrastructure asset operations where permitting delays or contract mismatches cost millions in carrying costs.",
    keyActivities: [
      "Extracting acreage, royalty terms, surface rights, renewal dates from scanned land leases and title abstracts.",
      "Cross-checking interconnection studies, equipment spec sheets, EPC invoices against budgets and regulatory filings.",
      "Auditing environmental impact reports, safety logs, NERC compliance submissions.",
    ],
    workflow: {
      input: "PPAs, interconnection studies, land leases, title abstracts, EPC contracts, environmental permits, safety logs",
      extraction: "Acreage, royalties, terms, dates, specs",
      validation: "Reconcile lease payments vs title, flag out-of-spec readings, cross-check EPC change orders vs caps in Private VPC",
      output: "Verified Land Lease, Permit & Compliance Audit Workbook (.xlsx/ERP sync) with page-level bounding-box citations",
    },
    discrepancies: [
      "Lease payments vs title.",
      "Out-of-spec environmental or safety.",
      "EPC change orders vs caps.",
      "Permit renewal vs compliance.",
    ],
    deploymentPricing: {
      tier: 'Company Brain + Agentic Document Processing',
      price: 'From $10,000 Recovery Map + $500/mo runtime',
      body: 'Start with a two weeks Company Brain deployment, then scope the ADP Document Harness or a full Company Harness. 100% owned infrastructure, Slack & Telegram approval gates. Private VPC deployment available inside your own AWS/Azure/GCP VPC with zero external data movement.',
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
        a: "It connects to engineering and legal stacks, ERP sync, and document repositories in Private VPC, and exports the Verified Land Lease, Permit & Compliance Audit Workbook (.xlsx/ERP sync) with page-level citations.",
      },
    ],
  },
  {
    slug: "wealth-management-family-offices",
    name: "Wealth Management & Family Offices",
    harnessName: "The Portfolio & Tax-Packet Harness",
    category: "standard",
    heroSub:
      "We install an owned AI portfolio and tax-packet harness inside your Private VPC in two weeks, reconciling K-1s, capital calls, custodian statements, trust deeds, and alternative investment subscriptions with bounding-box proof.",
    revenueEngine: "Multi-family offices and RIAs manage HNW client assets on AUM fees, processing hundreds of quarterly K-1s, capital call notices, custodian statements, trust deeds, and alternative investment subscriptions.",
    keyActivities: [
      "Chasing late K-1s across fund portals.",
      "Manually keying capital call schedules.",
      "Cross-checking wire instructions against trust agreements.",
      "Reconciling custodian statements across custodians.",
    ],
    workflow: {
      input: "Quarterly K-1s, capital calls, custodian statements, trust deeds, alternative subscriptions, wire instructions",
      extraction: "Figures, dates, capital calls, wire details",
      validation: "Reconcile capital calls vs trackers, verify wire vs trust, flag late K-1s",
      output: "Verified Portfolio & Tax-Packet Workbook (.xlsx) with bounding-box proof",
    },
    discrepancies: [
      "Wire vs trust agreements.",
      "Capital calls vs trackers.",
      "Late K-1s.",
      "Custodian reconciliation breaks.",
    ],
    deploymentPricing: {
      tier: 'Company Brain + Agentic Document Processing',
      price: 'From $10,000 Recovery Map + $500/mo runtime',
      body: 'Start with a two weeks Company Brain deployment, then scope the ADP Document Harness or a full Company Harness. 100% owned infrastructure, Slack & Telegram approval gates. Private VPC Ready deployment available inside your own AWS/Azure/GCP VPC with zero external data movement.',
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
        a: "It connects to fund portals, custodian platforms, trust document repositories, and your Private VPC, and exports the Verified Portfolio & Tax-Packet Workbook (.xlsx) with bounding-box proof.",
      },
    ],
  },
  {
    slug: "mortgage-lenders-title-companies",
    name: "Mortgage Lenders & Title Companies",
    harnessName: "The Loan File & Closing Harness",
    category: "standard",
    heroSub:
      "We install an owned AI loan-file and closing harness inside your LOS in two weeks, reconciling borrower income, catching missing title endorsements, and clearing closing disclosures with bounding-box proof.",
    revenueEngine: "Origination teams and title agencies earn per-loan fees and title premiums by underwriting 300+ page loan packets, W-2s, tax returns, bank statements, appraisals, title commitments, closing disclosures.",
    keyActivities: [
      "Reconciling borrower income across tax transcripts and paystubs.",
      "Catching missing title endorsements before closing.",
      "Manual LOS/CRM data entry.",
    ],
    workflow: {
      input: "300+ page loan packets, W-2s, tax returns, bank statements, appraisals, title commitments, closing disclosures",
      extraction: "Income, assets, liabilities, title terms",
      validation: "Reconcile income, catch missing title endorsements, clear closing disclosures",
      output: "Verified Loan File & Closing Workbook (.xlsx/LOS sync) with bounding-box proof",
    },
    discrepancies: [
      "Income vs transcripts or paystubs.",
      "Missing title endorsements.",
      "Closing disclosure math.",
      "Appraisal vs loan amount.",
    ],
    deploymentPricing: {
      tier: 'Company Brain + Agentic Document Processing',
      price: 'From $10,000 Recovery Map + $500/mo runtime',
      body: 'Start with a two weeks Company Brain deployment, then scope the ADP Document Harness or a full Company Harness. 100% owned infrastructure, Slack & Telegram approval gates. Private VPC deployment available inside your own AWS/Azure/GCP VPC with zero external data movement.',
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
        a: "It connects to your LOS, DMS, CRM, Google Drive, and Slack, and exports the Verified Loan File & Closing Workbook (.xlsx/LOS sync) with bounding-box proof.",
      },
    ],
  },
  {
    slug: "clinical-research-organizations",
    name: "Clinical Research Organizations (CROs) & Pharma",
    harnessName: "The eTMF & Trial Compliance Harness",
    category: "regulated",
    heroSub:
      "We deploy a Private VPC eTMF harness inside your trial stack in two weeks, auditing site regulatory binders, tracking credential expirations, and preparing audit-ready eTMF submissions with bounding-box proof.",
    revenueEngine: "CROs and sponsors run multi-site clinical trials under milestone contracts, managing Investigator Site Files, IRB approvals, protocol deviations, informed consent forms, FDA 1572 packets.",
    keyActivities: [
      "Auditing incomplete site regulatory binders.",
      "Tracking expiration dates across investigator credentials.",
      "Preparing audit-ready eTMF submissions.",
    ],
    workflow: {
      input: "Investigator Site Files, IRB approvals, protocol deviations, informed consent, FDA 1572, investigator credentials",
      extraction: "Dates, signatures, approvals, deviations",
      validation: "Audit binders, track credential expirations, prepare audit-ready eTMF",
      output: "Audit-Ready eTMF & Trial Compliance Workbook (.xlsx) with bounding-box proof",
    },
    discrepancies: [
      "Incomplete site regulatory binders and FDA 1572 gaps.",
      "Expired investigator credentials.",
      "Protocol deviations.",
      "Missing informed consent forms.",
    ],
    deploymentPricing: {
      tier: 'Company Brain + Agentic Document Processing',
      price: 'From $10,000 Recovery Map + $500/mo runtime',
      body: 'Start with a two weeks Company Brain deployment, then scope the ADP Document Harness or a full Company Harness. 100% owned infrastructure, Slack & Telegram approval gates. Private VPC Ready deployment available inside your own AWS/Azure/GCP VPC with zero external data movement.',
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
        a: "It connects to eTMF systems, document repositories, and your Private VPC trial stack, and exports the Audit-Ready eTMF & Trial Compliance Workbook (.xlsx) with bounding-box proof.",
      },
    ],
  },
  {
    slug: "architecture-engineering-infrastructure",
    name: "Architecture, Engineering & Infrastructure Design",
    harnessName: "The Drawing & Submittal Harness",
    category: "regulated",
    heroSub: "Unbilled change orders and delayed milestone approvals. Keep drawings, revisions, RFIs, submittals, and code references in one verified project memory, and catch outdated sheets and conflicting requirements before issue.",
    revenueEngine: "Project fees and retainers depend on coordination speed, RFI reduction, on-time submittals, and avoiding rework across complex construction packages.",
    keyActivities: ["Tracking drawing revisions, RFIs, submittals, shop drawings, specifications, and code changes.", "Cross-checking sheet references, schedules, notes, and calculations across disciplines.", "Producing cited review packets and issue logs without losing source provenance."],
    workflow: { input: "PDF drawing sets, CAD exports, specifications, RFIs, submittals, revision logs", extraction: "Sheet, revision, note, schedule, and reference extraction with source regions", validation: "Cross-discipline checks for stale references, missing attachments, and conflicting requirements", output: "Cited issue log, review packet, RFI draft, and revision tracker" },
    discrepancies: ["Stale sheet references are flagged when a newer revision exists.", "RFI responses are linked to affected drawings and schedules.", "Missing submittal attachments are listed before issue.", "Schedule and note conflicts are surfaced for engineer review."],
    deploymentPricing: { tier: "Company Brain + Agentic Document Processing", price: "From $10,000 Recovery Map + $500/mo runtime", body: "Start with a cited project Company Brain, then add ADP for drawing/submittal review or a full Company Harness." },
    faqs: [{ q: "Can it replace engineering review?", a: "No. It prepares cited issue logs and checks; licensed engineers retain approval." }, { q: "What formats work?", a: "PDF drawings, specifications, scans, CAD exports, RFIs, and spreadsheets where readable." }],
  },
  {
    slug: "export-import-customs-trade-compliance",
    name: "Export-Import, Customs & Trade Compliance",
    harnessName: "The Trade & Customs Harness",
    category: "regulated",
    heroSub: "Turn packing lists, invoices, certificates, and HS classifications into verified shipment packets. Catch origin, quantity, value, and endorsement mismatches before filing.",
    revenueEngine: "Freight revenue and customs compliance depend on shipment accuracy, release speed, penalty avoidance, and protecting trade privileges.",
    keyActivities: ["Preparing commercial invoices, packing lists, certificates of origin, insurance, and customs declarations.", "Reconciling quantities, weights, values, HS codes, parties, and shipment identifiers across documents.", "Tracking licenses, sanctions screening, restricted parties, and trade-policy changes."],
    workflow: { input: "Commercial invoices, packing lists, bills of lading, certificates, licenses, shipment records", extraction: "Party, shipment, quantity, value, classification, and certificate extraction", validation: "Cross-document reconciliation, restricted-party checks, and missing endorsement flags", output: "Verified customs packet, exception list, and cited filing draft" },
    discrepancies: ["Invoice totals and quantities must reconcile to packing lists.", "Certificate scope must match shipped goods and origin claims.", "HS classification and license references must be reviewed.", "Restricted-party screening exceptions require human clearance."],
    deploymentPricing: { tier: "Company Brain + Agentic Document Processing", price: "From $10,000 Recovery Map + $500/mo runtime", body: "Start with trade-ready Company Brain, then add ADP for customs packets or a full Company Harness." },
    faqs: [{ q: "Can it clear customs automatically?", a: "No. It prepares verified drafts; customs brokers and compliance owners retain responsibility." }, { q: "Can it screen restricted parties?", a: "Only with scoped, current data and mandatory human clearance for exceptions." }],
  },
  {
    slug: "government-contractors-grant-funded-research",
    name: "Government Contractors & Grant-Funded Research",
    harnessName: "The Compliance & Grant Harness",
    category: "regulated",
    heroSub: "Keep proposals, invoices, reports, and compliance evidence in one cited project memory. Catch missing certifications, cost-accounting gaps, and grant-condition conflicts before submission.",
    revenueEngine: "Government contracts and grants depend on compliant proposals, timely invoicing, evidence-backed reporting, and reducing audit risk.",
    keyActivities: ["Tracking solicitation requirements, evaluation factors, milestones, deliverables, and submission checklists.", "Reconciling costs, invoices, effort, and evidence against contract and grant terms.", "Maintaining CMMC, FAR, DFARS, IRB, export-control, and grant-condition evidence."],
    workflow: { input: "Solicitations, proposal sections, budgets, invoices, progress reports, grant terms, compliance evidence", extraction: "Requirement, milestone, budget, invoice, and evidence extraction", validation: "Cross-check proposal claims, costs, deliverables, and compliance conditions", output: "Cited proposal packet, compliance checklist, invoice review, and progress-report draft" },
    discrepancies: ["Solicitation requirements must map to proposal responses.", "Invoice costs must reconcile to supporting effort and evidence.", "Certification and funding-condition conflicts are flagged.", "Missing deliverables and reports are listed before submission."],
    deploymentPricing: { tier: "Company Brain + Agentic Document Processing", price: "From $10,000 Recovery Map + $500/mo runtime", body: "Start with compliance Company Brain, then add ADP for proposal/evidence review or a full Company Harness." },
    faqs: [{ q: "Can it guarantee award or compliance?", a: "No. It prepares cited work; responsible officials retain review and submission." }, { q: "Can it handle grants and contracts?", a: "Yes, scoped workflows can cover solicitation response, invoicing, progress reports, and evidence tracking." }],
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
    deploymentPricing: { tier: "Company Brain + Agentic Document Processing", price: "From $2,500 + $500/mo", body: "Start with an MSP Company Brain, then add the Harness for ticket triage and billing readiness or ADP for contract and invoice parsing." },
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
    deploymentPricing: { tier: "Company Brain + Agentic Document Processing", price: "From $2,500 + $500/mo", body: "Start with a client-governed Company Brain, then add ADP for document-heavy work or the Harness for routed delivery and billing evidence." },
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
