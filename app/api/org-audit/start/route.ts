// POST /api/org-audit/start  (Server-Sent Events)
// Runs research + extraction + gap-question selection inside THIS request and
// streams progress. One request = one instance, so the run state stays coherent.

import { NextRequest } from 'next/server'
import { clientIp } from '@/lib/org-audit/request'
import { getRun, orgRateLimit } from '@/lib/org-audit/store'
import { runQuestionsStage, runResearchStage } from '@/lib/org-audit/pipeline'
import { createSSEResponse } from '@/lib/org-audit/sse'
import { CostCapExceededError } from '@/lib/org-audit/cost'
import { LIMITS } from '@/lib/org-audit/config'

export const runtime = 'nodejs'
export const maxDuration = 300
export const dynamic = 'force-dynamic'

export async function POST(request: NextRequest) {
  const ip = clientIp(request)
  if (orgRateLimit(ip, 'ip_step')) {
    return Response.json({ error: 'Please wait a moment before starting another run.' }, { status: 429 })
  }

  let runId = ''
  try {
    const body = await request.json()
    runId = String((body as { runId?: string }).runId ?? '')
  } catch {
    // Fall through to the validation below.
  }

  const run = runId ? await getRun(runId) : null
  if (!run) {
    return Response.json({ error: 'Run not found. Please start again.' }, { status: 404 })
  }

  const { response, send, close } = createSSEResponse()

  // Stream the run in the background of this request.
  void (async () => {
    try {
      send('status', { stage: 'researching', message: 'Reading your site', progress: 6 })

      const { research, findingSet, warnings } = await runResearchStage(run.id)

      send('status', {
        stage: 'extracting',
        message: 'Mapping your workflows',
        progress: 80,
        pagesRead: research.pages.length,
        searchesRun: research.searches.length,
      })

      await runQuestionsStage(run.id, findingSet, [])

      const updated = await getRun(run.id)
      send('done', {
        runId: run.id,
        domain: run.domain,
        summary: findingSet.summary,
        findings: findingSet.findings,
        pagesRead: research.pages.length,
        searchesRun: research.searches.length,
        degraded: research.degraded ?? [],
        warnings: [...new Set(warnings)],
        questions: updated?.questions ?? [],
        limits: { maxQuestions: LIMITS.maxQuestions },
      })
    } catch (error) {
      const message =
        error instanceof CostCapExceededError
          ? error.message
          : 'We could not finish the research. You can still answer a few questions and get a shorter blueprint.'
      send('error', { message, recoverable: true })
    } finally {
      close()
    }
  })()

  return response
}
