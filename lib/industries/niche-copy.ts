export interface NicheCopy {
  title: string
  harnessName: string
  problem: string
  solution: string
  outcome: string
  primaryPainPoint?: string
  recommendedStartingPillar?: 'Company Brain' | 'Agentic Document Processing' | 'Agent Factory Harness'
  workflowLink?: string
}

export const NICHE_COPY: Record<string, NicheCopy> = {
  'accounting-tax-audit': {
    title: 'Accounting, Tax & Audit Firms',
    harnessName: 'The Close & Tie-Out Harness',
    problem: 'Senior accountants waste hundreds of hours manually chasing receipts, matching entries, and hunting for tie-out gaps across messy client drives.',
    solution: 'We deploy a Company Harness inside your Google Drive, Excel, and approval workflow, with a Company Brain encoding GAAP rules, firm tie-out logic, and client records, plus Role-Specific Skills Packs, a Governed MCP Tool Mesh, a Sandboxed Agent Computer, and Human-in-the-Loop Approval Gates. Autonomous agents extract, cross-check, and flag anomalies; every action pauses at a One-Click Slack & Telegram Approval Gate before touching final workpapers.',
    outcome: 'Compress month-end close from weeks to days with clickable bounding-box proof and no manual copy-pasting.',
  },
  'pe-vc-deal-teams': {
    title: 'PE & VC Deal Teams',
    harnessName: 'The Diligence Harness',
    problem: 'Analysts burn diligence sprints hand-scanning data rooms, chasing missing schedules, and reconciling model claims against primary documents.',
    solution: 'We deploy a Company Harness directly into your VDR, spreadsheets, and CRM, with a Company Brain holding your deal thesis, underwriting standards, and prior memos, Role-Specific Skills Packs for diligence, a Governed MCP Tool Mesh, a Sandboxed Agent Computer, and Human-in-the-Loop Approval Gates. Agents extract, cross-check, and flag red flags; partners approve what moves into the memo.',
    outcome: 'Turn a full data-room review into a defensible red-flag matrix before the term sheet is signed.',
  },
  'ma-corporate-dev': {
    title: 'M&A & Corporate Development',
    harnessName: 'The Deal-Room Harness',
    problem: 'Deal teams lose signal in sprawling rooms, missing hidden amendments, inconsistent contract language, and last-minute reps-and-warranties conflicts.',
    solution: 'We deploy a Company Harness inside your VDR and contract system, with a Company Brain storing your clause playbook, approved fallbacks, acquisition policy, and target knowledge, plus Role-Specific Skills Packs, a Governed MCP Tool Mesh, a Sandboxed Agent Computer, and Human-in-the-Loop Approval Gates. Agents abstract, compare, and route exceptions; you approve every output.',
    outcome: 'Clear contract risk earlier and compress weeks of abstract work into a verified clause matrix.',
  },
  'commercial-insurance': {
    title: 'Commercial Insurance Brokers',
    harnessName: 'The Policy & Quote Harness',
    problem: 'Renewal teams drown in carrier quotes, missing endorsements, coverage gaps, and last-minute policy corrections across email chains.',
    solution: 'We deploy a Company Harness across your email, Drive, and CRM, with a Company Brain encoding your underwriting preferences, client histories, and required endorsements, Role-Specific Skills Packs for renewal and placement, a Governed MCP Tool Mesh, a Sandboxed Agent Computer, and Human-in-the-Loop Approval Gates. Agents compare quotes, flag gaps, and draft client summaries; you approve what is sent.',
    outcome: 'Renew cleaner policies faster with fewer missed exclusions and less manual comparison.',
  },
  'logistics-freight': {
    title: 'Logistics & Freight Forwarders',
    harnessName: 'The Customs & Manifest Harness',
    problem: 'Operations teams stop containers and risk fines over weight, value, HS code, and origin mismatches buried across paperwork.',
    solution: 'We deploy a Company Harness into your TMS, inbox, and spreadsheets, with a Company Brain holding carrier rules, customs requirements, lane playbooks, and shipment history, Role-Specific Skills Packs, a Governed MCP Tool Mesh, a Sandboxed Agent Computer, and Human-in-the-Loop Approval Gates. Agents validate manifests, reconcile invoices, and flag blocks; your team approves release.',
    outcome: 'Prevent holds and fines while keeping clearance moving.',
  },
  'consulting-advisory': {
    title: 'Consulting & Advisory Firms',
    harnessName: 'The RFP & Discovery Harness',
    problem: 'Consultants waste billable margin on repetitive RFPs, scattered discovery notes, stale proposals, and scope conflicts.',
    solution: 'We deploy a Company Harness into your Drive, CRM, and proposal tools, with a Company Brain storing your methodology, rate cards, proof points, and past scopes, Role-Specific Skills Packs, a Governed MCP Tool Mesh, a Sandboxed Agent Computer, and Human-in-the-Loop Approval Gates. Agents draft, reconcile requirements, and check scope; partners approve final client output.',
    outcome: 'Win faster without sacrificing specificity or margin.',
  },
  'b2b-sales-revops': {
    title: 'B2B Sales & Enterprise Revenue',
    harnessName: 'The RevOps & Contract Harness',
    problem: 'Revenue teams lose time on RFPs, contradictory contract terms, revenue-recognition mismatches, and stalled approvals.',
    solution: 'We deploy a Company Harness inside Salesforce, Slack, and your contract repository, with a Company Brain holding pricing, discount rules, CPQ thresholds, and approved language, Role-Specific Skills Packs, a Governed MCP Tool Mesh, a Sandboxed Agent Computer, and Human-in-the-Loop Approval Gates. Agents draft, validate, and route; your team approves what reaches the client.',
    outcome: 'Shorten sales cycles while protecting margin and compliance.',
  },
  'digital-creative-agencies': {
    title: 'Digital & Creative Agencies',
    harnessName: 'The Client Intake & Scope Harness',
    problem: 'Agencies leak profit to scope creep, unclear SOWs, revision loops, and disconnected handoffs across tools.',
    solution: 'We deploy a Company Harness across client intake, Drive, and project tools, with a Company Brain storing your SOW templates, brand standards, deliverable checklists, and approval rules, Role-Specific Skills Packs, a Governed MCP Tool Mesh, a Sandboxed Agent Computer, and Human-in-the-Loop Approval Gates. Agents draft briefs, track changes, and flag creep; you approve final deliverables.',
    outcome: 'Protect margin and deliver on time with fewer client surprises.',
  },
  'construction-real-estate': {
    title: 'Construction & Commercial Real Estate',
    harnessName: 'The Draw & Underwriting Harness',
    problem: 'Project teams chase missing draws, unapproved change orders, lease abstractions, and escalation clauses across scattered files.',
    solution: 'We deploy a Company Harness across your draws, lease repository, and finance tools, with a Company Brain holding your underwriting model, approved changes, lease rules, and site records, Role-Specific Skills Packs, a Governed MCP Tool Mesh, a Sandboxed Agent Computer, and Human-in-the-Loop Approval Gates. Agents abstract, reconcile, and flag gaps; approvers sign off.',
    outcome: 'Cut hidden scope and bottom-line leakage before bids and closings.',
  },
  'biotech-healthcare': {
    title: 'Biotech & Healthcare',
    harnessName: 'The Regulatory & Trial Harness',
    problem: 'Regulatory teams spend weeks assembling submissions, hunting consent gaps, dosing inconsistencies, and filing misses.',
    solution: 'We deploy a Company Harness inside your trial stack, with a Company Brain encoding FDA and SEC regulations, protocols, site requirements, and company policy, Role-Specific Skills Packs, a Governed MCP Tool Mesh, a Sandboxed Agent Computer, and Human-in-the-Loop Approval Gates. Agents draft, reconcile, and flag issues; qualified reviewers approve submissions.',
    outcome: 'Produce review-ready packages with clearer proof and fewer last-minute gaps.',
  },
  manufacturing: {
    title: 'Manufacturing',
    harnessName: 'The BOM & Quality Harness',
    problem: 'Quality and procurement teams reconcile BOM revisions, missing certifications, nonconformance reports, and supplier evidence manually.',
    solution: 'We deploy a Company Harness across your ERP, quality system, and Drive, with a Company Brain holding drawings, revision history, supplier quality requirements, and your nonconformance rules, Role-Specific Skills Packs, a Governed MCP Tool Mesh, a Sandboxed Agent Computer, and Human-in-the-Loop Approval Gates. Agents match records, flag mismatches, and draft dispositions; you approve release.',
    outcome: 'Catch quality and traceability issues earlier with fewer production stops.',
  },
  'automotive-supply-chain': {
    title: 'Automotive & Supply Chain',
    harnessName: 'The PPAP & Supplier Harness',
    problem: 'Launch teams drown in PPAP packets, missing supplier certs, capability gaps, and part-number mismatches.',
    solution: 'We deploy a Company Harness across your supplier portal, ERP, and quality records, with a Company Brain holding PPAP standards, part requirements, change-control rules, and supplier history, Role-Specific Skills Packs, a Governed MCP Tool Mesh, a Sandboxed Agent Computer, and Human-in-the-Loop Approval Gates. Agents validate evidence, flag deficiencies, and draft review packs; you approve launch readiness.',
    outcome: 'Cut supplier rework and prevent launch delays.',
  },
  'defense-tech': {
    title: 'Defense Tech & Contractors',
    harnessName: 'The Defense RFP & Compliance Harness',
    problem: 'Capture teams lose proposals over missing certifications, non-compliant clauses, CUI handling, and traceability gaps.',
    solution: 'We deploy a Private VPC Company Harness inside your secure environment, with a Company Brain encoding compliance rules, past responses, certification evidence, and submission checklists, Role-Specific Skills Packs, a Governed MCP Tool Mesh, a Sandboxed Agent Computer, and Human-in-the-Loop Approval Gates. Agents draft, trace, and flag risk; authorized approvers submit.',
    outcome: 'Increase win rate without sacrificing security or auditability.',
  },
  agritech: {
    title: 'Agritech & Food Export',
    harnessName: 'The Agri-Traceability & Export Harness',
    problem: 'Export teams risk rejection over certificate, origin, quantity, phytosanitary, and traceability mismatches.',
    solution: 'We deploy a Company Harness across your shipment records, certificate repository, and inbox, with a Company Brain holding export requirements, supplier certifications, lot records, and destination rules, Role-Specific Skills Packs, a Governed MCP Tool Mesh, a Sandboxed Agent Computer, and Human-in-the-Loop Approval Gates. Agents reconcile, flag, and draft; your team approves shipment.',
    outcome: 'Clear exports faster and reduce rejection risk.',
  },
  'natural-resources-mining': {
    title: 'Natural Resources & Mining',
    harnessName: 'The Resource & Permit Diligence Harness',
    problem: 'Resource teams drown in permits, expired licenses, resource-estimate conflicts, environmental filings, and missing evidence.',
    solution: 'We deploy a Company Harness inside your permit repository, engineering stack, and legal tools, with a Company Brain holding regulatory requirements, site records, estimate methodology, and permit history, Role-Specific Skills Packs, a Governed MCP Tool Mesh, a Sandboxed Agent Computer, and Human-in-the-Loop Approval Gates. Agents diligence, reconcile, and flag; owners approve.',
    outcome: 'Make diligence defensible and reduce permit surprises.',
  },
  'legal-compliance': {
    title: 'Legal & Compliance Operations',
    harnessName: 'The Contract & Matter Harness',
    problem: 'Legal teams waste capacity on missing exhibits, hidden amendments, KYC gaps, non-standard clauses, and obligation tracking.',
    solution: 'We deploy a Company Harness inside your DMS, Google Drive, and Slack, with a Company Brain holding firm playbooks, fallback clauses, privileged-matter rules, and KYC requirements, Role-Specific Skills Packs, a Governed MCP Tool Mesh, a Sandboxed Agent Computer, and Human-in-the-Loop Approval Gates. Agents extract, compare, and flag; qualified attorneys approve.',
    outcome: 'Reduce malpractice risk and produce audit-ready matter packets faster.',
  },
  'recruitment-talent-networks': {
    title: 'Recruitment Agencies & Talent Networks',
    harnessName: 'The Candidate & Placement Harness',
    problem: 'Recruiters waste time re-keying CVs, chasing credentials, verifying right-to-work, and checking candidates against client requirements.',
    solution: 'We deploy a Company Harness inside your ATS, Drive, and Slack, with a Company Brain holding requisitions, screening rules, credential standards, and client submission formats, Role-Specific Skills Packs, a Governed MCP Tool Mesh, a Sandboxed Agent Computer, and Human-in-the-Loop Approval Gates. Agents parse, verify, and match; you approve submissions.',
    outcome: 'Speed submissions and reduce failed placements without losing rigor.',
  },
  'energy-utilities': {
    title: 'Energy & Utilities',
    harnessName: 'The Grid, Lease & Permit Harness',
    problem: 'Project teams face permitting delays, contract mismatches, out-of-spec readings, EPC change-order gaps, and lease reconciliation failures.',
    solution: 'We deploy a Private VPC Company Harness inside your engineering and legal stack, with a Company Brain holding NERC requirements, permit rules, title records, lease terms, and EPC caps, Role-Specific Skills Packs, a Governed MCP Tool Mesh, a Sandboxed Agent Computer, and Human-in-the-Loop Approval Gates. Agents extract, reconcile, and flag; approvers clear projects.',
    outcome: 'Cut carrying costs and compliance risk before projects reach construction.',
  },
  'wealth-management-family-offices': {
    title: 'Wealth Management & Family Offices',
    harnessName: 'The Portfolio & Tax-Packet Harness',
    problem: 'Advisors chase late K-1s, key capital calls manually, reconcile custodians, and verify wire instructions against trusts.',
    solution: 'We deploy a Private VPC Company Harness across custodian portals, Drive, and your portfolio tracker, with a Company Brain holding trust agreements, wire rules, portfolio requirements, and client policy, Role-Specific Skills Packs, a Governed MCP Tool Mesh, a Sandboxed Agent Computer, and Human-in-the-Loop Approval Gates. Agents reconcile, flag, and assemble; advisors approve.',
    outcome: 'Produce audit-ready tax packets and protect client assets.',
  },
  'mortgage-lenders-title-companies': {
    title: 'Mortgage Lenders & Title Companies',
    harnessName: 'The Loan File & Closing Harness',
    problem: 'Underwriting teams reconcile income manually, catch missing title endorsements too late, and fix closing disclosure errors after review.',
    solution: 'We deploy a Company Harness inside your LOS and title platform, with a Company Brain holding underwriting rules, title requirements, disclosure formats, and closing checklists, Role-Specific Skills Packs, a Governed MCP Tool Mesh, a Sandboxed Agent Computer, and Human-in-the-Loop Approval Gates. Agents extract, reconcile, and flag; underwriters and closers approve.',
    outcome: 'Clear loans faster with fewer closing surprises.',
  },
  'clinical-research-organizations': {
    title: 'Clinical Research Organizations (CROs) & Pharma',
    harnessName: 'The eTMF & Trial Compliance Harness',
    problem: 'Trial teams audit incomplete site binders, expired investigator credentials, protocol deviations, missing consent forms, and FDA 1572 gaps.',
    solution: 'We deploy a Private VPC Company Harness inside your eTMF and trial stack, with a Company Brain holding protocol requirements, IRB rules, FDA 1572 requirements, site evidence, and monitoring checklists, Role-Specific Skills Packs, a Governed MCP Tool Mesh, a Sandboxed Agent Computer, and Human-in-the-Loop Approval Gates. Agents audit, track, and flag; qualified reviewers approve.',
    outcome: 'Produce audit-ready eTMF submissions with clearer compliance proof.',
  },
  'it-services-msps': {
    title: 'IT Services & Managed Service Providers (MSPs)',
    harnessName: 'The Ticket, SLA & Billing Harness',
    problem: 'Requests arrive by phone, email, chat, portal, and text. Some become tickets, many do not. SLA clocks are discovered after a breach, change requests go unbilled, and recurring billing is reconciled by hand.',
    solution: 'We deploy a Company Harness across your PSA, RMM, inbox, and contracts, with a Company Brain holding client agreements, SLA terms, device context, and approved runbooks, Role-Specific Skills Packs, a Governed MCP Tool Mesh, and Slack or Telegram approval gates. Agents capture, triage, gather missing context, track SLA risk, log changes, and prepare billing evidence; technicians and service managers approve.',
    outcome: 'Recover unbilled work, protect SLA margin, and send complete invoices sooner.',
  },
  'bpo-back-office-operations': {
    title: 'BPOs & Back Office Operations Firms',
    harnessName: 'The Volume, Quality & Margin Harness',
    problem: 'High volumes of client tickets, documents, and data entry requests run against client specific SOPs. Exceptions hide, quality samples are thin, contract volume is hard to prove, and margin erodes quietly.',
    solution: 'We deploy a Company Harness across your delivery queue, client portals, and document systems, with a permissioned Company Brain per client, SOP versioned Skills Packs, Governed MCP tools, and Slack or Telegram approval gates. Agents process, check quality, log exceptions, and prepare billing support; your team handles exceptions and client relationships.',
    outcome: 'Protect margin per client with governed throughput, quality evidence, and billing support.',
  },
}

const STARTING_PILLAR: Record<string, 'Company Brain' | 'Agentic Document Processing' | 'Agent Factory Harness'> = {
  'accounting-tax-audit': 'Agentic Document Processing',
  'pe-vc-deal-teams': 'Agentic Document Processing',
  'ma-corporate-dev': 'Agentic Document Processing',
  'commercial-insurance': 'Agentic Document Processing',
  'legal-compliance': 'Agentic Document Processing',
  'mortgage-lenders-title-companies': 'Agentic Document Processing',
  'clinical-research-organizations': 'Agentic Document Processing',
  'export-import-customs-trade-compliance': 'Agentic Document Processing',
  'b2b-sales-revops': 'Agent Factory Harness',
  'consulting-advisory': 'Agent Factory Harness',
  'digital-creative-agencies': 'Agent Factory Harness',
  'recruitment-talent-networks': 'Agent Factory Harness',
  'defense-tech': 'Agent Factory Harness',
  'government-contractors-grant-funded-research': 'Agent Factory Harness',
  manufacturing: 'Agent Factory Harness',
  'energy-utilities': 'Agent Factory Harness',
  'logistics-freight': 'Company Brain',
  'construction-real-estate': 'Company Brain',
  'biotech-healthcare': 'Company Brain',
  'automotive-supply-chain': 'Company Brain',
  agritech: 'Company Brain',
  'natural-resources-mining': 'Company Brain',
  'wealth-management-family-offices': 'Company Brain',
  'architecture-engineering-infrastructure': 'Company Brain',
  'it-services-msps': 'Agent Factory Harness',
  'bpo-back-office-operations': 'Agent Factory Harness',
}

const DOMAIN_EXPERT_AGENT_LAYER =
  'Start with one high-value workflow. Scale to a company-wide knowledge workforce. Forward Deployed Operators train Domain-Trained Expert Agents that sit on top of the Company Harness with explicit jobs, cited evidence standards, numeric checks, approval thresholds, handoffs, and evaluation. Every Slack or Telegram approval, edit, or rejection feeds back into SKILL.md and the evaluation set. We score completion, accuracy, citation quality, edge-case accuracy, rework, reviewer time, escalation rate, customer outcomes, and cost per completed task, not just text volume. ADP Document Harnesses remain the document-reconciliation module for high-volume evidence and tie-outs.'

export function nicheCopyFor(slug: string, fallbackTitle: string, fallbackHarness: string): NicheCopy {
  const base = NICHE_COPY[slug] ?? {
    title: fallbackTitle,
    harnessName: fallbackHarness,
    problem: 'Repetitive document work consumes expert capacity and creates hidden rework.',
    solution: 'We deploy a Company Harness inside your existing stack, with a Company Brain holding your rules and records, Role-Specific Skills Packs, a Governed MCP Tool Mesh, a Sandboxed Agent Computer, and Human-in-the-Loop Approval Gates. Agents execute; your team approves.',
    outcome: 'Reclaim capacity while keeping control and proof.',
  }
  const documentHeavy = /document|pdf|invoice|contract|transcript|data room|financial|policy|claim|evidence|report/i.test(`${base.problem} ${base.solution}`)
  return {
    ...base,
    primaryPainPoint: base.primaryPainPoint ?? base.problem,
    recommendedStartingPillar: base.recommendedStartingPillar ?? STARTING_PILLAR[slug] ?? (documentHeavy ? 'Agentic Document Processing' : 'Company Brain'),
    workflowLink: base.workflowLink ?? '/workflows',
    solution: `${base.solution} ${DOMAIN_EXPERT_AGENT_LAYER}`,
  }
}
