export type IndustryCategory = 'standard' | 'regulated'

export interface IndustryVertical {
  slug: string
  name: string
  harnessName?: string
  category?: IndustryCategory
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
}

export const REGULATED_SLUGS = new Set(['biotech-healthcare', 'manufacturing', 'automotive-supply-chain', 'defense-tech', 'agritech', 'natural-resources-mining'])

export function harnessNameFor(slug: string): string {
  return HARNESS_NAMES[slug] ?? 'The Document Harness'
}

export function categoryFor(slug: string): IndustryCategory {
  return REGULATED_SLUGS.has(slug) ? 'regulated' : 'standard'
}

export function deploymentPricingFor(slug: string): { tier: string; price: string; body: string } {
  if (REGULATED_SLUGS.has(slug)) {
    return {
      tier: 'Regulated / Enterprise Private VPC',
      price: '$15,000 to $50,000 (custom deployment)',
      body: 'Deployed inside your own AWS/Azure/GCP VPC with zero external data movement, custom ERP/VDR integrations, and dedicated engineer support. For regulated, technical, and industrial enterprise.',
    }
  }
  return {
    tier: 'Standard ADP Infrastructure',
    price: 'Starting at $10,000 one-time',
    body: 'Delivered in 14 days with 100% owned infrastructure, optional $1,000/mo maintenance and Company Brain updates. Founding Cohort: $5,000 Founding Client Build (limited spots for public case studies).',
  }
}