// Shared serializer for the results payload, used by both the API route and
// the server-rendered results page so the two can never drift.

import { getResult, getRun, getAnswers } from './store.ts'
import { absoluteUrl } from '../offer.ts'

export type ResultPayload = {
  resultId: string
  domain: string
  confirmed: boolean
  generatedAt: string
  partial: boolean
  warnings: string[]
  scores: unknown
  executiveSummary: string
  workflows: unknown[]
  brainMap: unknown[]
  roadmap: unknown[]
  risksAndGuardrails: string[]
  whatWeNeedFromYou: string[]
  nextStep: { text: string; bookingUrl: string }
  resultUrl: string
  team: unknown
  brainPreview: unknown[]
  upgrade: { kitUrl: string; bookingUrl: string; orgBuildUrl: string }
  visitorAnswers: { key: string; value: string }[]
  automationRecipes: unknown[]
}

/** Build the public payload for a result id, or null when it does not exist. */
export async function resultPayload(id: string): Promise<ResultPayload | null> {
  const row = await getResult(id)
  if (!row) return null
  const run = await getRun(row.runId)
  const blueprint = row.blueprint
  const answerRow = await getAnswers(row.runId)
  const confirmed = Boolean(row.confirmedAt)

  return {
    resultId: id,
    domain: row.domain,
    confirmed,
    generatedAt: blueprint.generatedAt,
    partial: Boolean(blueprint.partial),
    warnings: run?.warnings ?? [],
    scores: blueprint.scores,
    executiveSummary: blueprint.executiveSummary,
    workflows: blueprint.workflows,
    brainMap: blueprint.workflowBrainMap,
    roadmap: blueprint.roadmap,
    risksAndGuardrails: blueprint.risksAndGuardrails,
    whatWeNeedFromYou: blueprint.whatWeNeedFromYou,
    nextStep: { ...blueprint.nextStep },
    resultUrl: absoluteUrl(`/ai-native-org-audit/results/${id}`),
    team: blueprint.team,
    brainPreview: confirmed
      ? blueprint.brainCards
      : blueprint.brainCards.map((card) => ({
          id: card.id,
          title: card.title,
          status: card.status,
          content: '',
          sources: [],
          confidence: card.confidence,
        })),
    visitorAnswers: (answerRow?.answers ?? [])
      .filter((a: any) => !a.skipped && a.value)
      .map((a: any) => ({ key: a.key, value: String(a.value) })),
    automationRecipes: (blueprint as any).automationRecipes ?? [],
    upgrade: {
      kitUrl: process.env.WHOP_URL?.trim() || 'https://whop.com/ai-agentship-com/agent-workforce-kit/',
      bookingUrl: process.env.BOOKING_URL?.trim() || 'https://calendly.com/chat-aiagentship/30min',
      orgBuildUrl: process.env.ORG_BUILD_URL?.trim() || 'https://whop.com/ai-agentship-com/ai-native-org-build/',
    },
  }
}
