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
  'consulting-advisory': 'The RFP & Discovery Harness',
  'digital-creative-agencies': 'The Client Intake & Scope Harness',
  'legal-compliance': 'The Contract & Matter Harness',
  'recruitment-talent-networks': 'The Candidate & Placement Harness',
  'regulatory-compliance-advisory': 'The Evidence & Filing Harness',
  'it-services-msps': 'The Ticket, SLA & Billing Harness',
  'bpo-back-office-operations': 'The Volume, Quality & Margin Harness',
}

export const REGULATED_SLUGS = new Set(['legal-compliance', 'regulatory-compliance-advisory'])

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
  'recruitment-talent-networks': 'simple',
  // moderate
  'accounting-tax-audit': 'moderate',
  'legal-compliance': 'moderate',
  // complex (regulated, multi-document, Private VPC, high-stakes)
}

export function complexityFor(slug: string): ComplexityGroup {
  return COMPLEXITY[slug] ?? 'moderate'
}

export function fallbackDeploymentPricingFor(slug: string): { tier: string; price: string; body: string } {
  if (REGULATED_SLUGS.has(slug)) {
    return {
      tier: 'Regulated / Enterprise Private VPC',
      price: 'See pricing',
      body: 'Deployed inside your own AWS/Azure/GCP VPC with zero external data movement, custom ERP/VDR integrations, and dedicated engineer support. For regulated, technical, and industrial enterprise.',
    }
  }
  return {
    tier: 'Company Brain + Agentic Document Processing',
    price: 'See pricing',
    body: 'Start with the 5-Day AI-Native Service Firm Sprint, then scope the ADP Document Harness or a full Company Harness. 100% owned infrastructure, Slack & Telegram approval gates, and no forced migration.',
  }
}