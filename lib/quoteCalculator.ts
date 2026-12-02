const EN_DASH = '\u2013'

export const QUOTE_MONTHLY_PAGES = [
  'Under 500 pages/mo',
  `500 ${EN_DASH} 2,500 pages/mo`,
  `2,500 ${EN_DASH} 10,000 pages/mo`,
  '10,000+ pages/mo',
] as const

export const QUOTE_AVG_PAGES_PER_DOC = [
  `1${EN_DASH}5 pages`,
  `6${EN_DASH}25 pages`,
  `25${EN_DASH}100+ pages`,
] as const

export const QUOTE_TEAM_SIZE_REVIEWING = [
  `1${EN_DASH}3 staff`,
  `4${EN_DASH}10 staff`,
  '10+ staff',
] as const

export const QUOTE_DEPLOYMENT_MODES = [
  'Managed Cloud (Client-Owned)',
  'Private VPC (Single-Tenant)',
] as const

export type MonthlyPages = (typeof QUOTE_MONTHLY_PAGES)[number]
export type AvgPagesPerDoc = (typeof QUOTE_AVG_PAGES_PER_DOC)[number]
export type TeamSizeReviewing = (typeof QUOTE_TEAM_SIZE_REVIEWING)[number]
export type DeploymentMode = (typeof QUOTE_DEPLOYMENT_MODES)[number]

export interface QuoteInputs {
  vertical: string
  document_types: string[]
  monthly_pages: MonthlyPages
  avg_pages_per_doc: AvgPagesPerDoc
  team_size_reviewing: TeamSizeReviewing
  deployment_mode: DeploymentMode
  current_stack: string[]
}

export interface QuoteCalculation {
  estimated_pages: number
  total_cloud_cost: number
  total_ai_cost: number
  est_monthly_compute: number
  cost_per_page: string
  est_monthly_hours_saved: number
  est_monthly_savings_usd: number
}

const volumeMap: Record<string, number> = {
  'Under 500 pages/mo': 400,
  [`500 ${EN_DASH} 2,500 pages/mo`]: 1500,
  [`2,500 ${EN_DASH} 10,000 pages/mo`]: 6000,
  '10,000+ pages/mo': 15000,
  '500 - 2,500 pages/mo': 1500,
  '2,500 - 10,000 pages/mo': 6000,
}

function normalizeMonthlyPages(value: string): string {
  return value.replace(/ - /g, ` ${EN_DASH} `).replace(/-/g, EN_DASH)
}

export function calculateQuote(inputs: QuoteInputs): QuoteCalculation {
  const volumeKey = normalizeMonthlyPages(inputs.monthly_pages || '')
  const pages = volumeMap[inputs.monthly_pages] || volumeMap[volumeKey] || 1500
  const isLongDocs = (inputs.avg_pages_per_doc || '').includes('25')
  const isPrivateVPC = (inputs.deployment_mode || '').includes('Private VPC')

  // 1. Cloud Hosting & Harness Runtime (Monthly)
  const cloudOrchestration = isPrivateVPC ? 160 : 25
  const cloudDbVector = isPrivateVPC ? 95 : 20
  const cloudStorage = pages > 5000 ? 35 : 15
  const totalCloudCost = cloudOrchestration + cloudDbVector + cloudStorage

  // 2. AI Model & Vision Parsing Compute (Monthly Pay-As-You-Go)
  const aiVisionCost = Math.round(pages * (isLongDocs ? 0.025 : 0.015))
  const aiLlmCost = Math.round(pages * 0.03) // 0.018 extraction + 0.012 cross-checks
  const totalAiCost = aiVisionCost + aiLlmCost

  const totalMonthlyInfra = totalCloudCost + totalAiCost
  const hoursSaved = Math.round(pages * 0.1)
  const monthlySavingsUsd = hoursSaved * 65

  return {
    estimated_pages: pages,
    total_cloud_cost: totalCloudCost,
    total_ai_cost: totalAiCost,
    est_monthly_compute: totalMonthlyInfra,
    cost_per_page: (totalMonthlyInfra / pages).toFixed(3),
    est_monthly_hours_saved: hoursSaved,
    est_monthly_savings_usd: monthlySavingsUsd,
  }
}

export function formatQuoteOptionLabel(value: string): string {
  return value.replace(new RegExp(EN_DASH, 'g'), '-')
}
