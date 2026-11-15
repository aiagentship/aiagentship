import { NextResponse } from 'next/server'
import { z } from 'zod'
import { generate } from '@/lib/org-audit/llm'
import { AgentSkillSchema } from '@/lib/agent-skills/schema'
import { AGENT_SKILL_SYSTEM_PROMPT, buildSkillUserPrompt } from '@/lib/agent-skills/prompt'

export const runtime = 'nodejs'
export const maxDuration = 60

const BodySchema = z.object({
  name: z.string().trim().min(1).max(80),
  purpose: z.string().trim().min(10).max(1000),
  triggers: z.string().trim().max(1000).default(''),
  tools: z.string().trim().max(1000).default(''),
  knowledge: z.string().trim().max(1000).default(''),
  autonomy: z.string().trim().max(200).default('drafts'),
  outputs: z.string().trim().max(1000).default(''),
  guardrails: z.string().trim().max(1000).default(''),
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
    return NextResponse.json(
      { error: parsed.error.issues[0]?.message ?? 'Invalid input.' },
      { status: 400 },
    )
  }

  const input = parsed.data
  const runId = `skill-${crypto.randomUUID()}`

  try {
    const result = await generate({
      tier: 'blueprint',
      model: 'nvidia/nemotron-3.5-super-vl-120b-a12b',
      provider: 'nvidia',
      system: AGENT_SKILL_SYSTEM_PROMPT,
      user: buildSkillUserPrompt(input),
      schema: AgentSkillSchema,
      runId,
      label: 'agent-skill-generator',
      temperature: 0.3,
      maxTokens: 2_000,
      reasoningEffort: 'low',
    })
    return NextResponse.json({
      skill: result.data,
      model: result.model,
    })
  } catch (error) {
    console.error(
      '[agent-skills] generation failed:',
      error instanceof Error ? `${error.name}:${(error as { code?: string }).code ?? ''} ${error.message}` : String(error),
    )
    return NextResponse.json(
      { error: 'We could not generate the skill right now. Please try again in a moment.' },
      { status: 502 },
    )
  }
}
