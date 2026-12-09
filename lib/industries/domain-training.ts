export type DomainTraining = {
  tribal: string
  corpus: string
  flagship: string
  hitl: string
}

/**
 * Per-vertical training context for the Domain-Trained Expert Agent section.
 * Each entry covers what generic models get wrong, what we train on, the
 * flagship workflow, and the human checkpoint that feeds the next run.
 */
export const DOMAIN_TRAINING: Record<string, DomainTraining> = {
  'accounting-tax-audit': {
    tribal: 'Generic models miss firm-specific materiality, workpaper conventions, and the quiet difference between a timing item and a real exception.',
    corpus: 'GAAP and tax rules, firm tie-out logic, prior workpapers, client charts of accounts, and approval thresholds.',
    flagship: 'Month-end close: collect statements and receipts, reconcile ledgers, flag missing support, and draft audit-ready workpapers with source page links.',
    hitl: 'The controller approves each exception and workpaper in Slack or Telegram; every correction updates the tie-out rules and the golden set.',
  },
  'pe-vc-deal-teams': {
    tribal: 'Public data rooms hide side letters, amended SAFEs, and revenue definitions that do not match the pitch deck.',
    corpus: 'Underwriting standards, prior memos, QoE conventions, dilution rules, and portfolio policies.',
    flagship: 'Data room diligence: index files, reconcile ARR to bank deposits, flag ownership and cash exceptions, and assemble a cited red-flag matrix.',
    hitl: 'Partners approve each red flag and memo claim; edits become new reconciliation rules and evaluation examples.',
  },
  'ma-corporate-dev': {
    tribal: 'Change-of-control, assignment, and IP clauses are scattered across hundreds of agreements, and the risky ones rarely use the obvious wording.',
    corpus: 'Clause playbooks, approved fallbacks, disclosure schedules, prior deal abstracts, and integration policies.',
    flagship: 'Contract abstraction: read the data room, extract key clauses, compare to the playbook, and produce a verified clause matrix with page citations.',
    hitl: 'Deal counsel approves exceptions and fallback language; each accepted clause interpretation sharpens the playbook.',
  },
  'commercial-insurance': {
    tribal: 'Carrier forms differ in exclusions and definitions, and a dropped endorsement can look identical in a summary table.',
    corpus: 'Coverage standards, carrier forms, endorsement libraries, client history, and binding requirements.',
    flagship: 'Renewal comparison: parse quotes and expiring policies, compare limits, deductibles, exclusions, and endorsements, and flag gaps before binding.',
    hitl: 'The broker approves the comparison and client summary; corrections update the exclusion checklist.',
  },
  'logistics-freight': {
    tribal: 'Weight, value, HS code, and origin mismatches are buried across manifests, packing lists, and invoices, and customs rules change by lane.',
    corpus: 'Carrier rules, customs requirements, lane playbooks, shipment history, and tariff references.',
    flagship: 'Shipment clearance: reconcile invoice, packing list, manifest, and certificates, flag blocks, and draft the filing packet.',
    hitl: 'The customs owner approves each release or exception; edits update the lane rules and document schemas.',
  },
  'consulting-advisory': {
    tribal: 'The winning answer depends on firm methodology, rate card, proof points, and what a partner would never promise.',
    corpus: 'Methodologies, past proposals, pricing boundaries, case studies, and scope language.',
    flagship: 'RFP to proposal: map requirements, retrieve proof, draft the response, reconcile pricing, and route the final draft for partner approval.',
    hitl: 'Partners approve claims and pricing; rejected language becomes a guardrail in the next run.',
  },
  'b2b-sales-revops': {
    tribal: 'Discount authority, non-standard terms, and revenue recognition traps are rarely written down in one place.',
    corpus: 'Pricing rules, CPQ thresholds, approved contract language, win/loss notes, and CRM stage definitions.',
    flagship: 'Deal desk: enrich the account, check the quote against guardrails, flag contract conflicts, and draft the approval package.',
    hitl: 'RevOps and finance approve exceptions; each override updates the guardrails and approval routing.',
  },
  'digital-creative-agencies': {
    tribal: 'Scope creep hides in friendly client messages, and the original estimate depends on assumptions nobody wrote down.',
    corpus: 'SOW templates, brand standards, deliverable checklists, estimate assumptions, and approval rules.',
    flagship: 'Client intake to scope: read the brief and threads, map deliverables to the SOW, flag out-of-scope requests, and draft the change order.',
    hitl: 'Account leads approve scope calls; edits tune the scope-creep detector.',
  },
  'construction-real-estate': {
    tribal: 'A stale drawing reference or an unapproved change order can cost more than the entire review, and the paper trail is fragmented.',
    corpus: 'Underwriting models, lease rules, approved change orders, drawing registers, and site records.',
    flagship: 'Draw and submittal review: reconcile the draw package, compare change orders to approvals, flag stale references, and draft the issue log.',
    hitl: 'Project managers and approvers confirm each exception; corrections update revision and escalation rules.',
  },
  'biotech-healthcare': {
    tribal: 'Regulatory language is precise, submissions cross many documents, and a missing consent or dosing inconsistency is easy to miss.',
    corpus: 'FDA and SEC regulations, protocols, site requirements, IRB rules, and company policy.',
    flagship: 'Submission readiness: assemble the package, cross-check consent, dosing, and version control, and flag gaps with citations.',
    hitl: 'Qualified regulatory reviewers approve every submission; their edits update the checklist and the risk rubric.',
  },
  manufacturing: {
    tribal: 'BOM revisions, supplier certificates, and nonconformance history do not line up cleanly, and the disposition depends on context.',
    corpus: 'Drawings, revision history, supplier quality requirements, nonconformance rules, and ERP schemas.',
    flagship: 'Quality release: match the BOM to certificates and inspection records, flag mismatches, and draft the disposition.',
    hitl: 'Quality engineers approve release or rejection; each decision updates the disposition rubric.',
  },
  'automotive-supply-chain': {
    tribal: 'PPAP packets are incomplete in ways that are obvious to an experienced launch engineer and invisible to a generic model.',
    corpus: 'PPAP standards, part requirements, change-control rules, supplier history, and launch checklists.',
    flagship: 'Launch readiness: validate PPAP evidence, flag missing certifications and capability gaps, and draft the review pack.',
    hitl: 'Launch engineers approve readiness; corrections update the supplier evidence checklist.',
  },
  'defense-tech': {
    tribal: 'Compliance clauses, CUI handling, and certification evidence are spread across proposal volumes and prior submissions.',
    corpus: 'FAR and DFARS references, past responses, certification evidence, submission checklists, and security policy.',
    flagship: 'Proposal compliance: trace every requirement to a response, flag missing evidence, and assemble the submission matrix.',
    hitl: 'Authorized capture leads and security owners approve; every rejection becomes a compliance guardrail.',
  },
  agritech: {
    tribal: 'Phytosanitary rules, origin claims, and lot traceability differ by destination and are easy to contradict across documents.',
    corpus: 'Export requirements, supplier certifications, lot records, destination rules, and customs schemas.',
    flagship: 'Export readiness: reconcile certificates, quantities, origin, and lot records, flag mismatches, and draft the shipment packet.',
    hitl: 'Export owners approve release; corrections update destination-specific checks.',
  },
  'natural-resources-mining': {
    tribal: 'Permit conditions, resource-estimate assumptions, and environmental commitments have long histories and quiet expiry dates.',
    corpus: 'Regulatory requirements, site records, estimate methodology, permit history, and environmental filings.',
    flagship: 'Permit diligence: index permits and filings, check expiry and conditions, reconcile estimates, and produce a cited exception report.',
    hitl: 'Owners and technical leads approve each exception; edits update expiry and evidence rules.',
  },
  'legal-compliance': {
    tribal: 'Privilege, fallback positions, and matter-specific risk tolerance are rarely captured in a standard playbook.',
    corpus: 'Firm playbooks, fallback clauses, privilege rules, KYC requirements, and prior redlines.',
    flagship: 'Contract review: extract clauses, compare to playbook, flag deviations, and draft the redline and exception memo.',
    hitl: 'Qualified attorneys approve every redline; accepted interpretations sharpen the clause library.',
  },
  'recruitment-talent-networks': {
    tribal: 'Client-specific submission formats, credential nuances, and right-to-work evidence vary by role and country.',
    corpus: 'Requisitions, screening rules, credential standards, submission templates, and client requirements.',
    flagship: 'Candidate submission: parse the CV, verify credentials and right-to-work evidence, match to the requisition, and draft the submission.',
    hitl: 'Recruiters approve each submission; corrections update the screening rubric.',
  },
  'energy-utilities': {
    tribal: 'Lease terms, permit conditions, EPC caps, and out-of-spec readings interact in ways that a generic model will flatten.',
    corpus: 'NERC requirements, permit rules, title records, lease terms, EPC caps, and engineering standards.',
    flagship: 'Project clearance: reconcile leases, permits, and engineering readings, flag mismatches, and prepare the approval package.',
    hitl: 'Engineers and approvers confirm every exception; edits update the constraint library.',
  },
  'wealth-management-family-offices': {
    tribal: 'Trust agreements, wire rules, custodian quirks, and tax packet expectations are highly specific and high consequence.',
    corpus: 'Trust agreements, wire instructions, portfolio policy, custodian formats, and tax requirements.',
    flagship: 'Tax packet and reconciliation: match K-1s and custodian statements, reconcile positions, verify wire instructions, and assemble the packet.',
    hitl: 'Advisors approve each packet and movement; corrections update the reconciliation and wire-verification rules.',
  },
  'mortgage-lenders-title-companies': {
    tribal: 'Income calculation nuances, title endorsement gaps, and closing disclosure tolerance rules decide whether a loan clears.',
    corpus: 'Underwriting rules, title requirements, disclosure formats, closing checklists, and investor overlays.',
    flagship: 'Loan file review: reconcile income and disclosures, check title endorsements, flag missing items, and draft the clearance summary.',
    hitl: 'Underwriters and closers approve each condition; edits update the condition library.',
  },
  'clinical-research-organizations': {
    tribal: 'Protocol deviations, expired credentials, and missing 1572 evidence are judged against IRB expectations and site history.',
    corpus: 'Protocol requirements, IRB rules, FDA 1572 requirements, site evidence, and monitoring checklists.',
    flagship: 'eTMF audit: index site binders, check credentials and consent, flag deviations, and produce the audit-ready evidence pack.',
    hitl: 'Qualified monitors and reviewers approve findings; edits update the compliance rubric.',
  },
  'architecture-engineering-infrastructure': {
    tribal: 'Stale sheet references, conflicting notes across disciplines, and RFI history decide whether an issue is real.',
    corpus: 'Drawing registers, specifications, code references, revision logs, and RFI history.',
    flagship: 'Submittal and RFI review: compare submittals to current drawings and specs, flag stale references, and draft the issue log.',
    hitl: 'Licensed engineers approve every issue; corrections update revision and cross-discipline checks.',
  },
  'export-import-customs-trade-compliance': {
    tribal: 'HS classification, origin, value, and license references must agree across documents, and a single wrong party can block a shipment.',
    corpus: 'Customs rules, tariff schedules, origin requirements, restricted-party policy, and shipment schemas.',
    flagship: 'Customs packet audit: reconcile invoice, packing list, certificates, and license references, screen parties, and flag exceptions.',
    hitl: 'The customs broker or compliance owner clears exceptions; edits update classification and screening rules.',
  },
  'government-contractors-grant-funded-research': {
    tribal: 'Solicitation requirements, cost allowability, and grant conditions are interpreted by experienced officials, not by a generic model.',
    corpus: 'Solicitations, FAR and DFARS clauses, grant terms, budgets, prior proposals, and compliance evidence.',
    flagship: 'Proposal and invoice compliance: map requirements, reconcile costs to evidence, track deliverables, and draft the submission packet.',
    hitl: 'Authorized officials approve submissions and invoices; edits update the requirement matrix.',
  },
  'it-services-msps': {
    tribal: 'Requests hide outside the PSA, SLA clocks are read after a breach, and small change requests never become invoice lines.',
    corpus: 'Client contracts, SLA terms, device context, approved runbooks, escalation policy, and recurring billing rules.',
    flagship: 'Ticket to billing: capture every request, triage and assign it, gather missing context, track SLA risk, log approved changes, and prepare the invoice evidence.',
    hitl: 'Technicians and service managers approve closures and changes in Slack or Telegram; edits update triage and billing rules.',
  },
  'bpo-back-office-operations': {
    tribal: 'Client SOPs differ, exceptions hide inside volume, and proving what was delivered is harder than doing the work.',
    corpus: 'Per client SOPs, quality checklists, contract volume terms, exception taxonomies, and data handling rules.',
    flagship: 'Governed delivery queue: classify each request, process against the client SOP, sample quality, log exceptions, and assemble billing support.',
    hitl: 'Team leads approve exceptions and client-facing output; corrections update the SOP version and quality rubric.',
  },
}

export function domainTrainingFor(slug: string): DomainTraining | undefined {
  return DOMAIN_TRAINING[slug]
}
