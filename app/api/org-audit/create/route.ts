// POST /api/org-audit/create
// Validates the visitor's domain + email, applies rate limits and bot checks,
// and creates the run. Research starts on /api/org-audit/start so this stays fast.

import { NextResponse, after } from 'next/server'
import { clientIp, looksLikeBot, parseCreateInput, readJson } from '@/lib/org-audit/request'
import { createRun, newRunId, orgRateLimit } from '@/lib/org-audit/store'
import { pushLeadToAttio } from '@/lib/attio'

export const runtime = 'nodejs'
export const maxDuration = 30

export async function POST(request: Request) {
  const ip = clientIp(request as unknown as import('next/server').NextRequest)

  const body = await readJson(request as unknown as import('next/server').NextRequest)
  const input = parseCreateInput(body)
  if ('error' in input) {
    return NextResponse.json({ error: input.error }, { status: 400 })
  }

  if (looksLikeBot(input.startedAt)) {
    return NextResponse.json({ error: 'That was quick. Please take a moment and try again.' }, { status: 429 })
  }
  if (orgRateLimit(ip, 'ip_runs')) {
    return NextResponse.json(
      { error: 'Too many audits from this connection. Please try again in a few minutes.' },
      { status: 429 },
    )
  }
  if (orgRateLimit(input.email, 'email_runs')) {
    return NextResponse.json(
      { error: 'That email has already run a few audits today. Please try again later.' },
      { status: 429 },
    )
  }

  const run = await createRun({
    id: newRunId(),
    domain: input.domain,
    email: input.email,
    consent: input.consent,
    team_size: input.team_size,
    primary_bottleneck: input.primary_bottleneck,
    tool_stack: input.tool_stack,
  })

  // Push lead to Attio CRM after the response completes. A bare floating
  // promise gets frozen by the serverless runtime, so use after(): it keeps
  // the response fast while the CRM write still happens.
  after(async () => {
    const outcome = await pushLeadToAttio({
      domain: input.domain,
      email: input.email,
      companyName: run.domain,
    })
    if (!outcome.ok) console.error('[attio] lead push failed:', outcome.error)
  })

  return NextResponse.json({ runId: run.id, domain: run.domain })
}
