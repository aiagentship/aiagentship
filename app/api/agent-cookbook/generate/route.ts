import { NextResponse } from 'next/server'
import { z } from 'zod'
import { generate } from '@/lib/org-audit/llm'
import { GeneratedRecipeSchema } from '@/lib/agent-cookbook/schema'
import { COOKBOOK_SYSTEM_PROMPT, buildCookbookUserPrompt } from '@/lib/agent-cookbook/prompt'

export const runtime = 'nodejs'
export const maxDuration = 60

const BodySchema = z.object({
  problem: z.string().trim().min(10).max(600),
  departmentHint: z.string().trim().max(60).optional(),
  industryHint: z.string().trim().max(60).optional(),
})

// Light per-IP limit: this endpoint spends model tokens on every call.
const RATE_WINDOW_MS = 10 * 60 * 1000
const RATE_MAX = 5
const hits = new Map<string, number[]>()

function rateLimited(ip: string): boolean {
  const now = Date.now()
  const list = (hits.get(ip) ?? []).filter((t) => now - t < RATE_WINDOW_MS)
  if (list.length >= RATE_MAX) return true
  list.push(now)
  hits.set(ip, list)
  return false
}

// Keep AI output inside the site's copy rules while preserving the line
// structure that SKILL.md and JSON workflow content depends on: no em/en
// dashes, typographic apostrophes in prose, no stray control characters.
function sanitizeMultiline(s: string): string {
  return s
    .replace(/[\u2014\u2013]/g, ' - ')
    .replace(/(\w)'(\w)/g, "$1\u2019$2")
    .replace(/\r\n/g, '\n')
    .replace(/[^\S\n]+/g, (run) => (run.length > 4 ? '    ' : run))
    .replace(/\n{3,}/g, '\n\n')
    .split('\n')
    .map((line) => line.replace(/\s+$/, ''))
    .join('\n')
    .trim()
}

/** Pretty-print the workflow when it parses; otherwise keep the text as-is. */
function normalizeWorkflow(raw: string): string {
  try {
    return JSON.stringify(JSON.parse(raw), null, 2)
  } catch {
    return raw
  }
}

/** Single-line variant for titles, tags and step fields. */
function sanitizeLine(s: string): string {
  return sanitizeMultiline(s).replace(/\n+/g, ' ')
}

export async function POST(request: Request) {
  const ip = request.headers.get('x-forwarded-for')?.split(',')[0]?.trim() || 'local'
  if (rateLimited(ip)) {
    return NextResponse.json(
      { error: 'Too many recipe requests. Please try again in a few minutes.' },
      { status: 429 },
    )
  }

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
  const runId = `cookbook-${crypto.randomUUID()}`

  try {
    const result = await generate({
      tier: 'blueprint',
      model: 'nvidia/nemotron-3.5-super-vl-120b-a12b',
      provider: 'nvidia',
      system: COOKBOOK_SYSTEM_PROMPT,
      user: buildCookbookUserPrompt({
        problem: input.problem,
        departmentHint: input.departmentHint,
        industryHint: input.industryHint,
      }),
      schema: GeneratedRecipeSchema,
      runId,
      label: 'agent-cookbook',
      temperature: 0.4,
      maxTokens: 5_000,
      reasoningEffort: 'low',
    })

    const data = result.data
    const recipe = {
      ...data,
      title: sanitizeLine(data.title),
      bottleneck: sanitizeLine(data.bottleneck),
      summary: sanitizeLine(data.summary),
      trigger: sanitizeLine(data.trigger),
      tools: data.tools.map(sanitizeLine),
      stack: data.stack.map(sanitizeLine),
      timeToValue: sanitizeLine(data.timeToValue),
      steps: data.steps.map((s) => ({
        agent: sanitizeLine(s.agent),
        action: sanitizeLine(s.action),
        handoff: sanitizeLine(s.handoff),
      })),
      skill: sanitizeMultiline(data.skill),
      workflow: normalizeWorkflow(sanitizeMultiline(data.workflow)),
      blueprint: {
        architecture: sanitizeMultiline(data.blueprint.architecture),
        guardrails: data.blueprint.guardrails.map(sanitizeMultiline),
        metrics: data.blueprint.metrics.map(sanitizeMultiline),
        failureModes: data.blueprint.failureModes.map(sanitizeMultiline),
      },
    }

    return NextResponse.json({ recipe, model: result.model })
  } catch (error) {
    console.error(
      '[agent-cookbook] generation failed:',
      error instanceof Error ? `${error.name}:${(error as { code?: string }).code ?? ''} ${error.message}` : String(error),
    )
    return NextResponse.json(
      { error: 'We could not generate that recipe right now. Please try again in a moment.' },
      { status: 502 },
    )
  }
}
