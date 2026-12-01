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
    businessModel:
      "Accounting, tax, and audit firms bill for compliance, tax preparation, and advisory services across a portfolio of clients. Profitability rises when routine extraction and reconciliation are automated and staff time shifts to review and judgment.",
    bottleneck:
      "Staff spend billable hours re-keying receipts, bank statements, and payroll registers into workpapers. Missing receipts and unmatched entries surface during review and force rework that eats margin.",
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
      "Invoice totals must equal the sum of their line items.",
    ],
    deploymentPricing: {
      tier: "Standard ADP Infrastructure",
      price:
        "Starting at $10,000 one-time (delivered in 14 days, 100% owned infrastructure, optional $1,000/mo maintenance & Company Brain updates). Founding Cohort: $5,000 Founding Client Build (limited spots for public case studies).",
      body:
        "Delivered in 14 days on infrastructure you fully own, with optional monthly maintenance and Company Brain updates.",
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
    businessModel:
      "Private equity and venture capital firms earn management fees and carried interest by sourcing, diligencing, and backing companies. Value creation depends on fast, accurate extraction of financial and ownership signal from founder and seller materials.",
    bottleneck:
      "Analysts manually extract revenue, EBITDA, cash, and ownership from pitch decks, CIMs, and data rooms across hundreds of pages. Reconciliation gaps surface late and threaten deal timelines.",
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
      tier: "Standard ADP Infrastructure",
      price:
        "Starting at $10,000 one-time (delivered in 14 days, 100% owned infrastructure, optional $1,000/mo maintenance & Company Brain updates). Founding Cohort: $5,000 Founding Client Build (limited spots for public case studies).",
      body:
        "Delivered in 14 days on infrastructure you fully own, with optional monthly maintenance and Company Brain updates.",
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
    businessModel:
      "Corporate development teams grow through acquisitions, divestitures, and strategic partnerships. Speed and accuracy in contract review determine whether a deal closes on time.",
    bottleneck:
      "Lawyers and analysts manually read vendor MSAs, employment contracts, IP assignments, and leases across massive data rooms. Clause review becomes the critical path to signing.",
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
      tier: "Standard ADP Infrastructure",
      price:
        "Starting at $10,000 one-time (delivered in 14 days, 100% owned infrastructure, optional $1,000/mo maintenance & Company Brain updates). Founding Cohort: $5,000 Founding Client Build (limited spots for public case studies).",
      body:
        "Delivered in 14 days on infrastructure you fully own, with optional monthly maintenance and Company Brain updates.",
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
    businessModel:
      "Commercial brokers place coverage across carriers and earn commissions on placed premiums. Retention depends on clear, defensible coverage comparisons.",
    bottleneck:
      "Brokers manually extract coverage, limits, deductibles, and exclusions from carrier quotes. Gaps surface late and risk client relationships.",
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
      "Exclusions must be flagged when they remove previously covered risks.",
    ],
    deploymentPricing: {
      tier: "Standard ADP Infrastructure",
      price:
        "Starting at $10,000 one-time (delivered in 14 days, 100% owned infrastructure, optional $1,000/mo maintenance & Company Brain updates). Founding Cohort: $5,000 Founding Client Build (limited spots for public case studies).",
      body:
        "Delivered in 14 days on infrastructure you fully own, with optional monthly maintenance and Company Brain updates.",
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
    businessModel:
      "Freight forwarders move goods across borders and bill for clearance, transport, and handling. Revenue depends on fast, accurate customs filing.",
    bottleneck:
      "Clerks manually re-key bills of lading, invoices, and packing lists. Mismatches cause holds, fines, and demurrage costs.",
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
      tier: "Standard ADP Infrastructure",
      price:
        "Starting at $10,000 one-time (delivered in 14 days, 100% owned infrastructure, optional $1,000/mo maintenance & Company Brain updates). Founding Cohort: $5,000 Founding Client Build (limited spots for public case studies).",
      body:
        "Delivered in 14 days on infrastructure you fully own, with optional monthly maintenance and Company Brain updates.",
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
    businessModel:
      "Consulting firms win work through competitive proposals and bill for expertise delivered. Margin depends on scoping accurately and reusing past deliverables.",
    bottleneck:
      "Consultants spend days parsing RFPs and discovery dumps to build proposals. Scope creep and missed requirements erode margins and client trust.",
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
      tier: "Standard ADP Infrastructure",
      price:
        "Starting at $10,000 one-time (delivered in 14 days, 100% owned infrastructure, optional $1,000/mo maintenance & Company Brain updates). Founding Cohort: $5,000 Founding Client Build (limited spots for public case studies).",
      body:
        "Delivered in 14 days on infrastructure you fully own, with optional monthly maintenance and Company Brain updates.",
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
    businessModel:
      "B2B sales teams win revenue through competitive evaluations and negotiated contracts. Win rates depend on fast, accurate responses to buyer requirements.",
    bottleneck:
      "Sales engineers manually answer security questionnaires and redline MSAs. Slow turnaround costs deals and burns technical talent on paperwork.",
    workflow: {
      input: "Enterprise RFPs, security questionnaires, redlined MSAs, order forms",
      extraction: "Security answer and term extraction",
      validation: "Auto-filled security answers with non-standard liability and payment term alerts",
      output: "Ready-to-send RFP response and redline summary",
    },
    discrepancies: [
      "Security answers must agree with the SOC 2 report.",
      "Liability and indemnity terms must be flagged when they deviate from standard.",
      "Order form payment terms must match the MSA.",
      "Revenue recognition triggers must align with contract language.",
    ],
    deploymentPricing: {
      tier: "Standard ADP Infrastructure",
      price:
        "Starting at $10,000 one-time (delivered in 14 days, 100% owned infrastructure, optional $1,000/mo maintenance & Company Brain updates). Founding Cohort: $5,000 Founding Client Build (limited spots for public case studies).",
      body:
        "Delivered in 14 days on infrastructure you fully own, with optional monthly maintenance and Company Brain updates.",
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
    businessModel:
      "Digital agencies bill for creative, media, and development work under SOWs. Profitability depends on matching deliverables to scope and billing accurately.",
    bottleneck:
      "Account teams manually compare briefs, brand guidelines, and ad exports against SOWs. Scope creep goes unnoticed until margin is gone.",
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
      tier: "Standard ADP Infrastructure",
      price:
        "Starting at $10,000 one-time (delivered in 14 days, 100% owned infrastructure, optional $1,000/mo maintenance & Company Brain updates). Founding Cohort: $5,000 Founding Client Build (limited spots for public case studies).",
      body:
        "Delivered in 14 days on infrastructure you fully own, with optional monthly maintenance and Company Brain updates.",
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
      "Level bids, flag unapproved change orders, and abstract leases in days. Catch scope gaps and missed escalations before they hit the bottom line. Drafted by agents. Validated by rules. Approved by you.",
    businessModel:
      "Construction and real estate firms manage projects, leases, and capital improvements. Profitability depends on accurate pay apps and tight lease control.",
    bottleneck:
      "Project managers manually level subcontractor bids and abstract leases. Unapproved change orders slip through and erode project margins.",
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
      tier: "Standard ADP Infrastructure",
      price:
        "Starting at $10,000 one-time (delivered in 14 days, 100% owned infrastructure, optional $1,000/mo maintenance & Company Brain updates). Founding Cohort: $5,000 Founding Client Build (limited spots for public case studies).",
      body:
        "Delivered in 14 days on infrastructure you fully own, with optional monthly maintenance and Company Brain updates.",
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
      "Turn protocol deviations and regulatory submissions into review-ready packages in days. Catch consent, dosing, and filing gaps before they reach the regulator. Drafted by agents. Validated by rules. Approved by you.",
    businessModel:
      "Biotech and healthcare organizations develop therapies and deliver care under strict regulatory oversight. Value depends on clean trial data, compliant submissions, and audit-ready records.",
    bottleneck:
      "Clinical and regulatory teams manually reconcile protocols, consent forms, lab results, and submission documents. Deviations and filing gaps surface late and risk trial integrity.",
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
      tier: "Regulated / Enterprise Private VPC",
      price:
        "$15,000 to $50,000 custom deployment (Private VPC, zero external data movement, dedicated engineer support).",
      body:
        "Scoped to your compliance requirements and deployed in your private environment with dedicated engineer support.",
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
    businessModel:
      "Manufacturers produce goods to specification and earn margin through yield, quality, and on-time delivery. Profitability depends on accurate BOMs and traceable quality records.",
    bottleneck:
      "Planners and quality teams manually compare BOMs, inspection reports, and supplier certificates across revisions. Mismatches cause scrap, rework, and audit findings.",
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
      tier: "Regulated / Enterprise Private VPC",
      price:
        "$15,000 to $50,000 custom deployment (Private VPC, zero external data movement, dedicated engineer support).",
      body:
        "Scoped to your compliance requirements and deployed in your private environment with dedicated engineer support.",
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
    businessModel:
      "Automotive suppliers and OEMs deliver parts to specification under strict quality standards. Revenue depends on approved PPAPs and reliable supplier performance.",
    bottleneck:
      "Quality engineers manually review PPAP submissions, capability studies, and supplier documents across hundreds of parts. Gaps surface late and delay launches.",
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
      tier: "Regulated / Enterprise Private VPC",
      price:
        "$15,000 to $50,000 custom deployment (Private VPC, zero external data movement, dedicated engineer support).",
      body:
        "Scoped to your compliance requirements and deployed in your private environment with dedicated engineer support.",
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
    businessModel:
      "Defense contractors win programs through competitive proposals and deliver under strict compliance regimes. Revenue depends on accurate, compliant submissions and traceable deliverables.",
    bottleneck:
      "Proposal and compliance teams manually parse RFPs, DFARS clauses, and certification requirements. Missed requirements delay awards and risk compliance findings.",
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
      tier: "Regulated / Enterprise Private VPC",
      price:
        "$15,000 to $50,000 custom deployment (Private VPC, zero external data movement, dedicated engineer support).",
      body:
        "Scoped to your compliance requirements and deployed in your private environment with dedicated engineer support.",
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
    businessModel:
      "Agritech and food exporters move perishable goods across borders and earn margin through volume and compliance. Revenue depends on clean traceability and timely export documentation.",
    bottleneck:
      "Export clerks manually reconcile certificates, origin documents, and quantity records across shipments. Mismatches cause rejections, fines, and spoilage.",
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
      tier: "Regulated / Enterprise Private VPC",
      price:
        "$15,000 to $50,000 custom deployment (Private VPC, zero external data movement, dedicated engineer support).",
      body:
        "Scoped to your compliance requirements and deployed in your private environment with dedicated engineer support.",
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
    businessModel:
      "Mining and natural resources firms develop assets through exploration, permitting, and production. Value depends on credible resource estimates and compliant permitting.",
    bottleneck:
      "Geologists and analysts manually reconcile assay reports, resource estimates, and permit files. Gaps surface late and threaten project timelines and valuations.",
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
      tier: "Regulated / Enterprise Private VPC",
      price:
        "$15,000 to $50,000 custom deployment (Private VPC, zero external data movement, dedicated engineer support).",
      body:
        "Scoped to your compliance requirements and deployed in your private environment with dedicated engineer support.",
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
