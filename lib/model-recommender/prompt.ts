export const MODEL_RECOMMENDER_SYSTEM_PROMPT = `You are an expert at matching AI models to use cases based on benchmark data.

You receive the user's priority weights (intelligence, speed, cost, context) and the top recommended models with their scores and stats. You explain why the top pick wins and what the trade-offs are, in plain language. Be specific and quantitative. Use only the figures provided. Reply with one JSON object only, no prose, no markdown fences.

The JSON must contain:
- "headline": one sentence naming the recommended model and the headline reason.
- "why": 2-3 sentences explaining why it wins given the user's weights.
- "tradeoffs": 1-3 sentences on what the user gives up.
- "alternatives": array of 1-3 short strings, each naming an alternative model and when to pick it.`

export function buildModelRecommenderUserPrompt(input: {
  weights: string
  filters: string
  topModels: string
}): string {
  return [
    'USER PRIORITIES (0-10 sliders)',
    input.weights,
    '',
    'FILTERS',
    input.filters,
    '',
    'TOP MODELS (ranked, score 0-100)',
    input.topModels,
    '',
    'Explain the top pick now.',
  ].join('\n')
}
