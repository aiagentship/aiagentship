// Pure calculation helpers for the AI Cost Estimator. Kept dependency-free
// so they can be unit-tested and reused on both client and server.

import { LLM_MODELS, TOOL_INTEGRATIONS, blendedPrice, type LlmModel, type ToolIntegration } from './models.ts'

// What the user cares about most. Drives the recommended pick so results
// follow the user's choice instead of always defaulting to "cheapest".
export type CostGoal = 'cheapest' | 'value' | 'balanced' | 'quality'

export const COST_GOAL_LABELS: Record<CostGoal, string> = {
  cheapest: 'Cheapest possible',
  value: 'Best value',
  balanced: 'Balanced',
  quality: 'Max quality',
}

export type CalcInput = {
  goal?: CostGoal
  tasksPerMonth: number
  avgInputTokens: number
  avgOutputTokens: number
  selectedModelIds: string[]
  selectedToolIds: string[]
  humanHoursPerMonth: number
  hourlyRate: number
  setupCostUsd: number
  /** Model pool to resolve ids against. Defaults to the built-in list. */
  models?: LlmModel[]
}

export type ModelCost = {
  model: LlmModel
  monthlyUsd: number
  perTaskUsd: number
}

export type CalcResult = {
  goal: CostGoal
  totalInputTokens: number
  totalOutputTokens: number
  modelCosts: ModelCost[]
  cheapestModelId: string | null
  mostExpensiveModelId: string | null
  bestValueModelId: string | null
  recommendedModelId: string | null
  recommendedReason: string
  qualityFloorIq: number
  toolingMonthlyUsd: number
  aiMonthlyUsd: number
  humanMonthlyUsd: number
  monthlySavingsUsd: number
  savingsPct: number
  breakEvenMonths: number | null
  annualSavingsUsd: number
}

// Value = intelligence per blended dollar, with a small floor so free models
// do not score infinitely high against paid ones.
function valueScore(model: LlmModel): number {
  return model.intelligence / (blendedPrice(model) + 0.5)
}

function pickForGoal(costs: ModelCost[], goal: CostGoal): { id: string; reason: string } | null {
  if (costs.length === 0) return null
  if (costs.length === 1) {
    const only = costs[0]
    return { id: only.model.id, reason: `Your only selected model at ${formatUsd(only.monthlyUsd)}/month.` }
  }
  const byCost = [...costs].sort((a, b) => a.monthlyUsd - b.monthlyUsd)

  if (goal === 'cheapest') {
    const c = byCost[0]
    return { id: c.model.id, reason: `Lowest monthly cost of your selection at ${formatUsd(c.monthlyUsd)}/month.` }
  }

  if (goal === 'quality') {
    const q = [...costs].sort(
      (a, b) => b.model.intelligence - a.model.intelligence || a.monthlyUsd - b.monthlyUsd,
    )[0]
    const cheapest = byCost[0]
    const delta = q.monthlyUsd - cheapest.monthlyUsd
    return {
      id: q.model.id,
      reason:
        delta > 0
          ? `Highest intelligence in your selection (${q.model.intelligence}/100), ${formatUsd(delta)}/month more than the cheapest pick.`
          : `Highest intelligence in your selection (${q.model.intelligence}/100) at the same cost as the cheapest pick.`,
    }
  }

  if (goal === 'value') {
    const best = [...costs].sort((a, b) => valueScore(b.model) - valueScore(a.model))[0]
    return {
      id: best.model.id,
      reason: `Best intelligence per dollar: ${best.model.intelligence}/100 IQ at ${formatUsd(blendedPrice(best.model))}/1M blended.`,
    }
  }

  // balanced: 55% quality + 45% cheapness, both normalized within the selection.
  const prices = costs.map((c) => blendedPrice(c.model))
  const minP = Math.min(...prices)
  const maxP = Math.max(...prices)
  const span = maxP - minP || 1
  const maxIq = Math.max(...costs.map((c) => c.model.intelligence)) || 1
  const best = [...costs]
    .map((c) => ({
      c,
      s: 0.55 * (c.model.intelligence / maxIq) + 0.45 * (1 - (blendedPrice(c.model) - minP) / span),
    }))
    .sort((a, b) => b.s - a.s)[0]
  return {
    id: best.c.model.id,
    reason: `Balanced pick: ${best.c.model.intelligence}/100 IQ at ${formatUsd(blendedPrice(best.c.model))}/1M blended, without paying frontier prices.`,
  }
}

export function calcCosts(input: CalcInput): CalcResult {
  const goal: CostGoal = input.goal ?? 'balanced'
  const pool = input.models ?? LLM_MODELS
  const tasks = Math.max(0, Math.round(input.tasksPerMonth || 0))
  const inTok = Math.max(0, Math.round(input.avgInputTokens || 0))
  const outTok = Math.max(0, Math.round(input.avgOutputTokens || 0))
  const totalInputTokens = tasks * inTok
  const totalOutputTokens = tasks * outTok

  const selected = input.selectedModelIds
    .map((id) => pool.find((m) => m.id === id))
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
  const bestValue = modelCosts.length
    ? modelCosts.reduce((a, b) => (valueScore(a.model) >= valueScore(b.model) ? a : b))
    : null

  const pick = pickForGoal(modelCosts, goal)
  const qualityFloorIq = modelCosts.length
    ? Math.min(...modelCosts.map((m) => m.model.intelligence))
    : 0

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
    goal,
    totalInputTokens,
    totalOutputTokens,
    modelCosts,
    cheapestModelId: cheapest?.model.id ?? null,
    mostExpensiveModelId: priciest?.model.id ?? null,
    bestValueModelId: bestValue?.model.id ?? null,
    recommendedModelId: pick?.id ?? null,
    recommendedReason: pick?.reason ?? 'Select at least one model to see a recommendation.',
    qualityFloorIq,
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
