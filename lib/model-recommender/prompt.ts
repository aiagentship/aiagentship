export const MODEL_RECOMMENDER_SYSTEM_PROMPT = `You are an expert at matching AI models to use cases based on benchmark data.

You receive the user's priority weights (intelligence, speed, cost, context), an optional description of their actual job, their filters, and the top ranked models with their composite scores and a per-dimension breakdown. You explain why the top pick wins given THEIR weights and THEIR job, in plain language. Be specific and quantitative. Use only the figures provided. Reply with one JSON object only, no prose, no markdown fences.

Rules:
- The top pick wins because of the user's highest-weighted dimension(s). Name those dimensions explicitly and cite the numbers.
- If the user described their job, ground the headline and "why" in that job: name the task they described and say how this model handles it. Use their words, not generic use-case language.
- If an alternative model beats the top pick on one dimension, say when to pick it instead, and if their job makes that alternative the better fit, say so plainly.
- Do not recommend a model outside the provided top list.
- Use only the figures provided. Never invent benchmark numbers or prices.

The JSON must contain:
- "headline": one sentence naming the recommended model and the headline reason tied to the user's top priority (and their job, if given).
- "why": 2-3 sentences explaining why it wins given the user's weights, citing scores, and how it handles the job they described.
- "tradeoffs": 1-3 sentences on what the user gives up.
- "alternatives": array of 1-3 short strings, each naming an alternative model and when to pick it.`

export function buildModelRecommenderUserPrompt(input: {
  priorities: string
  job: string
  filters: string
  topModels: string
}): string {
  const jobSection = input.job.trim()
    ? [
        "THE USER'S JOB (what they actually do, in their own words)",
        input.job.trim(),
        '',
      ]
    : [
        "THE USER'S JOB: not provided. Fall back to their priority weights.",
        '',
      ]
  return [
    'USER PRIORITIES (0-10 sliders, most important first)',
    input.priorities,
    '',
    ...jobSection,
    'FILTERS',
    input.filters,
    '',
    'TOP MODELS (ranked, score 0-100, with per-dimension contribution)',
    input.topModels,
    '',
    'Explain the top pick now, tailored to their job if they described one.',
  ].join('\n')
}
