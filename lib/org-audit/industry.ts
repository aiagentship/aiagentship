// Industry detection for the AI-Native Org Audit.
//
// Deterministic code, not an LLM: the audit reads a firm's public footprint and
// picks the industry profile that best matches what was found. The profile then
// shapes the questionnaire labels, the extra question, and the prompts that
// design the blueprint and the agent team.
//
// This is what makes step 3 and the results page differ between an accounting
// practice, a law firm, a biotech lab and a SaaS company, even though the
// engine underneath is the same.

import type { QuestionDefinition } from './questions.ts'
import type { Finding } from './types.ts'

export type IndustryProfile = {
  id: string
  label: string
  /** One line for the model prompts on how to speak about this industry. */
  hint: string
  /** Overrides for the top_workflows option labels (same option values). */
  workflowLabels?: Record<string, string>
  /** One extra question asked only for this industry. */
  extraQuestion?: QuestionDefinition
}

/** Base labels for the top_workflows options, so overrides stay explicit. */
export const BASE_WORKFLOW_LABELS: Record<string, string> = {
  proposals: 'Proposals and estimates',
  client_onboarding: 'Client onboarding',
  delivery: 'Delivering the work',
  reporting: 'Reporting and updates',
  inbound: 'Answering new enquiries',
  scheduling: 'Scheduling and coordination',
  admin: 'Admin and paperwork',
  marketing: 'Content and marketing',
  billing: 'Invoicing and follow-up',
  quality: 'Review and quality checks',
}

const PROFILES: { profile: IndustryProfile; patterns: RegExp[] }[] = [
  {
    profile: {
      id: 'agency',
      label: 'Creative, marketing or communications agency',
      hint:
        'Clients buy campaigns, content, brands and retainers. Billable creative output, client reporting and pitch deadlines drive the calendar. Retainer scope and revision rounds are the recurring pain.',
      workflowLabels: {
        proposals: 'Pitches and retainers',
        delivery: 'Campaign and content production',
        reporting: 'Client reporting and performance updates',
        quality: 'Creative review and brand checks',
      },
      extraQuestion: {
        key: 'client_work_mix',
        prompt: 'What kind of client work should your agents help produce first?',
        help: 'This sets which agents are designed around production work versus admin.',
        kind: 'multi',
        options: [
          { value: 'campaigns', label: 'Campaigns and strategy decks' },
          { value: 'content', label: 'Content production (blogs, social, video briefs)' },
          { value: 'client_reports', label: 'Client reporting and analytics' },
          { value: 'pitches', label: 'New business pitches and proposals' },
          { value: 'accounts', label: 'Account management and status updates' },
          { value: 'production_admin', label: 'Production admin (briefs, schedules, assets)' },
        ],
        priority: 8.5,
        guessFromGroups: ['offers', 'company'],
      },
    },
    patterns: [
      /marketing agency|creative agency|digital agency|ad agency|advertising agency|communications agency|pr agency|public relations|brand strategy|web design (agency|studio)|design studio|social media (agency|management)|seo (agency|services)|content marketing|growth agency/i,
    ],
  },
  {
    profile: {
      id: 'accounting',
      label: 'Accounting, tax or bookkeeping practice',
      hint:
        'Clients are businesses and individuals who need accurate books, filings and deadlines. Statutory deadlines (tax dates, filing windows, year-end) drive the calendar. The work is document-heavy and compliance-bound, and client documents arrive incomplete.',
      workflowLabels: {
        proposals: 'Engagement letters and quotes',
        delivery: 'Bookkeeping and compliance work',
        reporting: 'Client reporting and management accounts',
        inbound: 'New client enquiries',
        quality: 'Review, sign-off and quality checks',
      },
      extraQuestion: {
        key: 'engagement_mix',
        prompt: 'Which engagements should your agents help with first?',
        help: 'Agents are designed around the engagement types you pick.',
        kind: 'multi',
        options: [
          { value: 'bookkeeping', label: 'Bookkeeping and reconciliations' },
          { value: 'tax_prep', label: 'Tax preparation and filings' },
          { value: 'payroll', label: 'Payroll' },
          { value: 'audit_assurance', label: 'Audit and assurance' },
          { value: 'advisory', label: 'Advisory and management accounts' },
          { value: 'client_onboarding_docs', label: 'Client onboarding and document collection' },
        ],
        priority: 8.5,
        guessFromGroups: ['offers', 'company'],
      },
    },
    patterns: [
      /accounting|accountancy|bookkeeping|tax (return|advis|accountant|services|practice)|chartered accountant|cpa|audit and assurance|payroll (services|bureau)/i,
    ],
  },
  {
    profile: {
      id: 'legal',
      label: 'Legal or compliance practice',
      hint:
        'Clients need advice, drafting and compliance they can trust. Privilege, confidentiality and regulated filings shape every workflow. Output is document-heavy and every client-facing draft needs a qualified human review.',
      workflowLabels: {
        proposals: 'Engagement quotes and scoping',
        delivery: 'Drafting and casework',
        reporting: 'Client updates and matter status',
        quality: 'Legal review and sign-off',
      },
      extraQuestion: {
        key: 'matter_types',
        prompt: 'Which matters should your agents help with first?',
        help: 'Agents are designed around the matter types you pick. Privileged work always keeps a human review gate.',
        kind: 'multi',
        options: [
          { value: 'contracts', label: 'Contract drafting and review' },
          { value: 'research_memos', label: 'Legal research and memos' },
          { value: 'compliance_filings', label: 'Compliance filings and registrations' },
          { value: 'client_intake_legal', label: 'Client intake and matter setup' },
          { value: 'disputes', label: 'Dispute and litigation support' },
          { value: 'policies', label: 'Policies, handbooks and templates' },
        ],
        priority: 8.5,
        guessFromGroups: ['offers', 'company'],
      },
    },
    patterns: [
      /law firm|law office|attorneys?\b|solicitors?\b|barristers?\b|legal services|legal advice|advocates?\b|notary|legal consultancy|compliance (advisory|consultancy|services)|regulatory affairs|data protection (advisory|consultancy)/i,
    ],
  },
  {
    profile: {
      id: 'life_sciences',
      label: 'Life sciences, pharma or healthcare',
      hint:
        'The firm works in biotech, pharma, medtech, clinical research or healthcare delivery. Protocols, regulatory submissions, ethics approvals and evidence standards shape the work. Claims need citations, documents follow controlled templates, and timelines are milestone-driven.',
      workflowLabels: {
        proposals: 'Study proposals and budgets',
        delivery: 'Study and protocol delivery',
        reporting: 'Study reports and data summaries',
        quality: 'Scientific and quality review',
      },
      extraQuestion: {
        key: 'regulated_docs',
        prompt: 'Which document-heavy work should your agents help with first?',
        help: 'Agents draft with citations; a qualified human approves anything that reaches a regulator or a patient.',
        kind: 'multi',
        options: [
          { value: 'protocols', label: 'Protocols and study documentation' },
          { value: 'literature', label: 'Literature reviews and evidence summaries' },
          { value: 'submissions', label: 'Regulatory submissions and correspondence' },
          { value: 'lab_reports', label: 'Lab and data reports' },
          { value: 'patient_comms', label: 'Patient or participant communications' },
          { value: 'quality_docs', label: 'Quality, ethics and audit documents' },
        ],
        priority: 8.5,
        guessFromGroups: ['offers', 'company'],
      },
    },
    patterns: [
      /biotech|biotechnology|pharmaceutical|pharma\b|medtech|medical device|clinical research|clinical trial|life sciences|crob |cro\b|genomics|diagnostics|therapeutics|drug discovery|healthcare (provider|services)|medical communications/i,
    ],
  },
  {
    profile: {
      id: 'tech',
      label: 'Software, IT services or AI',
      hint:
        'The firm builds, sells or supports software, IT, data or AI capability. Releases, tickets, documentation and technical debt shape the work. Clients and users judge it on reliability, security and response time.',
      workflowLabels: {
        proposals: 'Scoping and statements of work',
        delivery: 'Builds, deployments and implementations',
        reporting: 'Status and performance reporting',
        inbound: 'New leads and support requests',
        quality: 'Review, QA and security checks',
      },
      extraQuestion: {
        key: 'support_surface',
        prompt: 'Where should your agents help first?',
        help: 'Agents are designed around the surfaces you pick.',
        kind: 'multi',
        options: [
          { value: 'docs', label: 'Documentation and help centre' },
          { value: 'tickets', label: 'Support tickets and escalations' },
          { value: 'release_notes', label: 'Release notes and changelogs' },
          { value: 'internal_runbooks', label: 'Internal runbooks and IT processes' },
          { value: 'sales_engineering', label: 'Pre-sales and technical scoping' },
          { value: 'monitoring', label: 'Monitoring summaries and incident follow-ups' },
        ],
        priority: 8.5,
        guessFromGroups: ['offers', 'company'],
      },
    },
    patterns: [
      /saas\b|software (house|company|development|agency|consultancy)|app development|web development|it services|it support|managed it|it consultancy|it consulting|business intelligence|data analytics|analytics platform|ai services|artificial intelligence|machine learning|cyber ?security|cybersecurity|cloud (services|consultancy)|devops|microsoft (partner|consultant)/i,
    ],
  },
  {
    profile: {
      id: 'financial',
      label: 'Financial services, fintech or insurance',
      hint:
        'The firm works in financial services, fintech, insurance, wealth or payments. KYC, suitability, record-keeping and regulated advice shape every workflow. Client documents are sensitive and every client-facing output needs a named human reviewer.',
      workflowLabels: {
        proposals: 'Quotes, terms of business and fact finds',
        delivery: 'Policy, claim and account servicing',
        reporting: 'Client reporting and statements',
        quality: 'Compliance review and sign-off',
      },
      extraQuestion: {
        key: 'client_documents',
        prompt: 'Which document-heavy work should your agents help with first?',
        help: 'Sensitive documents always keep a human review gate.',
        kind: 'multi',
        options: [
          { value: 'kyc', label: 'KYC, onboarding and suitability packs' },
          { value: 'statements', label: 'Statements, valuations and client reports' },
          { value: 'claims', label: 'Claims intake and processing' },
          { value: 'policy_docs', label: 'Policy documents and renewals' },
          { value: 'compliance_reports', label: 'Compliance and audit reports' },
          { value: 'advisory_notes', label: 'Advice files and meeting notes' },
        ],
        priority: 8.5,
        guessFromGroups: ['offers', 'company'],
      },
    },
    patterns: [
      /fintech|financial services|wealth management|asset management|investment (firm|management|advisory)|insurance|insurance broker|underwriting|payments|lending|mortgage (broker|advisory)|pensions?\b|actuar/i,
    ],
  },
  {
    profile: {
      id: 'supply_chain',
      label: 'Logistics or supply chain',
      hint:
        'The firm moves, stores or coordinates goods. Shipment status, exceptions, documentation and cut-off times drive the day. Clients measure it on reliability and communication, and most updates are repeatable.',
      workflowLabels: {
        delivery: 'Shipments and fulfilment',
        reporting: 'Status updates and exception reports',
        scheduling: 'Cut-offs, bookings and coordination',
        billing: 'Invoicing and freight reconciliation',
      },
      extraQuestion: {
        key: 'ops_tracking',
        prompt: 'Which operating work should your agents help with first?',
        help: 'Agents are designed around the operating tasks you pick.',
        kind: 'multi',
        options: [
          { value: 'shipment_updates', label: 'Shipment status updates to clients' },
          { value: 'exceptions', label: 'Exception handling and escalation' },
          { value: 'customs_docs', label: 'Documentation and customs paperwork' },
          { value: 'carrier_coordination', label: 'Carrier and warehouse coordination' },
          { value: 'claims_logistics', label: 'Claims and discrepancy handling' },
          { value: 'inventory', label: 'Inventory and stock reporting' },
        ],
        priority: 8.5,
        guessFromGroups: ['offers', 'company'],
      },
    },
    patterns: [
      /logistics|supply chain|freight|forwarding|shipping (company|services)|3pl\b|warehousing|fulfilment|fulfillment|transport (services|company)|courier/i,
    ],
  },
  {
    profile: {
      id: 'industrial',
      label: 'Engineering, industrial, energy or agritech',
      hint:
        'The firm does engineering, manufacturing, construction, energy, mining, agritech or climate work. Site work, surveys, safety rules and equipment logs shape the day. Reports follow standards, procurement is document-heavy and site data arrives handwritten.',
      workflowLabels: {
        proposals: 'Bids, tenders and quotes',
        delivery: 'Projects, sites and deliveries',
        reporting: 'Progress and site reporting',
        quality: 'Standards, safety and compliance checks',
      },
      extraQuestion: {
        key: 'field_ops',
        prompt: 'Which site and operations work should your agents help with first?',
        help: 'Agents can turn field notes and logs into structured reports; a qualified human signs off anything safety or compliance related.',
        kind: 'multi',
        options: [
          { value: 'site_reports', label: 'Site, survey and inspection reports' },
          { value: 'equipment_logs', label: 'Equipment and maintenance logs' },
          { value: 'safety_docs', label: 'Safety, method statements and compliance' },
          { value: 'procurement', label: 'Procurement and supplier admin' },
          { value: 'tender_admin', label: 'Tender and bid admin' },
          { value: 'project_updates', label: 'Client project updates' },
        ],
        priority: 8.5,
        guessFromGroups: ['offers', 'company'],
      },
    },
    patterns: [
      /engineering|engineers\b|consulting engineers|manufactur|construction|architects?\b|surveyors?\b|mining|energy|oil and gas|renewable|solar|wind power|geotechnical|structural|civil works|agritech|agtech|agriculture|precision farming|climate tech|environmental (consult|services|consultancy)|water treatment/i,
    ],
  },
  {
    profile: {
      id: 'consulting',
      label: 'Consulting or advisory firm',
      hint:
        'Clients buy advice, analysis and recommendations. Engagements are knowledge-heavy: research, synthesis, deck production and client reporting. Trust and clarity of the deliverable matter more than volume.',
      workflowLabels: {
        proposals: 'Proposals and engagement scoping',
        delivery: 'Engagements and analysis',
        reporting: 'Client reporting and steering updates',
        quality: 'Partner review and quality checks',
      },
      extraQuestion: {
        key: 'engagement_outputs',
        prompt: 'Which engagement outputs should your agents help produce first?',
        help: 'Agents draft from the brain; a human owns the judgment and the final word.',
        kind: 'multi',
        options: [
          { value: 'research_briefs', label: 'Research briefs and desk studies' },
          { value: 'analysis_decks', label: 'Analysis decks and models' },
          { value: 'client_updates', label: 'Client updates and meeting notes' },
          { value: 'benchmarks', label: 'Benchmarks and market scans' },
          { value: 'recommendations', label: 'Recommendation memos' },
          { value: 'follow_ups', label: 'Follow-ups and pipeline admin' },
        ],
        priority: 8.5,
        guessFromGroups: ['offers', 'company'],
      },
    },
    patterns: [
      /consulting|consultanc|advisory|advisers\b|advisors\b|professional services|management consultant|strategy (firm|consultant)|boutique (firm|consultancy)|market research|research (institute|firm)|think tank/i,
    ],
  },
]

/** Detect the industry profile from the domain and the research findings. */
export function detectIndustry(input: { domain: string; findings: Finding[] }): IndustryProfile | null {
  const parts: string[] = [String(input.domain ?? '').toLowerCase()]
  for (const finding of input.findings ?? []) {
    parts.push(`${finding.label ?? ''} ${finding.value ?? ''}`.toLowerCase())
  }
  const text = parts.join(' ').slice(0, 20_000)

  for (const entry of PROFILES) {
    if (entry.patterns.some((pattern) => pattern.test(text))) return entry.profile
  }
  return null
}
