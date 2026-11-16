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

const BodySchema = z.object({
  email: z.string().trim().max(320),
  recipe: z.string().trim().max(120).default(''),
  title: z.string().trim().max(200).default(''),
  problem: z.string().trim().max(600).optional(),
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
<body style="font-family:Georgia,serif;color:#1f1d1a;line-height:1.6;max-width:680px;margin:0 auto;padding:24px">
  <p style="font-size:13px;letter-spacing:.08em;text-transform:uppercase;color:#625a50">AI Agentship · Agent Cookbook</p>
  <h1 style="font-size:22px;margin:8px 0 6px">Blueprint: ${esc(recipe.title)}</h1>
  <p style="font-size:14px;color:#625a50;margin:0 0 16px">${esc(recipe.timeToValue)} · ${difficultyLabel}</p>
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
          `<li style="margin-bottom:10px"><strong>${i + 1}. ${esc(s.agent)}</strong> — ${esc(s.action)}<br /><span style="color:#625a50;font-size:13px">Handoff: ${esc(s.handoff)}</span></li>`,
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

  <p style="font-size:14px;margin-top:28px"><a href="${url}" style="color:#a3472a">Open the full recipe on the site</a> (interactive version, with the same content).</p>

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
  const recipe = recipeSlug ? getRecipe(recipeSlug) : undefined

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

  // Curated recipes: email the blueprint itself, best-effort.
  let emailSent = false
  if (recipe) {
    const sent = await sendPlunkEmail({
      to: email,
      subject: `Your blueprint: ${recipe.title}`,
      body: blueprintEmail(recipe),
    })
    emailSent = sent.ok
    if (!sent.ok) console.warn('[plunk] cookbook blueprint email failed:', sent.error)
  }

  console.warn('[lead]', JSON.stringify({ source: 'cookbook', email, recipe: recipeSlug || 'custom', ip, emailSent }))

  return NextResponse.json({ ok: true, emailSent })
}
