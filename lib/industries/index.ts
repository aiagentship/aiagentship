import type { IndustryVertical } from "./types.ts"

export const INDUSTRIES: IndustryVertical[] = [
  {
    slug: "venture-capital",
    name: "VC & Venture Capital Deal Teams",
    docType: "IC Memo",
    heroSub:
      "Turn a founder's data room into an IC-ready memo in hours, not weeks. Drafted by agents. Validated by rules. Approved by you.",
    businessModel:
      "Venture firms earn management fees and carried interest by sourcing, diligencing, and backing early-stage companies. Partners deploy capital across a portfolio and rely on associates to surface signal from noisy founder materials.",
    bottleneck:
      "Associates spend days re-keying pitch decks, SAFE notes, and cap tables into a single memo. That manual cross-checking burns partner bandwidth and delays investment decisions by weeks.",
    workflow: {
      input: "Pitch decks, SAFE notes, cap tables, founder data rooms",
      extraction: "Multi-model vision extraction of revenue, burn, runway, and ownership",
      validation: "ARR/burn cross-reconciliation, pro-rata/dilution rule checks",
      output: "1-page IC Memo + cited Excel summary",
    },
    discrepancies: [
      "A Series A deck overstated ARR by $1.2M because annualized monthly revenue included one-time services.",
      "A SAFE's pro-rata side letter was missed, understating a founder's dilution by 4.5%.",
      "Two cap tables disagreed on option-pool size, creating a $600K valuation gap at closing.",
    ],
    faqs: [
      {
        q: "How is our deal data protected?",
        a: "Documents are processed under a zero-data-retention policy; raw files are never stored or used for training. Extracted fields are encrypted at rest and in transit.",
      },
      {
        q: "Can we deploy in our own VPC?",
        a: "Yes. Private VPC deployment keeps all processing inside your network boundary, with no data leaving your environment.",
      },
      {
        q: "Which tools does it integrate with?",
        a: "It connects to your data rooms, CRM, and spreadsheet workflows, and exports cited Excel summaries and memo drafts ready for review.",
      },
    ],
  },
  {
    slug: "private-equity",
    name: "Private Equity (PE) Deal Teams",
    docType: "Diligence Red-Flag Matrix",
    heroSub:
      "Compress weeks of financial diligence into a defensible red-flag matrix. Drafted by agents. Validated by rules. Approved by you.",
    businessModel:
      "Private equity firms buy, operate, and exit companies using leveraged buyouts and operational improvements. Value creation depends on rigorous diligence across financial, commercial, and operational dimensions.",
    bottleneck:
      "Analysts manually extract revenue, EBITDA, and cash from CIMs and QoE workbooks across hundreds of pages. Reconciliation gaps surface late and threaten deal timelines.",
    workflow: {
      input: "CIMs, Quality of Earnings (QoE) workbooks, bank statements, customer cohort tables",
      extraction: "Revenue, EBITDA, and cash extraction with bounding boxes",
      validation: "Revenue-to-cash reconciliation, customer concentration alerts",
      output: "Diligence red-flag matrix + model inputs",
    },
    discrepancies: [
      "A QoE workbook showed $3.4M of recurring revenue that bank deposits did not support.",
      "Customer concentration was understated because two subsidiaries shared one parent account.",
      "EBITDA adjustments included $890K of non-recurring costs that recurred in three consecutive quarters.",
    ],
    faqs: [
      {
        q: "How is our deal data protected?",
        a: "Documents are processed under a zero-data-retention policy; raw files are never stored or used for training. Extracted fields are encrypted at rest and in transit.",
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
    slug: "mergers-acquisitions",
    name: "M&A & Corporate Development",
    docType: "Clause Abstraction Table",
    heroSub:
      "Abstract thousands of contract clauses before the LOI expires. Drafted by agents. Validated by rules. Approved by you.",
    businessModel:
      "Corporate development teams grow through acquisitions, divestitures, and strategic partnerships. Speed and accuracy in contract review determine whether a deal closes on time.",
    bottleneck:
      "Lawyers and analysts manually read vendor MSAs, employment contracts, IP assignments, and leases across massive data rooms. Clause review becomes the critical path to signing.",
    workflow: {
      input: "Vendor MSAs, employment contracts, IP assignments, leases, disclosure schedules",
      extraction: "Clause and term extraction across 1,000+ files",
      validation: "Change-of-control & assignment clause detection",
      output: "Clause abstraction table with page bounding boxes",
    },
    discrepancies: [
      "An IP assignment omitted a key engineer's inventions, leaving a $5M asset unassigned.",
      "A change-of-control clause in a vendor MSA triggered a $1.2M termination fee post-close.",
      "A lease assignment required landlord consent that was never obtained, delaying close by 30 days.",
    ],
    faqs: [
      {
        q: "How is our deal data protected?",
        a: "Documents are processed under a zero-data-retention policy; raw files are never stored or used for training. Extracted fields are encrypted at rest and in transit.",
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
    slug: "accounting-audit",
    name: "Accounting, Tax & Audit Firms",
    docType: "Audit Workpapers",
    heroSub:
      "Turn a client's shoebox into audit-ready workpapers in a fraction of the time. Drafted by agents. Validated by rules. Approved by you.",
    businessModel:
      "Accounting and audit firms bill hours for compliance, tax preparation, and advisory services. Profitability rises when routine extraction and reconciliation are automated.",
    bottleneck:
      "Staff spend billable hours re-keying receipts, bank statements, and payroll registers into workpapers. Missing receipts and unmatched entries surface during review and rework.",
    workflow: {
      input: "Client shoebox PDFs, scanned receipts, multi-bank statements, payroll registers, trial balances",
      extraction: "Ledger and transaction extraction with source coordinates",
      validation: "Automated ledger matching, missing receipt flagging",
      output: "Audit-ready Excel workpapers with source page links",
    },
    discrepancies: [
      "A client's Q3 payroll register omitted $47K of contractor payments, creating a tax underpayment risk.",
      "Three duplicate receipts totaled $12.6K of inflated expense claims in a single quarter.",
      "A bank statement's ending balance differed from the trial balance by $89K due to an unrecorded wire.",
    ],
    faqs: [
      {
        q: "How is our deal data protected?",
        a: "Documents are processed under a zero-data-retention policy; raw files are never stored or used for training. Extracted fields are encrypted at rest and in transit.",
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
    docType: "Statement of Work",
    heroSub:
      "Turn a 100-page RFP into a first-draft SOW before the deadline. Drafted by agents. Validated by rules. Approved by you.",
    businessModel:
      "Consulting firms win work through competitive proposals and bill for expertise delivered. Margin depends on scoping accurately and reusing past deliverables.",
    bottleneck:
      "Consultants spend days parsing RFPs and discovery dumps to build proposals. Scope creep and missed requirements erode margins and client trust.",
    workflow: {
      input: "100-page RFPs, client discovery dumps, past proposals, rate cards",
      extraction: "Requirement, scope, and pricing extraction",
      validation: "Compliance matrix mapping, case-study matching",
      output: "First-draft SOW, pricing table, and scope-creep risk brief",
    },
    discrepancies: [
      "An RFP's hidden compliance requirement was missed, costing $250K in rework after award.",
      "A rate card applied outdated 2023 rates, underpricing a $1.8M engagement by 12%.",
      "Two proposal drafts conflicted on deliverable counts, creating a $90K scope gap.",
    ],
    faqs: [
      {
        q: "How is our deal data protected?",
        a: "Documents are processed under a zero-data-retention policy; raw files are never stored or used for training. Extracted fields are encrypted at rest and in transit.",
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
    slug: "b2b-sales",
    name: "B2B Sales & Enterprise Revenue Teams",
    docType: "RFP Response",
    heroSub:
      "Answer enterprise RFPs and security questionnaires in days, not weeks. Drafted by agents. Validated by rules. Approved by you.",
    businessModel:
      "B2B sales teams win revenue through competitive evaluations and negotiated contracts. Win rates depend on fast, accurate responses to buyer requirements.",
    bottleneck:
      "Sales engineers manually answer SOC2 questionnaires and redline MSAs. Slow turnaround costs deals and burns technical talent on paperwork.",
    workflow: {
      input: "Enterprise RFPs, security questionnaires (SOC2/ISO), redlined MSAs, order forms",
      extraction: "Security answer and term extraction",
      validation: "Auto-filled security answers, non-standard liability/payment term alerts",
      output: "Ready-to-send RFP response & redline summary",
    },
    discrepancies: [
      "A security questionnaire answer contradicted the SOC2 report, delaying a $2M deal by 6 weeks.",
      "A redlined MSA slipped in unlimited liability that cost $400K in unplanned exposure.",
      "An order form's payment terms were misread, creating a $150K revenue recognition error.",
    ],
    faqs: [
      {
        q: "How is our deal data protected?",
        a: "Documents are processed under a zero-data-retention policy; raw files are never stored or used for training. Extracted fields are encrypted at rest and in transit.",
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
    slug: "digital-agencies",
    name: "Digital & Creative Agencies",
    docType: "SOW & Client Report",
    heroSub:
      "Catch scope creep before it eats your margin and ship client reports on time. Drafted by agents. Validated by rules. Approved by you.",
    businessModel:
      "Digital agencies bill for creative, media, and development work under SOWs. Profitability depends on matching deliverables to scope and billing accurately.",
    bottleneck:
      "Account teams manually compare briefs, brand guidelines, and ad exports against SOWs. Scope creep goes unnoticed until margin is gone.",
    workflow: {
      input: "Client briefs, brand guidelines, ad platform exports, SOWs",
      extraction: "Deliverable and metric extraction",
      validation: "Scope-creep detection, deliverable vs. SOW matching",
      output: "Approved SOWs & client reports",
    },
    discrepancies: [
      "An unapproved change order added $60K of design work that was never billed.",
      "Ad platform exports showed 18 deliverables against a 12-deliverable SOW.",
      "A brand guideline conflict caused a $25K reprint after launch.",
    ],
    faqs: [
      {
        q: "How is our deal data protected?",
        a: "Documents are processed under a zero-data-retention policy; raw files are never stored or used for training. Extracted fields are encrypted at rest and in transit.",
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
    slug: "commercial-insurance",
    name: "Commercial Insurance Brokers",
    docType: "Coverage Comparison Matrix",
    heroSub:
      "Compare 80-page carrier quotes side by side before renewal day. Drafted by agents. Validated by rules. Approved by you.",
    businessModel:
      "Commercial brokers place coverage across carriers and earn commissions on placed premiums. Retention depends on clear, defensible coverage comparisons.",
    bottleneck:
      "Brokers manually extract coverage, limits, deductibles, and exclusions from carrier quotes. Gaps surface late and risk client relationships.",
    workflow: {
      input: "80-page carrier policy quotes, loss runs, ACORD forms, schedules of values",
      extraction: "Coverage, limit, deductible, exclusion extraction",
      validation: "Side-by-side policy comparison, exclusion & deductible gap detection",
      output: "Client-ready coverage comparison matrix",
    },
    discrepancies: [
      "A carrier quote excluded flood coverage that the expiring policy included, creating a $2M uninsured exposure.",
      "A deductible was listed as $25K in one quote and $100K in another for the same peril.",
      "A schedule of values understated building replacement cost by $4.5M.",
    ],
    faqs: [
      {
        q: "How is our deal data protected?",
        a: "Documents are processed under a zero-data-retention policy; raw files are never stored or used for training. Extracted fields are encrypted at rest and in transit.",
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
    docType: "Customs Clearance Packet",
    heroSub:
      "Validate every document before the container reaches port. Drafted by agents. Validated by rules. Approved by you.",
    businessModel:
      "Freight forwarders move goods across borders and bill for clearance, transport, and handling. Revenue depends on fast, accurate customs filing.",
    bottleneck:
      "Clerks manually re-key bills of lading, invoices, and packing lists. Mismatches cause holds, fines, and demurrage costs.",
    workflow: {
      input: "Bills of lading, commercial invoices, packing lists, certificates of origin",
      extraction: "Weight, value, HS code extraction",
      validation: "Cross-document weight/value/HS code validation before port arrival",
      output: "Customs-ready clearance packet",
    },
    discrepancies: [
      "A bill of lading listed 12,000 kg while the invoice showed 14,200 kg, triggering a customs hold.",
      "An HS code mismatch added $38K in unexpected duties on a single shipment.",
      "A certificate of origin listed the wrong country, risking a $15K penalty.",
    ],
    faqs: [
      {
        q: "How is our deal data protected?",
        a: "Documents are processed under a zero-data-retention policy; raw files are never stored or used for training. Extracted fields are encrypted at rest and in transit.",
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
    slug: "construction-real-estate",
    name: "Construction & Commercial Real Estate",
    docType: "Pay-App & Lease Summary",
    heroSub:
      "Level bids, flag unapproved change orders, and abstract leases in days. Drafted by agents. Validated by rules. Approved by you.",
    businessModel:
      "Construction and real estate firms manage projects, leases, and capital improvements. Profitability depends on accurate pay apps and tight lease control.",
    bottleneck:
      "Project managers manually level subcontractor bids and abstract leases. Unapproved change orders slip through and erode project margins.",
    workflow: {
      input: "Subcontractor bids, change orders, AIA pay apps, commercial leases",
      extraction: "Bid, change-order, and lease-term extraction",
      validation: "Bid leveling, unapproved change-order flagging, lease abstract reconciliation",
      output: "Approved pay-app & lease summary",
    },
    discrepancies: [
      "An unapproved change order added $180K to a project without owner sign-off.",
      "Bid leveling revealed a $95K scope gap between the low and high subcontractor bids.",
      "A lease abstract missed a $60K annual escalation clause, creating a shortfall.",
    ],
    faqs: [
      {
        q: "How is our deal data protected?",
        a: "Documents are processed under a zero-data-retention policy; raw files are never stored or used for training. Extracted fields are encrypted at rest and in transit.",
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
]

export function getIndustry(slug: string): IndustryVertical | undefined {
  return INDUSTRIES.find((i) => i.slug === slug)
}
