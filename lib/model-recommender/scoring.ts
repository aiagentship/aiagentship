// Pure scoring helpers for the Model Recommender.
// Mirrors the spirit of artificialanalysis.ai/models/recommend: the user sets
// the importance of intelligence, speed, cost and context, and models are
// ranked by a weighted composite score.
//
// Each dimension is normalized WITHIN the candidate set (after filters), on a
// log scale for speed/price/context, so moving a slider visibly reshuffles the
// ranking no matter which models are in play.

import { LLM_MODELS, blendedPrice, type LlmModel } from '../ai-cost-estimator/models.ts'

export type Weights = {
  intelligence: number // 0-10
  speed: number
  cost: number
  context: number
}

export type Filters = {
  minIntelligence: number
  maxBlendedPrice: number // $ per 1M blended (input+output)/2
  openWeightsOnly: boolean
  freeTierOnly: boolean
  reasoningOnly: boolean
  providers: string[] // empty = all
}

export type ScoredModel = {
  model: LlmModel
  score: number // 0-100
  breakdown: { intelligence: number; speed: number; cost: number; context: number }
  rank: number
}

function logNorm(values: number[], v: number): number {
  const min = Math.min(...values)
  const max = Math.max(...values)
  if (!(max > min)) return 50
  const lo = Math.log10(min + 1)
  const hi = Math.log10(max + 1)
  if (!(hi > lo)) return 50
  return ((Math.log10(v + 1) - lo) / (hi - lo)) * 100
}

export function scoreModels(weights: Weights, filters: Filters): ScoredModel[] {
  const wSum = weights.intelligence + weights.speed + weights.cost + weights.context || 1
  const wn = {
    intelligence: weights.intelligence / wSum,
    speed: weights.speed / wSum,
    cost: weights.cost / wSum,
    context: weights.context / wSum,
  }

  const candidates = LLM_MODELS.filter((m) => {
    if (m.intelligence < filters.minIntelligence) return false
    if (blendedPrice(m) > filters.maxBlendedPrice) return false
    if (filters.openWeightsOnly && !/\(open\)|open weights/i.test(`${m.provider} ${m.notes ?? ''}`)) return false
    if (filters.freeTierOnly && !(m.inputPer1M === 0 && m.outputPer1M === 0)) return false
    if (filters.reasoningOnly && !/reasoning/i.test(m.notes ?? '')) return false
    if (filters.providers.length && !filters.providers.includes(m.provider)) return false
    return true
  })

  if (candidates.length === 0) return []

  const speeds = candidates.map((m) => m.speedTps)
  const prices = candidates.map((m) => blendedPrice(m))
  const contexts = candidates.map((m) => m.contextK)

  const scored = candidates.map((m) => {
    const intelligenceScore = m.intelligence
    const speedScore = logNorm(speeds, m.speedTps)
    const costScore = 100 - logNorm(prices, blendedPrice(m))
    const contextScore = logNorm(contexts, m.contextK)
    const score =
      wn.intelligence * intelligenceScore +
      wn.speed * speedScore +
      wn.cost * costScore +
      wn.context * contextScore
    return {
      model: m,
      score: Math.round(score * 10) / 10,
      breakdown: {
        intelligence: Math.round(intelligenceScore * wn.intelligence * 10) / 10,
        speed: Math.round(speedScore * wn.speed * 10) / 10,
        cost: Math.round(costScore * wn.cost * 10) / 10,
        context: Math.round(contextScore * wn.context * 10) / 10,
      },
      rank: 0,
    }
  })

  // Stable, deterministic order: score desc, then intelligence desc, then name.
  scored.sort(
    (a, b) =>
      b.score - a.score ||
      b.model.intelligence - a.model.intelligence ||
      a.model.name.localeCompare(b.model.name),
  )
  scored.forEach((s, i) => (s.rank = i + 1))
  return scored
}

export function allProviders(): string[] {
  return Array.from(new Set(LLM_MODELS.map((m) => m.provider))).sort()
}

/** Human-readable line describing which priorities dominate the current weights. */
export function describePriorities(weights: Weights): string {
  const entries: [string, number][] = [
    ['intelligence', weights.intelligence],
    ['speed', weights.speed],
    ['cost', weights.cost],
    ['context', weights.context],
  ]
  entries.sort((a, b) => b[1] - a[1])
  const sum = entries.reduce((s, [, v]) => s + v, 0) || 1
  return entries
    .map(([k, v]) => `${k} ${v}/10 (${Math.round((v / sum) * 100)}%)`)
    .join(', ')
}
