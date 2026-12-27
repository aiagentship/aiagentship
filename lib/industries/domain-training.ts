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
  'consulting-advisory': {
    tribal: 'The winning answer depends on firm methodology, rate card, proof points, and what a partner would never promise.',
    corpus: 'Methodologies, past proposals, pricing boundaries, case studies, and scope language.',
    flagship: 'RFP to proposal: map requirements, retrieve proof, draft the response, reconcile pricing, and route the final draft for partner approval.',
    hitl: 'Partners approve claims and pricing; rejected language becomes a guardrail in the next run.',
  },
  'digital-creative-agencies': {
    tribal: 'Scope creep hides in friendly client messages, and the original estimate depends on assumptions nobody wrote down.',
    corpus: 'SOW templates, brand standards, deliverable checklists, estimate assumptions, and approval rules.',
    flagship: 'Client intake to scope: read the brief and threads, map deliverables to the SOW, flag out-of-scope requests, and draft the change order.',
    hitl: 'Account leads approve scope calls; edits tune the scope-creep detector.',
  },
  manufacturing: {
    tribal: 'BOM revisions, supplier certificates, and nonconformance history do not line up cleanly, and the disposition depends on context.',
    corpus: 'Drawings, revision history, supplier quality requirements, nonconformance rules, and ERP schemas.',
    flagship: 'Quality release: match the BOM to certificates and inspection records, flag mismatches, and draft the disposition.',
    hitl: 'Quality engineers approve release or rejection; each decision updates the disposition rubric.',
  },
  agritech: {
    tribal: 'Phytosanitary rules, origin claims, and lot traceability differ by destination and are easy to contradict across documents.',
    corpus: 'Export requirements, supplier certifications, lot records, destination rules, and customs schemas.',
    flagship: 'Export readiness: reconcile certificates, quantities, origin, and lot records, flag mismatches, and draft the shipment packet.',
    hitl: 'Export owners approve release; corrections update destination-specific checks.',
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
