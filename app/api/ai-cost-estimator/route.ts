import { NextResponse } from 'next/server'
import { z } from 'zod'
import { generate } from '@/lib/org-audit/llm'
import { TokenCostRecommendationSchema } from '@/lib/ai-cost-estimator/schema'
import { TOKEN_COST_SYSTEM_PROMPT, buildTokenCostUserPrompt } from '@/lib/ai-cost-estimator/prompt'

export const runtime = 'nodejs'
export const maxDuration = 60

const BodySchema = z.object({
  goal: z.enum(['cheapest', 'value', 'balanced', 'quality']),
  tasksPerMonth: z.number().min(0).max(10_000_000),
  avgInputTokens: z.number().min(0).max(1_000_000),
  avgOutputTokens: z.number().min(0).max(1_000_000),
  selectedModelIds: z.array(z.string()).max(20),
  selectedToolIds: z.array(z.string()).max(20),
  humanHoursPerMonth: z.number().min(0).max(10_000),
  hourlyRate: z.number().min(0).max(10_000),
  setupCostUsd: z.number().min(0).max(1_000_000),
  computed: z.object({
    cheapestModel: z.string(),
    cheapestMonthly: z.string(),
    mostExpensiveModel: z.string(),
    mostExpensiveMonthly: z.string(),
    toolingMonthly: z.string(),
    aiMonthly: z.string(),
    humanMonthly: z.string(),
    monthlySavings: z.string(),
    savingsPct: z.string(),
    breakEvenMonths: z.string(),
    selectedModels: z.string(),
    recommendedPick: z.string(),
    recommendedReason: z.string(),
    qualityFloor: z.number().min(0).max(100),
  }),
})

const GOAL_LABELS: Record<string, string> = {
  cheapest: 'Cheapest possible (lowest monthly cost wins)',
  value: 'Best value (intelligence per dollar wins)',
  balanced: 'Balanced (quality without frontier prices)',
  quality: 'Max quality (highest intelligence wins)',
}

// Keep AI output inside the site's copy rules: no em/en dashes, typographic
// apostrophes.
function sanitize(s: string): string {
  return s
    .replace(/[\u2014\u2013]/g, ' - ')
    .replace(/(\w)'(\w)/g, "$1\u2019$2")
    .replace(/\s+/g, ' ')
    .trim()
}

export async function POST(request: Request) {
  let body: unknown
  try {
    body = await request.json()
  } catch {
    return NextResponse.json({ error: 'Invalid request body.' }, { status: 400 })
  }

  const parsed = BodySchema.safeParse(body)
  if (!parsed.success) {
    return NextResponse.json(
      { error: parsed.error.issues[0]?.message ?? 'Invalid input.' },
      { status: 400 },
    )
  }

  const input = parsed.data
  const runId = `cost-${crypto.randomUUID()}`

  try {
    const result = await generate({
      tier: 'blueprint',
      model: 'nvidia/nemotron-3.5-super-vl-120b-a12b',
      provider: 'nvidia',
      system: TOKEN_COST_SYSTEM_PROMPT,
      user: buildTokenCostUserPrompt({
        goal: GOAL_LABELS[input.goal] ?? input.goal,
        tasksPerMonth: input.tasksPerMonth,
        avgInputTokens: input.avgInputTokens,
        avgOutputTokens: input.avgOutputTokens,
        selectedModels: input.computed.selectedModels,
        cheapestModel: input.computed.cheapestModel,
        cheapestMonthly: input.computed.cheapestMonthly,
        mostExpensiveModel: input.computed.mostExpensiveModel,
        mostExpensiveMonthly: input.computed.mostExpensiveMonthly,
        toolingMonthly: input.computed.toolingMonthly,
        aiMonthly: input.computed.aiMonthly,
        humanMonthly: input.computed.humanMonthly,
        monthlySavings: input.computed.monthlySavings,
        savingsPct: input.computed.savingsPct,
        breakEvenMonths: input.computed.breakEvenMonths,
        recommendedPick: input.computed.recommendedPick,
        recommendedReason: input.computed.recommendedReason,
        qualityFloor: input.computed.qualityFloor,
      }),
      schema: TokenCostRecommendationSchema,
      runId,
      label: 'ai-cost-estimator',
      temperature: 0.3,
      maxTokens: 1_200,
      reasoningEffort: 'low',
    })
    const data = result.data
    return NextResponse.json({
      recommendation: {
        recommended_routing: sanitize(data.recommended_routing),
        model_rationale: sanitize(data.model_rationale),
        cost_levers: data.cost_levers.map(sanitize),
        risk_notes: sanitize(data.risk_notes),
        summary: sanitize(data.summary),
      },
      model: result.model,
    })
  } catch (error) {
    console.error(
      '[ai-cost-estimator] generation failed:',
      error instanceof Error ? `${error.name}:${(error as { code?: string }).code ?? ''} ${error.message}` : String(error),
    )
    return NextResponse.json(
      { error: 'We could not generate a recommendation right now. Please try again in a moment.' },
      { status: 502 },
    )
  }
}
