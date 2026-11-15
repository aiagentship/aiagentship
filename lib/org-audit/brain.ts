// Company Brain preview: 6-10 starter knowledge cards drafted from public
// information. Missing content is stated as missing, never invented.

import { generate, type GenerateResult } from './llm.ts'
import { BrainCardsSchema, type BrainCardsParsed } from './schemas.ts'
import { BRAIN_SYSTEM_PROMPT } from './prompts/brain-system.ts'
import { LIMITS } from './config.ts'
import type { Answer, BrainCard, Finding, ResearchBundle } from './types.ts'

export type BrainContext = {
  runId: string
  domain: string
  findings: Finding[]
  answers: Answer[]
  allowedRefs: string[]
}

export function buildBrainPrompt(ctx: BrainContext): string {
  const answered = ctx.answers.filter((answer) => !answer.skipped && answer.value)
  return [
    `Company: ${ctx.domain}`,
    '',
    'FINDINGS (id = evidence ref):',
    ctx.findings.length
      ? ctx.findings
          .slice(0, 40)
          .map(
            (finding) =>
              `- [${finding.id}] (${finding.group}) ${finding.label}: ${finding.value} (source: ${finding.evidence.source_url}, ${finding.evidence.source_type})`,
          )
          .join('\n')
      : '(no findings were extracted)',
    '',
    'VISITOR ANSWERS:',
    answered.length ? answered.map((answer) => `- ${answer.key}: ${answer.value}`).join('\n') : '(none)',
    '',
    `ALLOWED evidence_refs: ${ctx.allowedRefs.join(', ') || '(none)'}`,
    `Write between ${LIMITS.minBrainCards} and ${LIMITS.maxBrainCards} cards.`,
    'Reply with one JSON object only.',
  ].join('\n')
}

/**
 * Generate the brain preview. Degrades to a minimal "needs input" card set
 * when the model is unavailable so the results page always has content.
 */
export async function runBrainPreview(ctx: BrainContext): Promise<{
  cards: BrainCard[]
  model: string
  costUsd: number
} | null> {
  let result: GenerateResult<BrainCardsParsed>
  try {
    result = await generate({
      tier: 'blueprint',
      system: BRAIN_SYSTEM_PROMPT,
      user: buildBrainPrompt(ctx),
      schema: BrainCardsSchema,
      runId: ctx.runId,
      label: 'brain-preview',
      temperature: 0.3,
      maxTokens: 2_500,
    })
  } catch (error) {
    // Log the failure reason server-side (never the prompt or the answer).
    console.error(
      '[org-audit] brain preview failed:',
      error instanceof Error ? `${error.name}:${(error as { code?: string }).code ?? ''} ${error.message}` : String(error),
    )
    return null
  }

  const allowed = new Set(ctx.allowedRefs)
  const evidenceById = new Map(ctx.findings.map((finding) => [finding.id, finding]))

  const cards: BrainCard[] = []
  for (const card of result.data.cards) {
    const refs = card.evidence_refs.filter((ref) => allowed.has(ref))
    const status: BrainCard['status'] =
      card.status === 'needs_input' || refs.length === 0 ? 'needs_input' : 'draft_from_public_info'

    if (status === 'needs_input') {
      cards.push({
        id: card.id,
        title: card.title,
        content: card.content.trim() || 'Not found. Needs input from the company.',
        status,
        evidenceRefs: [],
        sources: [],
        confidence: 'low',
      })
      continue
    }

    // Confidence is the weakest evidence behind the card.
    const confidences = refs.map((ref) => evidenceById.get(ref)?.evidence.confidence ?? 'low')
    const confidence: BrainCard['confidence'] = confidences.includes('high')
      ? confidences.includes('low')
        ? 'medium'
        : 'high'
      : confidences.includes('medium')
        ? 'medium'
        : 'low'

    cards.push({
      id: card.id,
      title: card.title,
      content: card.content,
      status,
      evidenceRefs: refs,
      sources: [...new Set(refs.map((ref) => evidenceById.get(ref)?.evidence.source_url).filter(Boolean))].map(
        (url) => ({
          url: url as string,
          label: refs
            .map((ref) => evidenceById.get(ref))
            .find((finding) => finding?.evidence.source_url === url)?.label,
        }),
      ),
      confidence,
    })
  }

  if (!cards.length) return null
  return { cards: cards.slice(0, LIMITS.maxBrainCards), model: result.model, costUsd: result.costUsd }
}

/** Fallback when generation fails: honest cards that admit nothing was found. */
export function fallbackBrainCards(domain: string): BrainCard[] {
  return [
    {
      id: 'company-overview',
      title: 'Company overview',
      content: 'Not found. Needs input from the company.',
      status: 'needs_input',
      evidenceRefs: [],
      sources: [],
      confidence: 'low',
    },
    {
      id: 'services',
      title: 'Services',
      content: `Not found. Needs input from the company. We could not read enough of ${domain} to draft this.`,
      status: 'needs_input',
      evidenceRefs: [],
      sources: [],
      confidence: 'low',
    },
    {
      id: 'gaps',
      title: 'Gaps and open questions',
      content: 'Research came back thin. Tell us about your services, audience and process and we will fill these cards in.',
      status: 'needs_input',
      evidenceRefs: [],
      sources: [],
      confidence: 'low',
    },
  ]
}
