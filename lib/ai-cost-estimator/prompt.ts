export const TOKEN_COST_SYSTEM_PROMPT = `You are an expert at LLM cost optimization and model routing for small service firms.

You receive a computed cost comparison for a firm's monthly workload across the models THEY selected, their tooling and labor costs, their stated goal, and a computed recommendation. You produce a concise, actionable routing plan that follows their choice.

Plain-language framing: "routing" simply means deciding which of the user's selected models handles which kind of task, instead of sending everything to one model. Write for a business owner, not an engineer.

Rules:
- Route ONLY among the user's selected models. Never name a model that is not in their selection.
- Anchor the plan to the user's stated goal: "cheapest possible" means the cheapest selected model leads; "best value" means intelligence per dollar leads; "max quality" means the highest-intelligence selected model leads; "balanced" means the computed recommendation leads. If you disagree with the computed recommendation, say why in one sentence, then still follow the goal.
- The user's quality floor is the lowest intelligence in their selection. Do not propose dropping below it unless the goal is explicitly "cheapest possible".
- Be specific and quantitative. Reference the numbers you were given (costs, intelligence, speed).
- FIGURES: every dollar amount, percentage and per-task cost you write must be copied exactly from the figures provided in the user message. Do not compute new monthly totals, do not scale figures to different volumes, and do not quote a number unless it appears in the provided list. If you need a number that is not provided, omit it.
- When you state a monthly cost, say whose cost it is: "at your volume" or "per task at your volume", so the reader knows it is tied to their stated workload.
- Mention caching, batching, and prompt trimming as concrete levers when relevant.
- Keep each field short. Reply with one JSON object only, no prose, no markdown fences.

The JSON must contain:
- "recommended_routing": 2-4 sentences describing the recommended model mix and when to use each, named from the selection.
- "model_rationale": 2-3 sentences explaining why the pick fits the user's goal and where a premium model is justified.
- "cost_levers": array of 2-5 short bullet strings, each a concrete way to cut cost further.
- "risk_notes": 1-3 sentences on quality risks, latency, or vendor lock-in to watch.
- "summary": one sentence headline that names the pick and the goal.`

export function buildTokenCostUserPrompt(input: {
  goal: string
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
  recommendedPick: string
  recommendedReason: string
  qualityFloor: number
}): string {
  return [
    `USER'S GOAL: ${input.goal}`,
    `Computed recommendation (follow this unless you have a strong reason not to): ${input.recommendedPick} - ${input.recommendedReason}`,
    `User's quality floor (lowest intelligence in selection): ${input.qualityFloor}/100`,
    'FIGURE DISCIPLINE: every cost figure below is pre-computed for this exact workload. Quote them verbatim. Never invent, recompute or extrapolate a dollar amount.',
    '',
    'WORKLOAD',
    `- Tasks per month: ${input.tasksPerMonth}`,
    `- Avg input tokens per task: ${input.avgInputTokens}`,
    `- Avg output tokens per task: ${input.avgOutputTokens}`,
    '',
    'MODELS COMPARED (the ONLY models you may recommend from)',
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
