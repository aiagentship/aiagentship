// Pure scoring helpers for the Model Recommender.
// Mirrors the spirit of artificialanalysis.ai/models/recommend: the user sets
// the importance of intelligence, speed, cost and context, and models are
// ranked by a weighted composite score.

import { LLM_MODELS, type LlmModel } from '@/lib/ai-cost-estimator/models'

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

const maxSpeed = Math.max(...LLM_MODELS.map((m) => m.speedTps))
const maxContext = Math.max(...LLM_MODELS.map((m) => m.contextK))
const maxBlended = Math.max(...LLM_MODELS.map((m) => (m.inputPer1M + m.outputPer1M) / 2))

function blended(m: LlmModel) {
  return (m.inputPer1M + m.outputPer1M) / 2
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
    if (blended(m) > filters.maxBlendedPrice) return false
    if (filters.openWeightsOnly && !/open/i.test(m.provider) && !/open/i.test(m.notes ?? '')) return false
    if (filters.freeTierOnly && !(m.inputPer1M === 0 && m.outputPer1M === 0)) return false
    if (filters.reasoningOnly && !/reasoning/i.test(m.notes ?? '') && !/reasoning/i.test(m.tier)) return false
    if (filters.providers.length && !filters.providers.includes(m.provider)) return false
    return true
  })

  const scored = candidates.map((m) => {
    const speedScore = (m.speedTps / maxSpeed) * 100
    const costScore = (1 - blended(m) / maxBlended) * 100
    const contextScore = (Math.log10(m.contextK + 1) / Math.log10(maxContext + 1)) * 100
    const intelligenceScore = m.intelligence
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

  scored.sort((a, b) => b.score - a.score)
  scored.forEach((s, i) => (s.rank = i + 1))
  return scored
}

export function allProviders(): string[] {
  return Array.from(new Set(LLM_MODELS.map((m) => m.provider))).sort()
}
