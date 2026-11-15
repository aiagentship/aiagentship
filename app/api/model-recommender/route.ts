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
  topModels: z.string().min(10).max(4000),
})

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
  try {
    const result = await generate({
      tier: 'blueprint',
      model: 'nvidia/nemotron-3.5-super-vl-120b-a12b',
      provider: 'nvidia',
      system: MODEL_RECOMMENDER_SYSTEM_PROMPT,
      user: buildModelRecommenderUserPrompt({
        weights: `Intelligence ${input.weights.intelligence}/10, Speed ${input.weights.speed}/10, Cost ${input.weights.cost}/10, Context ${input.weights.context}/10`,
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
    return NextResponse.json({ explanation: result.data, model: result.model })
  } catch (error) {
    console.error('[model-recommender] generation failed:', error instanceof Error ? error.message : String(error))
    return NextResponse.json({ error: 'We could not generate an explanation right now. Please try again.' }, { status: 502 })
  }
}
