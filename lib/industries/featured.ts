export type FeaturedVertical = { name: string; description: string; href: string }

/**
 * The eight high leverage AI native service firm verticals we lead with.
 * Chosen for labor to software margin potential, repeatable client workflows,
 * and immediate billable recovery.
 */
export const FEATURED_VERTICALS: FeaturedVertical[] = [
  {
    name: 'Accounting, Tax & Bookkeeping Firms',
    description: 'Client document collection, K-1 and statement intake, workpaper filing, tie-outs and version control.',
    href: '/who-we-serve/accounting-tax-audit',
  },
  {
    name: 'Law Firms & Legal Operations',
    description: 'Matter intake, conflict checks, contract versions, correspondence files and retention.',
    href: '/who-we-serve/legal-compliance',
  },
  {
    name: 'Marketing, Creative & Growth Agencies',
    description: 'Creative briefs, SOW and change-order files, asset folders, revision versions and client approvals.',
    href: '/who-we-serve/digital-creative-agencies',
  },
  {
    name: 'Management & Boutique Consulting Firms',
    description: 'RFP and proposal files, SOW versions, discovery notes and client intake documents.',
    href: '/who-we-serve/consulting-advisory',
  },
  {
    name: 'IT Services & Managed Service Providers (MSPs)',
    description: 'Client asset documents, onboarding files, SOP versions and ticket evidence.',
    href: '/who-we-serve/it-services-msps',
  },
  {
    name: 'BPOs & Back Office Operations Firms',
    description: 'Client document batches, QA samples, exception logs and SLA evidence.',
    href: '/who-we-serve/bpo-back-office-operations',
  },
  {
    name: 'Regulatory Compliance & Advisory Firms',
    description: 'Obligations, evidence files, filing calendars and exam binders.',
    href: '/who-we-serve/regulatory-compliance-advisory',
  },
  {
    name: 'Recruitment & Executive Search Firms',
    description: 'Candidate CVs, credential files, right-to-work documents and placement packs.',
    href: '/who-we-serve/recruitment-talent-networks',
  },
]
