export type IndustryCategory = 'standard' | 'regulated'

/** Three complexity groups, by business complexity. */
export type ComplexityGroup = 'simple' | 'moderate' | 'complex'

export const COMPLEXITY_GROUPS: ComplexityGroup[] = ['simple', 'moderate', 'complex']

export interface IndustryVertical {
  slug: string
  name: string
  harnessName?: string
  category?: IndustryCategory
  /** Business-complexity group (one of three). */
  complexity?: ComplexityGroup
  heroSub: string
  revenueEngine: string
  keyActivities: string[]
  workflow: { input: string; extraction: string; validation: string; output: string }
  discrepancies: [string, string, string, string?]
  deploymentPricing: { tier: string; price: string; body: string }
  faqs: Array<{ q: string; a: string }>
}

export const HARNESS_NAMES: Record<string, string> = {
  'accounting-tax-audit': 'The Close & Tie-Out Harness',
  'pe-vc-deal-teams': 'The Diligence Harness',
  'ma-corporate-dev': 'The Deal-Room Harness',
  'commercial-insurance': 'The Policy & Quote Harness',
  'logistics-freight': 'The Customs & Manifest Harness',
  'consulting-advisory': 'The RFP & Discovery Harness',
  'b2b-sales-revops': 'The RevOps & Contract Harness',
  'digital-creative-agencies': 'The Client Intake & Scope Harness',
  'construction-real-estate': 'The Draw & Underwriting Harness',
  'biotech-healthcare': 'The Regulatory & Trial Harness',
  'manufacturing': 'The BOM & Quality Harness',
  'automotive-supply-chain': 'The PPAP & Supplier Harness',
  'defense-tech': 'The Defense RFP & Compliance Harness',
  'agritech': 'The Agri-Traceability & Export Harness',
  'natural-resources-mining': 'The Resource & Permit Diligence Harness',
  'legal-compliance': 'The Contract & Matter Harness',
  'recruitment-talent-networks': 'The Candidate & Placement Harness',
  'energy-utilities': 'The Grid, Lease & Permit Harness',
  'wealth-management-family-offices': 'The Portfolio & Tax-Packet Harness',
  'mortgage-lenders-title-companies': 'The Loan File & Closing Harness',
  'clinical-research-organizations': 'The eTMF & Trial Compliance Harness',
  'architecture-engineering-infrastructure': 'The Drawing & Submittal Harness',
  'export-import-customs-trade-compliance': 'The Trade & Customs Harness',
  'government-contractors-grant-funded-research': 'The Compliance & Grant Harness',
  'it-services-msps': 'The Ticket, SLA & Billing Harness',
  'bpo-back-office-operations': 'The Volume, Quality & Margin Harness',
}

export const REGULATED_SLUGS = new Set(['biotech-healthcare', 'manufacturing', 'automotive-supply-chain', 'defense-tech', 'agritech', 'natural-resources-mining', 'legal-compliance', 'energy-utilities', 'clinical-research-organizations', 'architecture-engineering-infrastructure', 'export-import-customs-trade-compliance', 'government-contractors-grant-funded-research'])

export function harnessNameFor(slug: string): string {
  return HARNESS_NAMES[slug] ?? 'The Document Harness'
}

export function categoryFor(slug: string): IndustryCategory {
  return REGULATED_SLUGS.has(slug) ? 'regulated' : 'standard'
}

const COMPLEXITY: Record<string, ComplexityGroup> = {
  // simple
  'consulting-advisory': 'simple',
  'digital-creative-agencies': 'simple',
  'b2b-sales-revops': 'simple',
  'recruitment-talent-networks': 'simple',
  'construction-real-estate': 'simple',
  'mortgage-lenders-title-companies': 'simple',
  'commercial-insurance': 'simple',
  // moderate
  'accounting-tax-audit': 'moderate',
  'pe-vc-deal-teams': 'moderate',
  'ma-corporate-dev': 'moderate',
  'logistics-freight': 'moderate',
  'legal-compliance': 'moderate',
  'wealth-management-family-offices': 'moderate',
  'agritech': 'moderate',
  // complex (regulated, multi-document, Private VPC, high-stakes)
  'biotech-healthcare': 'complex',
  'manufacturing': 'complex',
  'automotive-supply-chain': 'complex',
  'defense-tech': 'complex',
  'natural-resources-mining': 'complex',
  'energy-utilities': 'complex',
  'clinical-research-organizations': 'complex',
}

export function complexityFor(slug: string): ComplexityGroup {
  return COMPLEXITY[slug] ?? 'moderate'
}

export function fallbackDeploymentPricingFor(slug: string): { tier: string; price: string; body: string } {
  if (REGULATED_SLUGS.has(slug)) {
    return {
      tier: 'Regulated / Enterprise Private VPC',
      price: '$15,000 to $50,000 (custom deployment)',
      body: 'Deployed inside your own AWS/Azure/GCP VPC with zero external data movement, custom ERP/VDR integrations, and dedicated engineer support. For regulated, technical, and industrial enterprise.',
    }
  }
  return {
    tier: 'Company Brain + Agentic Document Processing',
    price: 'From $10,000 Recovery Map + $500/mo runtime',
    body: 'Start with a two weeks Company Brain deployment, then scope the ADP Document Harness or a full Company Harness. 100% owned infrastructure, Slack & Telegram approval gates, and no forced migration.',
  }
}