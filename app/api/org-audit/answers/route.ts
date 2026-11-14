// POST /api/org-audit/answers  (Server-Sent Events)
// Records the visitor's gap answers, then builds the blueprint inside this
// request, streaming progress and finishing with the result id.

import { NextRequest } from 'next/server'
import { clientIp, readJson } from '@/lib/org-audit/request'
import { getRun, orgRateLimit, resultIdFor } from '@/lib/org-audit/store'
import { runAnswersStage, runBlueprintStage } from '@/lib/org-audit/pipeline'
import { createSSEResponse } from '@/lib/org-audit/sse'
import { CostCapExceededError } from '@/lib/org-audit/cost'

export const runtime = 'nodejs'
// The blueprint pipeline (core + team + brain, paced against Groq's 8k/min
// window) can exceed five minutes; give it headroom instead of being killed.
export const maxDuration = 600
export const dynamic = 'force-dynamic'

export async function POST(request: NextRequest) {
  const ip = clientIp(request)
  if (orgRateLimit(ip, 'ip_step')) {
    return Response.json({ error: 'Please wait a moment before submitting again.' }, { status: 429 })
  }

  const body = await readJson(request)
  const runId = String((body?.runId as string) ?? '')
  const answersRaw = (body?.answers ?? {}) as Record<string, unknown>

  const run = runId ? await getRun(runId) : null
  if (!run) {
    return Response.json({ error: 'Run not found. Please start again.' }, { status: 404 })
  }
  if (run.status.stage === 'blueprinting' || run.status.stage === 'complete') {
    // Idempotent: a double submit returns the existing result.
    return Response.json({ error: 'already_started' }, { status: 409, headers: { 'x-run-id': run.id } })
  }

  const { response, send, close } = createSSEResponse()

  void (async () => {
    try {
      send('status', { stage: 'answered', message: 'Saving your answers', progress: 91 })
      await runAnswersStage(run.id, answersRaw)

      send('status', { stage: 'blueprinting', message: 'Reading your research', progress: 93 })
      const { partial, warnings } = await runBlueprintStage(run.id)

      const updated = await getRun(run.id)
      const resultId = resultIdFor(run.id)

      send('done', {
        runId: run.id,
        resultId,
        domain: run.domain,
        partial,
        warnings: [...new Set(warnings)],
        overall: updated?.blueprint?.scores.overall ?? null,
      })
    } catch (error) {
      const message =
        error instanceof CostCapExceededError
          ? error.message
          : 'We hit a problem building the blueprint. Your answers are saved; please try again.'
      send('error', { message, recoverable: true })
    } finally {
      close()
    }
  })()

  return response
}
