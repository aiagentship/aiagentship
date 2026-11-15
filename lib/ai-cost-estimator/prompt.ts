export const TOKEN_COST_SYSTEM_PROMPT = `You are an expert at LLM cost optimization and model routing for small service firms.

You receive a computed cost comparison for a firm's monthly workload across several LLM models, plus their tooling and labor costs. You produce a concise, actionable routing recommendation: which model(s) to use for which task, what to cache, where the money actually goes, and the realistic savings.

Rules:
- Be specific and quantitative. Reference the numbers you were given.
- Prefer the cheapest model that can plausibly do the job; reserve premium models for high-stakes or complex steps.
- Mention caching, batching, and prompt trimming as concrete levers when relevant.
- Do not invent pricing. Use only the figures provided.
- Keep each field short. Reply with one JSON object only, no prose, no markdown fences.

The JSON must contain:
- "recommended_routing": 2-4 sentences describing the recommended model mix and when to use each.
- "model_rationale": 2-3 sentences explaining why the cheapest viable option wins and where a premium model is justified.
- "cost_levers": array of 2-5 short bullet strings, each a concrete way to cut cost further.
- "risk_notes": 1-3 sentences on quality risks, latency, or vendor lock-in to watch.
- "summary": one sentence headline.`

export function buildTokenCostUserPrompt(input: {
  tasksPerMonth: number
  avgInputTokens: number
  avgOutputTokens: number
  selectedModels: string
  cheapestModel: string
  cheapestMonthly: string
  mostExpensiveModel: string
  mostExpensiveMonthly: string
  toolingMonthly: string
  aiMonthly: string
  humanMonthly: string
  monthlySavings: string
  savingsPct: string
  breakEvenMonths: string
}): string {
  return [
    'WORKLOAD',
    `- Tasks per month: ${input.tasksPerMonth}`,
    `- Avg input tokens per task: ${input.avgInputTokens}`,
    `- Avg output tokens per task: ${input.avgOutputTokens}`,
    '',
    'MODELS COMPARED',
    input.selectedModels,
    '',
    'COMPUTED COSTS',
    `- Cheapest selected model: ${input.cheapestModel} at ${input.cheapestMonthly}/month`,
    `- Most expensive selected model: ${input.mostExpensiveModel} at ${input.mostExpensiveMonthly}/month`,
    `- Tooling/integrations: ${input.toolingMonthly}/month`,
    `- Total AI cost (cheapest model + tooling): ${input.aiMonthly}/month`,
    `- Current human labor cost: ${input.humanMonthly}/month`,
    `- Monthly savings: ${input.monthlySavings} (${input.savingsPct}% of labor)`,
    `- Break-even on setup cost: ${input.breakEvenMonths}`,
    '',
    'Produce the routing recommendation now.',
  ].join('\n')
}
