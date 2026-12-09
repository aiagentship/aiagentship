export type FeaturedVertical = { name: string; description: string; href: string }

/**
 * The eight high leverage AI native service firm verticals we lead with.
 * Chosen for labor to software margin potential, repeatable client workflows,
 * and immediate billable recovery.
 */
export const FEATURED_VERTICALS: FeaturedVertical[] = [
  {
    name: 'Accounting, Tax & Bookkeeping Firms',
    description: 'Automate client document chasing for statements and tax packets, recurring close prep, and billing readiness.',
    href: '/who-we-serve/accounting-tax-audit',
  },
  {
    name: 'Law Firms & Legal Operations',
    description: 'Capture the 15 to 20% of unrecorded billable hours, streamline intake and conflict checks, control versions, and speed up collections.',
    href: '/who-we-serve/legal-compliance',
  },
  {
    name: 'Marketing, Creative & Growth Agencies',
    description: 'Catch unbilled retainer scope creep in Slack or email, enforce revision limits, and automate weekly client reporting.',
    href: '/who-we-serve/digital-creative-agencies',
  },
  {
    name: 'Management & Boutique Consulting Firms',
    description: 'Turn proposals into live project scopes, compile weekly status briefs automatically, and free partners from coordination bottlenecks.',
    href: '/who-we-serve/consulting-advisory',
  },
  {
    name: 'IT Services & Managed Service Providers (MSPs)',
    description: 'Recover unbilled out of scope tickets, track SLA handoffs between support and project delivery, and reconcile recurring billing.',
    href: '/who-we-serve/it-services-msps',
  },
  {
    name: 'BPOs & Back Office Operations Firms',
    description: 'Turn high volume, repetitive client ticket, compliance, and document workflows into governed, high margin AI operated delivery.',
    href: '/who-we-serve/bpo-back-office-operations',
  },
  {
    name: 'Civil, Structural & Engineering Practices',
    description: 'Connect project correspondence, submittals, RFIs, drawing revisions, and field time logs directly to billing and weekly WIP margins.',
    href: '/who-we-serve/architecture-engineering-infrastructure',
  },
  {
    name: 'Recruitment & Executive Search Firms',
    description: 'Automate candidate screening, client intake briefs, interview scheduling, and placement to invoice handoffs.',
    href: '/who-we-serve/recruitment-talent-networks',
  },
]
