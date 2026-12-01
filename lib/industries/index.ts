import type { IndustryVertical } from "./types.ts"
export { harnessNameFor, deploymentPricingFor, categoryFor, HARNESS_NAMES, REGULATED_SLUGS } from "./types.ts"

export const INDUSTRIES: IndustryVertical[] = [
  {
    slug: "accounting-tax-audit",
    name: "Accounting, Tax & Audit Firms",
    harnessName: "The Close & Tie-Out Harness",
    category: "standard",
    heroSub:
      "Turn a client’s shoebox of receipts and statements into audit-ready workpapers in a fraction of the time. Catch missing receipts, unmatched entries, and tie-out gaps before review instead of after. Drafted by agents. Validated by rules. Approved by you.",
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
      tier: 'Standard ADP Infrastructure',
      price: 'Starting at $10,000 one-time',
      body: 'Delivered in 14 days with 100% owned infrastructure, optional $1,000/mo maintenance and Company Brain updates. Founding Cohort: $5,000 Founding Client Build (limited spots for public case studies).',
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
      "Compress weeks of financial diligence into a defensible red-flag matrix and investment memo. Surface revenue, ownership, and cash discrepancies across the data room before the term sheet is signed. Drafted by agents. Validated by rules. Approved by you.",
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
      tier: 'Standard ADP Infrastructure',
      price: 'Starting at $10,000 one-time',
      body: 'Delivered in 14 days with 100% owned infrastructure, optional $1,000/mo maintenance and Company Brain updates. Founding Cohort: $5,000 Founding Client Build (limited spots for public case studies).',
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
      "Abstract thousands of contract clauses before the LOI expires. Flag change-of-control, assignment, and IP gaps across the data room in days instead of weeks. Drafted by agents. Validated by rules. Approved by you.",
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
      tier: 'Standard ADP Infrastructure',
      price: 'Starting at $10,000 one-time',
      body: 'Delivered in 14 days with 100% owned infrastructure, optional $1,000/mo maintenance and Company Brain updates. Founding Cohort: $5,000 Founding Client Build (limited spots for public case studies).',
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
      "Compare carrier quotes side by side before renewal day. Catch coverage gaps, deductible mismatches, and excluded perils before the client signs. Drafted by agents. Validated by rules. Approved by you.",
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
      tier: 'Standard ADP Infrastructure',
      price: 'Starting at $10,000 one-time',
      body: 'Delivered in 14 days with 100% owned infrastructure, optional $1,000/mo maintenance and Company Brain updates. Founding Cohort: $5,000 Founding Client Build (limited spots for public case studies).',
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
      "Validate every document before the container reaches port. Catch weight, value, and HS code mismatches that cause holds and fines. Drafted by agents. Validated by rules. Approved by you.",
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
      tier: 'Standard ADP Infrastructure',
      price: 'Starting at $10,000 one-time',
      body: 'Delivered in 14 days with 100% owned infrastructure, optional $1,000/mo maintenance and Company Brain updates. Founding Cohort: $5,000 Founding Client Build (limited spots for public case studies).',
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
      "Turn a lengthy RFP and discovery dump into a first-draft SOW before the deadline. Catch missed requirements, stale rates, and scope conflicts early. Drafted by agents. Validated by rules. Approved by you.",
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
      tier: 'Standard ADP Infrastructure',
      price: 'Starting at $10,000 one-time',
      body: 'Delivered in 14 days with 100% owned infrastructure, optional $1,000/mo maintenance and Company Brain updates. Founding Cohort: $5,000 Founding Client Build (limited spots for public case studies).',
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
      "Answer enterprise RFPs and security questionnaires in days, not weeks. Catch contradictory answers, non-standard terms, and revenue recognition errors before signature. Drafted by agents. Validated by rules. Approved by you.",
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
      tier: 'Standard ADP Infrastructure',
      price: 'Starting at $10,000 one-time',
      body: 'Delivered in 14 days with 100% owned infrastructure, optional $1,000/mo maintenance and Company Brain updates. Founding Cohort: $5,000 Founding Client Build (limited spots for public case studies).',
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
      "Catch scope creep before it eats your margin and ship client reports on time. Match deliverables to SOWs and flag unapproved changes early. Drafted by agents. Validated by rules. Approved by you.",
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
      tier: 'Standard ADP Infrastructure',
      price: 'Starting at $10,000 one-time',
      body: 'Delivered in 14 days with 100% owned infrastructure, optional $1,000/mo maintenance and Company Brain updates. Founding Cohort: $5,000 Founding Client Build (limited spots for public case studies).',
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
      "Level bids, flag unapproved change orders, and abstract leases in days. Catch scope gaps and missed escalations before hitting the bottom line. Drafted by agents. Validated by rules. Approved by you.",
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
      tier: 'Standard ADP Infrastructure',
      price: 'Starting at $10,000 one-time',
      body: 'Delivered in 14 days with 100% owned infrastructure, optional $1,000/mo maintenance and Company Brain updates. Founding Cohort: $5,000 Founding Client Build (limited spots for public case studies).',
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
      "Turn protocol deviations and regulatory submissions into review-ready packages in days. Catch consent, dosing, and filing gaps before reaching the regulator. Drafted by agents. Validated by rules. Approved by you.",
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
      price: '$15,000 to $50,000 (custom deployment)',
      body: 'Deployed inside your own AWS/Azure/GCP VPC with zero external data movement, custom ERP/VDR integrations, and dedicated engineer support. For regulated, technical, and industrial enterprise.',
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
      "Reconcile bills of materials against quality records and supplier certs before production. Catch revision mismatches, missing certifications, and nonconformance gaps early. Drafted by agents. Validated by rules. Approved by you.",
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
      price: '$15,000 to $50,000 (custom deployment)',
      body: 'Deployed inside your own AWS/Azure/GCP VPC with zero external data movement, custom ERP/VDR integrations, and dedicated engineer support. For regulated, technical, and industrial enterprise.',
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
      "Validate PPAP packages and supplier documents before launch. Catch missing certifications, capability gaps, and part mismatches across the supply base. Drafted by agents. Validated by rules. Approved by you.",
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
      price: '$15,000 to $50,000 (custom deployment)',
      body: 'Deployed inside your own AWS/Azure/GCP VPC with zero external data movement, custom ERP/VDR integrations, and dedicated engineer support. For regulated, technical, and industrial enterprise.',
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
      "Respond to defense RFPs and compliance requirements with confidence. Catch missing certifications, non-compliant clauses, and traceability gaps before submission. Drafted by agents. Validated by rules. Approved by you.",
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
      price: '$15,000 to $50,000 (custom deployment)',
      body: 'Deployed inside your own AWS/Azure/GCP VPC with zero external data movement, custom ERP/VDR integrations, and dedicated engineer support. For regulated, technical, and industrial enterprise.',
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
      "Validate traceability and export documents before shipment. Catch certificate, origin, and quantity mismatches that delay clearance and risk rejection. Drafted by agents. Validated by rules. Approved by you.",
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
      price: '$15,000 to $50,000 (custom deployment)',
      body: 'Deployed inside your own AWS/Azure/GCP VPC with zero external data movement, custom ERP/VDR integrations, and dedicated engineer support. For regulated, technical, and industrial enterprise.',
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
      "Diligence resource estimates and permit packages before the deal closes. Catch data gaps, expired permits, and conflicting claims early in the process. Drafted by agents. Validated by rules. Approved by you.",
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
      price: '$15,000 to $50,000 (custom deployment)',
      body: 'Deployed inside your own AWS/Azure/GCP VPC with zero external data movement, custom ERP/VDR integrations, and dedicated engineer support. For regulated, technical, and industrial enterprise.',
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
]

export function getIndustry(slug: string): IndustryVertical | undefined {
  return INDUSTRIES.find((i) => i.slug === slug)
}
