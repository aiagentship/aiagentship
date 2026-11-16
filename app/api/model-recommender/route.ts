import { NextResponse } from 'next/server'
import { z } from 'zod'
import { generate } from '@/lib/org-audit/llm'
import { ModelRecommendationExplanationSchema } from '@/lib/model-recommender/schema'
import { MODEL_RECOMMENDER_SYSTEM_PROMPT, buildModelRecommenderUserPrompt } from '@/lib/model-recommender/prompt'

export const runtime = 'nodejs'
export const maxDuration = 60

const BodySchema = z.object({
  weights: z.object({
    intelligence: z.number().min(0).max(10),
    speed: z.number().min(0).max(10),
    cost: z.number().min(0).max(10),
    context: z.number().min(0).max(10),
  }),
  filters: z.string().max(500),
  job: z.string().max(1200).optional().default(''),
  topModels: z.string().min(10).max(4000),
})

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
    return NextResponse.json({ error: parsed.error.issues[0]?.message ?? 'Invalid input.' }, { status: 400 })
  }
  const input = parsed.data
  const runId = `recommender-${crypto.randomUUID()}`

  const prioritiesList: [string, number][] = [
    ['Intelligence', input.weights.intelligence],
    ['Speed', input.weights.speed],
    ['Cost', input.weights.cost],
    ['Context', input.weights.context],
  ]
  prioritiesList.sort((a, b) => b[1] - a[1])
  const priorities = prioritiesList.map(([k, v]) => `${k} ${v}/10`).join(', ')

  try {
    const result = await generate({
      tier: 'blueprint',
      model: 'nvidia/nemotron-3.5-super-vl-120b-a12b',
      provider: 'nvidia',
      system: MODEL_RECOMMENDER_SYSTEM_PROMPT,
      user: buildModelRecommenderUserPrompt({
        priorities,
        job: input.job,
        filters: input.filters,
        topModels: input.topModels,
      }),
      schema: ModelRecommendationExplanationSchema,
      runId,
      label: 'model-recommender',
      temperature: 0.3,
      maxTokens: 900,
      reasoningEffort: 'low',
    })
    const data = result.data
    return NextResponse.json({
      explanation: {
        headline: sanitize(data.headline),
        why: sanitize(data.why),
        tradeoffs: sanitize(data.tradeoffs),
        alternatives: data.alternatives.map(sanitize),
      },
      model: result.model,
    })
  } catch (error) {
    console.error('[model-recommender] generation failed:', error instanceof Error ? error.message : String(error))
    return NextResponse.json({ error: 'We could not generate an explanation right now. Please try again.' }, { status: 502 })
  }
}
