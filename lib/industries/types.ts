export interface IndustryVertical {
  slug: string
  name: string
  docType: string
  heroSub: string
  businessModel: string
  bottleneck: string
  workflow: { input: string; extraction: string; validation: string; output: string }
  discrepancies: [string, string, string]
  faqs: Array<{ q: string; a: string }>
}
