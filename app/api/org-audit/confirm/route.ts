// POST /api/org-audit/confirm
// The visitor confirms their email address (entered on the results page or
// carried over from the flow). This unlocks the full blueprint, sends the
// visitor email, notifies the operator, and records the lead in Plunk.

import { NextRequest, NextResponse } from 'next/server'
import { clientIp, EMAIL_RE, readJson } from '@/lib/org-audit/request'
import { getResult, getRun, markResultConfirmed, orgRateLimit, updateRun } from '@/lib/org-audit/store'
import { sendOperatorNotify, sendVisitorResult } from '@/lib/org-audit/email'
import { absoluteUrl } from '@/lib/offer'

export const runtime = 'nodejs'
export const maxDuration = 60
export const dynamic = 'force-dynamic'

export async function POST(request: NextRequest) {
  const ip = clientIp(request)
  if (orgRateLimit(ip, 'ip_step')) {
    return NextResponse.json({ error: 'Please wait a moment and try again.' }, { status: 429 })
  }

  const body = await readJson(request)
  const id = String((body?.id as string) ?? '')
  const email = String((body?.email as string) ?? '').trim().toLowerCase().slice(0, 254)

  if (!/^[a-f0-9]{16,64}$/.test(id)) {
    return NextResponse.json({ error: 'Invalid result link.' }, { status: 400 })
  }
  if (!EMAIL_RE.test(email)) {
    return NextResponse.json({ error: 'Enter a valid email address.' }, { status: 400 })
  }

  const row = await getResult(id)
  if (!row) {
    return NextResponse.json({ error: 'Result not found.' }, { status: 404 })
  }

  const run = await getRun(row.runId)
  const blueprint = row.blueprint

  // The email must match the one the run was started with, unless the run has
  // no stored email (older runs), in which case we adopt the confirmed address.
  const expected = (run?.email ?? row.email).toLowerCase()
  if (expected && expected !== email) {
    return NextResponse.json(
      { error: 'That email does not match the one used for this audit. Check your inbox for your result link.' },
      { status: 403 },
    )
  }

  const alreadyConfirmed = Boolean(row.confirmedAt)
  if (!alreadyConfirmed) {
    await markResultConfirmed(row.runId)
  }

  const resultUrl = absoluteUrl(`/ai-native-org-audit/results/${id}`)
  const bookingUrl = blueprint.nextStep.bookingUrl
  const topWorkflows = blueprint.workflows.slice(0, 3).map((workflow) => workflow.name)
  const topAgents = blueprint.team.top_three.map(
    (entry) => blueprint.team.agents.find((agent) => agent.id === entry.agent_id)?.name ?? entry.agent_id,
  )

  let emailSent = alreadyConfirmed
  if (!alreadyConfirmed) {
    const outcome = await sendVisitorResult({
      to: email,
      domain: row.domain,
      overallScore: blueprint.scores.overall,
      topWorkflows,
      resultUrl,
      bookingUrl,
      properties: {
        email,
        company: row.domain,
        domain: row.domain,
        overallScore: blueprint.scores.overall,
        topWorkflows,
        topAgents,
        resultUrl,
        runId: row.runId,
      },
    })
    emailSent = outcome.emailSent

    void sendOperatorNotify({
      domain: row.domain,
      email,
      overallScore: blueprint.scores.overall,
      topWorkflows,
      topAgents,
      resultUrl,
      costUsd: blueprint.costUsd ?? 0,
    })
  }

  await markResultConfirmed(row.runId)
  if (run && emailSent && !run.emailSent) {
    await updateRun(run.id, { emailSent: true, confirmedAt: new Date().toISOString() })
  }

  return NextResponse.json({ ok: true, emailSent, resultId: id })
}
