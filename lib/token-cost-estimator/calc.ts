// Pure calculation helpers for the Token Cost Estimator. Kept dependency-free
// so they can be unit-tested and reused on both client and server.

import { LLM_MODELS, TOOL_INTEGRATIONS, type LlmModel, type ToolIntegration } from './models'

export type CalcInput = {
  tasksPerMonth: number
  avgInputTokens: number
  avgOutputTokens: number
  selectedModelIds: string[]
  selectedToolIds: string[]
  humanHoursPerMonth: number
  hourlyRate: number
  setupCostUsd: number
}

export type ModelCost = {
  model: LlmModel
  monthlyUsd: number
  perTaskUsd: number
}

export type CalcResult = {
  totalInputTokens: number
  totalOutputTokens: number
  modelCosts: ModelCost[]
  cheapestModelId: string | null
  mostExpensiveModelId: string | null
  toolingMonthlyUsd: number
  aiMonthlyUsd: number
  humanMonthlyUsd: number
  monthlySavingsUsd: number
  savingsPct: number
  breakEvenMonths: number | null
  annualSavingsUsd: number
}

export function calcCosts(input: CalcInput): CalcResult {
  const tasks = Math.max(0, Math.round(input.tasksPerMonth || 0))
  const inTok = Math.max(0, Math.round(input.avgInputTokens || 0))
  const outTok = Math.max(0, Math.round(input.avgOutputTokens || 0))
  const totalInputTokens = tasks * inTok
  const totalOutputTokens = tasks * outTok

  const selected = input.selectedModelIds
    .map((id) => LLM_MODELS.find((m) => m.id === id))
    .filter((m): m is LlmModel => Boolean(m))

  const modelCosts: ModelCost[] = selected.map((model) => {
    const monthlyUsd =
      (totalInputTokens / 1_000_000) * model.inputPer1M +
      (totalOutputTokens / 1_000_000) * model.outputPer1M
    const perTaskUsd = tasks > 0 ? monthlyUsd / tasks : 0
    return { model, monthlyUsd, perTaskUsd }
  })

  const cheapest = modelCosts.length
    ? modelCosts.reduce((a, b) => (a.monthlyUsd <= b.monthlyUsd ? a : b))
    : null
  const priciest = modelCosts.length
    ? modelCosts.reduce((a, b) => (a.monthlyUsd >= b.monthlyUsd ? a : b))
    : null

  const toolingMonthlyUsd = input.selectedToolIds.reduce((sum, id) => {
    const t = TOOL_INTEGRATIONS.find((x) => x.id === id)
    return sum + (t?.monthlyUsd ?? 0)
  }, 0)

  const cheapestMonthly = cheapest?.monthlyUsd ?? 0
  const aiMonthlyUsd = cheapestMonthly + toolingMonthlyUsd
  const humanMonthlyUsd = Math.max(0, input.humanHoursPerMonth) * Math.max(0, input.hourlyRate)
  const monthlySavingsUsd = humanMonthlyUsd - aiMonthlyUsd
  const savingsPct = humanMonthlyUsd > 0 ? (monthlySavingsUsd / humanMonthlyUsd) * 100 : 0
  const breakEvenMonths =
    monthlySavingsUsd > 0 && input.setupCostUsd > 0
      ? Math.ceil(input.setupCostUsd / monthlySavingsUsd)
      : monthlySavingsUsd > 0
        ? 0
        : null
  const annualSavingsUsd = monthlySavingsUsd * 12

  return {
    totalInputTokens,
    totalOutputTokens,
    modelCosts,
    cheapestModelId: cheapest?.model.id ?? null,
    mostExpensiveModelId: priciest?.model.id ?? null,
    toolingMonthlyUsd,
    aiMonthlyUsd,
    humanMonthlyUsd,
    monthlySavingsUsd,
    savingsPct,
    breakEvenMonths,
    annualSavingsUsd,
  }
}

export function formatUsd(n: number): string {
  if (!Number.isFinite(n)) return '$0'
  if (n >= 1000) return '$' + n.toLocaleString('en-US', { maximumFractionDigits: 0 })
  if (n >= 1) return '$' + n.toFixed(2)
  return '$' + n.toFixed(4)
}
