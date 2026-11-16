import { test } from 'node:test'
import assert from 'node:assert/strict'

import { scoreModels, describePriorities, allProviders } from '../lib/model-recommender/scoring.ts'
import { calcCosts, COST_GOAL_LABELS } from '../lib/ai-cost-estimator/calc.ts'
import { LLM_MODELS, tierFor, blendedPrice, latestModels, flagshipModels } from '../lib/ai-cost-estimator/models.ts'
import { buildModelRecommenderUserPrompt } from '../lib/model-recommender/prompt.ts'
import { buildTokenCostUserPrompt } from '../lib/ai-cost-estimator/prompt.ts'

const noFilters = {
  minIntelligence: 0,
  maxBlendedPrice: 50,
  openWeightsOnly: false,
  freeTierOnly: false,
  reasoningOnly: false,
  providers: [],
}

const ids = (ranked) => ranked.map((s) => s.model.id)

test('intelligence-heavy weights rank the smartest model first', () => {
  const ranked = scoreModels({ intelligence: 10, speed: 0, cost: 0, context: 0 }, noFilters)
  assert.ok(ranked.length > 10)
  const top = ranked[0]
  const maxIq = Math.max(...ranked.map((s) => s.model.intelligence))
  assert.equal(top.model.intelligence, maxIq)
  assert.equal(top.rank, 1)
})

test('cost-heavy weights rank a cheap model first, not a frontier one', () => {
  const ranked = scoreModels({ intelligence: 0, speed: 0, cost: 10, context: 0 }, noFilters)
  const top = ranked[0]
  const topPrice = blendedPrice(top.model)
  const frontierPrices = ranked
    .filter((s) => s.model.tier === 'frontier')
    .map((s) => blendedPrice(s.model))
  assert.ok(frontierPrices.length > 0)
  assert.ok(topPrice <= Math.min(...frontierPrices), `top pick ${top.model.name} should be cheaper than every frontier model`)
})

test('speed-heavy weights rank the fastest model first', () => {
  const ranked = scoreModels({ intelligence: 0, speed: 10, cost: 0, context: 0 }, noFilters)
  const top = ranked[0]
  const maxSpeed = Math.max(...ranked.map((s) => s.model.speedTps))
  assert.equal(top.model.speedTps, maxSpeed)
})

test('weights visibly reshuffle the ranking (goal follows user choice)', () => {
  const smart = scoreModels({ intelligence: 10, speed: 0, cost: 0, context: 0 }, noFilters)
  const cheap = scoreModels({ intelligence: 0, speed: 0, cost: 10, context: 0 }, noFilters)
  const fast = scoreModels({ intelligence: 0, speed: 10, cost: 0, context: 0 }, noFilters)
  assert.notEqual(smart[0].model.id, cheap[0].model.id)
  assert.notEqual(smart[0].model.id, fast[0].model.id)
  assert.notEqual(cheap[0].model.id, fast[0].model.id)
})

test('scores are bounded 0-100 and ranks are contiguous', () => {
  const ranked = scoreModels({ intelligence: 6, speed: 3, cost: 7, context: 4 }, noFilters)
  for (const s of ranked) {
    assert.ok(s.score >= 0 && s.score <= 100, `${s.model.name} score ${s.score} out of range`)
  }
  assert.deepEqual(ranked.map((s) => s.rank), ranked.map((_, i) => i + 1))
  // Deterministic: same inputs, same order.
  const again = scoreModels({ intelligence: 6, speed: 3, cost: 7, context: 4 }, noFilters)
  assert.deepEqual(ids(again), ids(ranked))
})

test('filters restrict the candidate set', () => {
  const open = scoreModels(
    { intelligence: 5, speed: 5, cost: 5, context: 5 },
    { ...noFilters, openWeightsOnly: true },
  )
  assert.ok(open.length > 0)
  for (const s of open) {
    assert.match(`${s.model.provider} ${s.model.notes ?? ''}`, /\(open\)|open weights/i)
    assert.notEqual(s.model.provider, 'OpenAI')
  }

  const free = scoreModels(
    { intelligence: 5, speed: 5, cost: 5, context: 5 },
    { ...noFilters, freeTierOnly: true },
  )
  assert.ok(free.length > 0)
  for (const s of free) {
    assert.equal(s.model.inputPer1M, 0)
    assert.equal(s.model.outputPer1M, 0)
  }

  const reasoning = scoreModels(
    { intelligence: 5, speed: 5, cost: 5, context: 5 },
    { ...noFilters, reasoningOnly: true },
  )
  assert.ok(reasoning.length > 0)
  for (const s of reasoning) {
    assert.match(s.model.notes ?? '', /reasoning/i)
  }

  const providers = scoreModels(
    { intelligence: 5, speed: 5, cost: 5, context: 5 },
    { ...noFilters, providers: ['Anthropic'] },
  )
  assert.ok(providers.length > 0)
  for (const s of providers) {
    assert.equal(s.model.provider, 'Anthropic')
  }
})

test('empty filter result returns no ranked models', () => {
  const ranked = scoreModels(
    { intelligence: 5, speed: 5, cost: 5, context: 5 },
    { ...noFilters, minIntelligence: 99 },
  )
  assert.equal(ranked.length, 0)
})

test('describePriorities reports the dominant weight first', () => {
  const line = describePriorities({ intelligence: 9, speed: 2, cost: 1, context: 3 })
  assert.ok(line.startsWith('intelligence'))
  assert.match(line, /9\/10/)
})

test('allProviders lists every provider in the catalog', () => {
  const providers = allProviders()
  const expected = Array.from(new Set(LLM_MODELS.map((m) => m.provider))).sort()
  assert.deepEqual(providers, expected)
})

/* ------------------------------------------------------------------ */
/* Cost estimator goals                                                */
/* ------------------------------------------------------------------ */

const workload = {
  tasksPerMonth: 1000,
  avgInputTokens: 1500,
  avgOutputTokens: 400,
  selectedModelIds: ['openai-gpt-6-astra', 'openai-gpt-6-luna', 'anthropic-haiku-5.5', 'nvidia-nemotron-120b'],
  selectedToolIds: ['mcp-self'],
  humanHoursPerMonth: 40,
  hourlyRate: 75,
  setupCostUsd: 2500,
}

test('goal cheapest picks the lowest-cost selected model', () => {
  const r = calcCosts({ ...workload, goal: 'cheapest' })
  const cheapest = r.modelCosts.reduce((a, b) => (a.monthlyUsd <= b.monthlyUsd ? a : b))
  assert.equal(r.recommendedModelId, cheapest.model.id)
  assert.equal(r.goal, 'cheapest')
  assert.match(r.recommendedReason, /Lowest monthly cost/)
})

test('goal quality picks the highest-intelligence selected model', () => {
  const r = calcCosts({ ...workload, goal: 'quality' })
  const smartest = r.modelCosts.reduce((a, b) =>
    a.model.intelligence >= b.model.intelligence ? a : b,
  )
  assert.equal(r.recommendedModelId, smartest.model.id)
  assert.match(r.recommendedReason, /Highest intelligence/)
})

test('goal value picks the best intelligence per blended dollar', () => {
  const r = calcCosts({ ...workload, goal: 'value' })
  const best = r.modelCosts.reduce((a, b) => {
    const va = a.model.intelligence / (blendedPrice(a.model) + 0.5)
    const vb = b.model.intelligence / (blendedPrice(b.model) + 0.5)
    return va >= vb ? a : b
  })
  assert.equal(r.recommendedModelId, best.model.id)
  assert.equal(r.recommendedModelId, r.bestValueModelId)
  assert.match(r.recommendedReason, /Best intelligence per dollar/)
})

test('goal balanced sits between cheapest and quality picks', () => {
  const cheap = calcCosts({ ...workload, goal: 'cheapest' })
  const quality = calcCosts({ ...workload, goal: 'quality' })
  const balanced = calcCosts({ ...workload, goal: 'balanced' })
  assert.ok(balanced.recommendedModelId)
  assert.match(balanced.recommendedReason, /Balanced pick/)
  // The balanced pick must not be the frontier-priced pick unless it is also
  // the cheapest (free) model.
  if (cheap.recommendedModelId !== quality.recommendedModelId) {
    const pick = balanced.modelCosts.find((c) => c.model.id === balanced.recommendedModelId)
    const frontier = balanced.modelCosts.find((c) => c.model.id === quality.recommendedModelId)
    assert.ok(pick.model.intelligence <= frontier.model.intelligence)
  }
})

test('custom model pools are respected (not just the built-in catalog)', () => {
  const custom = {
    id: 'custom-test',
    name: 'My Custom Model',
    provider: 'Custom',
    inputPer1M: 0.01,
    outputPer1M: 0.02,
    contextK: 64,
    intelligence: 99,
    speedTps: 10,
    tier: 'budget',
    notes: 'custom',
  }
  const r = calcCosts({
    ...workload,
    goal: 'quality',
    selectedModelIds: ['openai-gpt-6-luna', 'custom-test'],
    models: [...LLM_MODELS, custom],
  })
  assert.equal(r.recommendedModelId, 'custom-test')
  assert.equal(r.modelCosts.length, 2)
})

test('quality floor equals the lowest intelligence in the selection', () => {
  const r = calcCosts(workload)
  const floor = Math.min(...r.modelCosts.map((c) => c.model.intelligence))
  assert.equal(r.qualityFloorIq, floor)
})

test('savings math follows the workload and labor inputs', () => {
  const r = calcCosts(workload)
  assert.equal(r.humanMonthlyUsd, 40 * 75)
  assert.equal(r.totalInputTokens, 1000 * 1500)
  assert.equal(r.totalOutputTokens, 1000 * 400)
  assert.ok(r.aiMonthlyUsd >= 0)
  assert.ok(r.monthlySavingsUsd === r.humanMonthlyUsd - r.aiMonthlyUsd)
})

test('goal labels cover every goal', () => {
  for (const g of ['cheapest', 'value', 'balanced', 'quality']) {
    assert.ok(COST_GOAL_LABELS[g]?.length > 3, `missing label for ${g}`)
  }
})

test('tierFor derives tiers from blended price', () => {
  assert.equal(tierFor(0.1, 0.2), 'budget')
  assert.equal(tierFor(2, 4), 'balanced')
  assert.equal(tierFor(6, 14), 'premium')
  assert.equal(tierFor(20, 40), 'frontier')
})

/* Latest-generation surfacing (Newest filter, NEW badges, flagship quick-select) */

test('latest generation includes flagship models from Anthropic, OpenAI and Google', () => {
  const latest = latestModels()
  const names = latest.map((m) => m.name)
  for (const expected of ['Fable 5.2', 'Opus 5.5', 'Sonnet 5.5', 'GPT-6 Astra', 'GPT-6.1 Sol', 'Gemini 4 Carbon']) {
    assert.ok(names.some((n) => n.includes(expected)), `latest set missing ${expected}`)
  }
  assert.ok(latest.length >= 20, `expected a broad latest set, got ${latest.length}`)
})

test('flagships are latest and intelligence >= 65', () => {
  for (const m of flagshipModels()) {
    assert.equal(m.latest, true, `${m.name} should be flagged latest`)
    assert.ok(m.intelligence >= 65, `${m.name} should be frontier-tier for flagships`)
  }
  assert.ok(flagshipModels().length >= 5, 'expected several flagships to compare')
})

test('latestModels respects a restricted pool', () => {
  const pool = LLM_MODELS.filter((m) => m.provider.includes('Anthropic'))
  const latest = latestModels(pool)
  assert.ok(latest.length > 0)
  assert.ok(latest.every((m) => pool.includes(m)))
})

/* Job-aware recommender prompt */

test('recommender prompt includes the user job verbatim when provided', () => {
  const prompt = buildModelRecommenderUserPrompt({
    priorities: 'Intelligence 8/10, Cost 3/10',
    job: 'I run a law firm drafting contracts from long PDFs.',
    filters: 'min IQ 40',
    topModels: '#1 Fable 5.2 - score 88/100',
  })
  assert.ok(prompt.includes('drafting contracts from long PDFs'), 'job text must reach the model')
  assert.ok(prompt.includes("THE USER'S JOB"))
  assert.ok(prompt.includes('Intelligence 8/10'))
})

test('recommender prompt still works with no job provided', () => {
  const prompt = buildModelRecommenderUserPrompt({
    priorities: 'Speed 9/10',
    job: '   ',
    filters: 'all',
    topModels: '#1 Luna - score 70/100',
  })
  assert.ok(prompt.includes('not provided'))
  assert.ok(!prompt.includes('undefined'))
})

/* Figure discipline in the estimator prompt */

test('estimator prompt forbids invented figures and quotes the computed ones', () => {
  const prompt = buildTokenCostUserPrompt({
    goal: 'Best value',
    tasksPerMonth: 1000,
    avgInputTokens: 1500,
    avgOutputTokens: 400,
    selectedModels: 'GPT-6 Luna: $0.35/month, $0.00035/task',
    cheapestModel: 'GPT-6 Luna',
    cheapestMonthly: '$0.35',
    mostExpensiveModel: 'Fable 5.2',
    mostExpensiveMonthly: '$28.00',
    toolingMonthly: '$0.00',
    aiMonthly: '$0.35',
    humanMonthly: '$3,000.00',
    monthlySavings: '$2,999.65',
    savingsPct: '100.0%',
    breakEvenMonths: 'immediate',
    recommendedPick: 'GPT-6 Luna',
    recommendedReason: 'best intelligence per dollar',
    qualityFloor: 54,
  })
  assert.ok(prompt.includes('Quote them verbatim'), 'figure discipline line must be present')
  assert.ok(prompt.includes('$0.35/month'), 'per-model computed figures must reach the model')
  assert.ok(prompt.includes('Never invent'))
})
