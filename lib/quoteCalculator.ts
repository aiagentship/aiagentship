const EN_DASH = '\u2013'

export const QUOTE_MONTHLY_DOCS = [
  'Under 100 docs/mo',
  `100 ${EN_DASH} 500 docs/mo`,
  `500 ${EN_DASH} 2,000 docs/mo`,
  '2,000+ docs/mo',
] as const

export const QUOTE_AVG_PAGES_PER_DOC = [
  `1${EN_DASH}5 pages`,
  `6${EN_DASH}15 pages`,
  `16${EN_DASH}50 pages`,
  '50+ pages',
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

export type MonthlyDocs = (typeof QUOTE_MONTHLY_DOCS)[number]
export type AvgPagesPerDoc = (typeof QUOTE_AVG_PAGES_PER_DOC)[number]
export type TeamSizeReviewing = (typeof QUOTE_TEAM_SIZE_REVIEWING)[number]
export type DeploymentMode = (typeof QUOTE_DEPLOYMENT_MODES)[number]

export interface QuoteInputs {
  vertical: string
  document_types: string[]
  monthly_docs: string
  avg_pages_per_doc: string
  team_size_reviewing: string
  deployment_mode: string
  current_stack: string[]
}

export interface QuoteCalculation {
  monthly_docs_num: number
  avg_pages_num: number
  estimated_pages: number
  total_cloud_cost: number
  total_ai_cost: number
  est_monthly_compute: number
  cost_per_page: string
  est_monthly_hours_saved: number
  est_monthly_savings_usd: number
}

export function calculateQuote(inputs: QuoteInputs): QuoteCalculation {
  const docMap: Record<string, number> = {
    'Under 100 docs/mo': 75,
    [`100 ${EN_DASH} 500 docs/mo`]: 300,
    [`500 ${EN_DASH} 2,000 docs/mo`]: 1200,
    '2,000+ docs/mo': 3500,
  }
  const pagePerDocMap: Record<string, number> = {
    [`1${EN_DASH}5 pages`]: 3,
    [`6${EN_DASH}15 pages`]: 10,
    [`16${EN_DASH}50 pages`]: 30,
    '50+ pages': 75,
  }
  const staffMap: Record<string, { seatLoad: number; handoffMultiplier: number }> = {
    [`1${EN_DASH}3 staff`]: { seatLoad: 0, handoffMultiplier: 1.0 },
    [`4${EN_DASH}10 staff`]: { seatLoad: 25, handoffMultiplier: 1.25 },
    '10+ staff': { seatLoad: 65, handoffMultiplier: 1.5 },
  }

  const monthlyDocs = docMap[inputs.monthly_docs] || 300
  const avgPages = pagePerDocMap[inputs.avg_pages_per_doc] || 10
  const totalPages = monthlyDocs * avgPages
  const staffInfo = staffMap[inputs.team_size_reviewing] || staffMap[`4${EN_DASH}10 staff`]
  const isPrivateVPC = (inputs.deployment_mode || '').includes('Private VPC')

  const orchestrationServer = (isPrivateVPC ? 160 : 25) + Math.round(totalPages / 2500) * 15 + staffInfo.seatLoad
  const databaseAndVector = (isPrivateVPC ? 95 : 20) + Math.round(totalPages / 5000) * 15
  const storageAndPdfRender = 15 + Math.round(monthlyDocs / 500) * 10
  const totalCloudCost = orchestrationServer + databaseAndVector + storageAndPdfRender

  const docTypeCount = Math.max(1, (inputs.document_types || []).length)
  const complexityMultiplier = docTypeCount >= 3 ? 1.2 : 1.0
  const visionOcrCost = Math.max(15, Math.round(totalPages * 0.016 * complexityMultiplier))
  const llmReasoningCost = Math.max(20, Math.round(totalPages * 0.024 * complexityMultiplier))
  const totalAiCost = visionOcrCost + llmReasoningCost

  const totalMonthlyInfra = totalCloudCost + totalAiCost
  const hoursSaved = Math.round(totalPages * 0.08 * staffInfo.handoffMultiplier)
  const monthlySavingsUsd = hoursSaved * 65

  return {
    monthly_docs_num: monthlyDocs,
    avg_pages_num: avgPages,
    estimated_pages: totalPages,
    total_cloud_cost: totalCloudCost,
    total_ai_cost: totalAiCost,
    est_monthly_compute: totalMonthlyInfra,
    cost_per_page: (totalMonthlyInfra / Math.max(1, totalPages)).toFixed(3),
    est_monthly_hours_saved: hoursSaved,
    est_monthly_savings_usd: monthlySavingsUsd,
  }
}

export function formatQuoteOptionLabel(value: string): string {
  return value.replace(new RegExp(EN_DASH, 'g'), '-')
}
