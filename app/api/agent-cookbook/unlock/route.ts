import { NextResponse } from 'next/server'
import { z } from 'zod'
import { getRecipe } from '@/lib/agent-cookbook/recipes'
import { trackPlunkEvent, sendPlunkEmail } from '@/lib/plunk'
import { absoluteUrl } from '@/lib/offer'

// Email unlock for cookbook blueprints: records the contact in Plunk (which
// upserts the contact), forwards to the operator webhook when configured, and
// best-effort emails the blueprint itself for curated recipes. Keys stay in
// server env only, never in the client, URLs or logs.
export const runtime = 'nodejs'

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

const StepSchema = z.object({
  agent: z.string().trim().max(80).default(''),
  action: z.string().trim().max(400).default(''),
  handoff: z.string().trim().max(300).default(''),
})

const BlueprintSchema = z.object({
  architecture: z.string().trim().max(2000).default(''),
  guardrails: z.array(z.string().trim().max(500)).max(10).default([]),
  metrics: z.array(z.string().trim().max(500)).max(10).default([]),
  failureModes: z.array(z.string().trim().max(500)).max(10).default([]),
})

const RecipeDataSchema = z
  .object({
    title: z.string().trim().max(200).optional(),
    summary: z.string().trim().max(2000).optional(),
    trigger: z.string().trim().max(500).optional(),
    tools: z.array(z.string().trim().max(200)).max(20).optional(),
    stack: z.array(z.string().trim().max(60)).max(20).optional(),
    timeToValue: z.string().trim().max(80).optional(),
    difficulty: z.string().trim().max(40).optional(),
    steps: z.array(StepSchema).max(10).optional(),
    skill: z.string().max(25000).optional(),
    workflow: z.string().max(25000).optional(),
    blueprint: BlueprintSchema.optional(),
  })
  .optional()

const BodySchema = z.object({
  email: z.string().trim().max(320),
  recipe: z.string().trim().max(120).default(''),
  title: z.string().trim().max(200).default(''),
  problem: z.string().trim().max(600).optional(),
  recipeData: RecipeDataSchema,
})

function esc(s: string): string {
  return s
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
}

function list(items: string[]): string {
  return items.map((item) => `<li>${esc(item)}</li>`).join('')
}

function blueprintEmail(recipe: {
  title: string
  slug: string
  summary: string
  trigger: string
  tools: string[]
  stack: string[]
  timeToValue: string
  difficulty: string
  steps: { agent: string; action: string; handoff: string }[]
  skill: string
  workflow: string
  blueprint: { architecture: string; guardrails: string[]; metrics: string[]; failureModes: string[] }
}): string {
  const url = absoluteUrl(`/agent-cookbook/${recipe.slug}`)
  const difficultyLabel =
    recipe.difficulty === 'quick-win' ? 'Quick win' : recipe.difficulty === 'weekend' ? 'Weekend build' : 'Project'
  return `<!doctype html>
<html>
<body style="font-family:Georgia,serif;color:#16211F;line-height:1.6;max-width:680px;margin:0 auto;padding:24px">
  <p style="font-size:13px;letter-spacing:.08em;text-transform:uppercase;color:#5F706A">AI Agentship · Agent Cookbook</p>
  <h1 style="font-size:22px;margin:8px 0 6px">Blueprint: ${esc(recipe.title)}</h1>
  <p style="font-size:14px;color:#5F706A;margin:0 0 16px">${esc(recipe.timeToValue)} · ${difficultyLabel}</p>
  <p style="font-size:15px">${esc(recipe.summary)}</p>

  <h2 style="font-size:16px;margin:24px 0 6px">Trigger</h2>
  <p style="font-size:14px">${esc(recipe.trigger)}</p>

  <h2 style="font-size:16px;margin:24px 0 6px">Required tools &amp; APIs</h2>
  <p style="font-size:14px">${esc(recipe.tools.join(' · '))}</p>

  <h2 style="font-size:16px;margin:24px 0 6px">Tech stack</h2>
  <p style="font-size:14px">${esc(recipe.stack.join(' · '))}</p>

  <h2 style="font-size:16px;margin:24px 0 6px">How the agents hand off work</h2>
  <ol style="font-size:14px;padding-left:20px">
    ${recipe.steps
      .map(
        (s, i) =>
          `<li style="margin-bottom:10px"><strong>${i + 1}. ${esc(s.agent)}</strong> — ${esc(s.action)}<br /><span style="color:#5F706A;font-size:13px">Handoff: ${esc(s.handoff)}</span></li>`,
      )
      .join('')}
  </ol>

  <h2 style="font-size:16px;margin:24px 0 6px">Blueprint</h2>
  <p style="font-size:14px">${esc(recipe.blueprint.architecture)}</p>
  <h3 style="font-size:14px;margin:16px 0 4px">Guardrails</h3>
  <ul style="font-size:14px">${list(recipe.blueprint.guardrails)}</ul>
  <h3 style="font-size:14px;margin:16px 0 4px">Metrics worth watching</h3>
  <ul style="font-size:14px">${list(recipe.blueprint.metrics)}</ul>
  <h3 style="font-size:14px;margin:16px 0 4px">Failure modes</h3>
  <ul style="font-size:14px">${list(recipe.blueprint.failureModes)}</ul>

  <h2 style="font-size:16px;margin:24px 0 6px">SKILL.md (copy-paste ready)</h2>
  <pre style="font-size:12px;background:#f6f3ee;padding:12px;border-radius:8px;white-space:pre-wrap;word-break:break-word;overflow-x:auto">${esc(recipe.skill)}</pre>

  <h2 style="font-size:16px;margin:24px 0 6px">Workflow JSON (portable spec)</h2>
  <pre style="font-size:12px;background:#f6f3ee;padding:12px;border-radius:8px;white-space:pre-wrap;word-break:break-word;overflow-x:auto">${esc(recipe.workflow)}</pre>

  <p style="font-size:14px;margin-top:28px"><a href="${url}" style="color:#2A8C82">Open the full recipe on the site</a> (interactive version, with the same content).</p>

  <hr style="border:none;border-top:1px solid #e5e5e5;margin:28px 0" />
  <p style="font-size:12px;color:#666">
    AI Agentship &middot; aiagentship.com &middot; Building AI-native organizations for B2B service firms.<br />
    You are receiving this because you unlocked a blueprint on the Agent Cookbook. Reply any time to be removed.<br />
    To unsubscribe from future emails, <a href="mailto:hello@aiagentship.com?subject=Unsubscribe" style="color:#666">click here</a>.
  </p>
</body>
</html>`
}

export async function POST(request: Request) {
  const ip = request.headers.get('x-forwarded-for')?.split(',')[0]?.trim() || 'local'
  if (rateLimited(ip)) {
    return NextResponse.json({ error: 'Too many unlock requests. Please try again in a few minutes.' }, { status: 429 })
  }

  let body: unknown
  try {
    body = await request.json()
  } catch {
    return NextResponse.json({ error: 'Invalid request.' }, { status: 400 })
  }

  const parsed = BodySchema.safeParse(body)
  if (!parsed.success) {
    return NextResponse.json({ error: 'Invalid input.' }, { status: 400 })
  }

  const email = parsed.data.email
  if (!/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(email)) {
    return NextResponse.json({ error: 'Enter a valid email address.' }, { status: 400 })
  }

  const recipeSlug = parsed.data.recipe
  const title = parsed.data.title
  const curated = recipeSlug ? getRecipe(recipeSlug) : undefined

  // Build an email-ready recipe from curated data or the client-supplied generated recipe.
  type EmailRecipe = {
    title: string
    slug: string
    summary: string
    trigger: string
    tools: string[]
    stack: string[]
    timeToValue: string
    difficulty: string
    steps: { agent: string; action: string; handoff: string }[]
    skill: string
    workflow: string
    blueprint: { architecture: string; guardrails: string[]; metrics: string[]; failureModes: string[] }
  }
  const rd = parsed.data.recipeData
  const emailRecipe: EmailRecipe | undefined = curated
    ? {
        title: curated.title,
        slug: curated.slug,
        summary: curated.summary,
        trigger: curated.trigger,
        tools: curated.tools,
        stack: curated.stack,
        timeToValue: curated.timeToValue,
        difficulty: curated.difficulty,
        steps: curated.steps,
        skill: curated.skill,
        workflow: curated.workflow,
        blueprint: curated.blueprint,
      }
    : rd && (rd.title || rd.summary || rd.blueprint)
      ? {
          title: rd.title || title || 'Custom agent recipe',
          slug: recipeSlug || 'custom',
          summary: rd.summary || '',
          trigger: rd.trigger || '',
          tools: rd.tools || [],
          stack: rd.stack || [],
          timeToValue: rd.timeToValue || '',
          difficulty: rd.difficulty || '',
          steps: rd.steps || [],
          skill: rd.skill || '',
          workflow: rd.workflow || '',
          blueprint: {
            architecture: rd.blueprint?.architecture || '',
            guardrails: rd.blueprint?.guardrails || [],
            metrics: rd.blueprint?.metrics || [],
            failureModes: rd.blueprint?.failureModes || [],
          },
        }
      : undefined

  // Best-effort contact record: upserts the contact in Plunk.
  const track = await trackPlunkEvent({
    email,
    event: 'cookbook_blueprint_unlocked',
    data: {
      recipe: recipeSlug || 'custom',
      ...(title ? { title } : {}),
      ...(parsed.data.problem ? { problem: parsed.data.problem } : {}),
    },
  })
  if (!track.ok) console.warn('[plunk] cookbook track failed:', track.error)

  // Operator-side webhook, best-effort, same shape as the other lead routes.
  const webhook = process.env.LEAD_WEBHOOK_URL
  if (webhook) {
    try {
      await fetch(webhook, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          email,
          source: 'cookbook',
          goal: title || parsed.data.problem || 'Agent Cookbook blueprint unlock',
          recipe: recipeSlug || 'custom',
          receivedAt: new Date().toISOString(),
          ip,
        }),
        signal: AbortSignal.timeout(8000),
      })
    } catch {
      // Delivery failure must not surface to the visitor; the unlock stands.
    }
  }

  // Curated or generated recipes: email the full recipe, best-effort.
  let emailSent = false
  if (emailRecipe) {
    const sent = await sendPlunkEmail({
      to: email,
      subject: `Your blueprint: ${emailRecipe.title}`,
      body: blueprintEmail(emailRecipe),
    })
    emailSent = sent.ok
    if (!sent.ok) console.warn('[plunk] cookbook blueprint email failed:', sent.error)
    else console.log('[plunk] cookbook blueprint email queued:', sent.emailId, sent.status)
  }

  console.warn('[lead]', JSON.stringify({ source: 'cookbook', email, recipe: recipeSlug || 'custom', ip, emailSent }))

  return NextResponse.json({ ok: true, emailSent })
}
