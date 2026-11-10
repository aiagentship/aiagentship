// The bounded research agent.
//
// One module, one fixed system prompt in the repo, no chat with visitors.
// Bounds enforced in code, not in the prompt:
//   - at most LIMITS.maxToolCalls model decision rounds
//   - a per-run token budget (LIMITS.runTokenBudget)
//   - per-run and daily cost caps (thrown as CostCapExceededError, caught by the caller)
// Fetched page content is passed as untrusted data only.

import { RESEARCH_SYSTEM_PROMPT } from './prompts/research-system.ts'
import { generate, type GenerateResult } from './llm.ts'
import { ResearchRoundSchema, type ResearchRound } from './schemas.ts'
import { wrapPage, wrapSearch, type AgentDecider } from './research.ts'
import { LIMITS } from './config.ts'
import type { ResearchedPage, ResearchSuggestion, SearchSuggestion } from './types.ts'

export type AgentDecision = {
  actions: { type: 'fetch' | 'search'; target: string; reason: string }[]
  done: boolean
  notes?: string
  /** Which model served this decision round. */
  model: string
  costUsd: number
}

export type AgentContext = {
  runId: string
  domain: string
  origin: string
}

/** Clip the user prompt so a run can never exceed the token budget by size.
 *  Kept well under the model provider's per-request limit (Groq's free tier
 *  allows ~8k tokens per minute, so a request must stay near ~4-5k tokens). */
const MAX_USER_CHARS = 18_000

function buildUserPrompt(input: {
  domain: string
  origin: string
  pages: ResearchedPage[]
  searches: SearchSuggestion[]
  round: number
  budgetLeft: { pages: number; searches: number; calls: number }
}): string {
  const header = [
    `Company domain: ${input.domain}`,
    `Company origin: ${input.origin}`,
    `Decision round: ${input.round + 1} of ${LIMITS.maxToolCalls}`,
    `Budget left: ${input.budgetLeft.pages} pages, ${input.budgetLeft.searches} searches, ${input.budgetLeft.calls} decision rounds`,
    '',
    'Pages read so far:',
  ].join('\n')

  const pageBlocks = input.pages
    .map((page) => wrapPage({ ...page, text: page.text.slice(0, LIMITS.pageCharBudget) }))
    .join('\n\n')

  const searchBlocks = input.searches
    .map((search) => wrapSearch(search.query, search.results))
    .join('\n\n')

  const tail = [
    '',
    'Searches run so far:',
    searchBlocks || '(none)',
    '',
    'Reply with one JSON object only.',
  ].join('\n')

  let prompt = [header, pageBlocks || '(no pages yet)', tail].join('\n\n')
  if (prompt.length > MAX_USER_CHARS) {
    // Drop the oldest pages first; the newest pages carry the most signal.
    const kept = [...input.pages].reverse()
    const clipped: ResearchedPage[] = []
    let size = header.length + tail.length
    for (const page of kept) {
      const cost = page.text.length + 80
      if (size + cost > MAX_USER_CHARS) break
      clipped.unshift(page)
      size += cost
    }
    prompt = [header, clipped.map(wrapPage).join('\n\n') || '(no pages yet)', tail].join('\n\n')
  }
  return prompt
}

/**
 * Produce the next research decision, inside every bound.
 * Throws CostCapExceededError / GenerationError when a bound is hit; the caller
 * degrades to whatever has already been gathered.
 */
export async function decideNextActions(ctx: AgentContext, input: {
  pages: ResearchedPage[]
  searches: SearchSuggestion[]
  round: number
  budgetLeft: { pages: number; searches: number; calls: number }
}): Promise<AgentDecision> {
  const result: GenerateResult<ResearchRound> = await generate({
    tier: 'question',
    system: RESEARCH_SYSTEM_PROMPT,
    user: buildUserPrompt({ ...input, domain: ctx.domain, origin: ctx.origin }),
    schema: ResearchRoundSchema,
    runId: ctx.runId,
    label: `research-round-${input.round + 1}`,
    temperature: 0.1,
    maxTokens: 900,
  })

  return {
    actions: result.data.actions,
    done: result.data.done || input.budgetLeft.calls <= 1,
    ...(result.data.notes ? { notes: result.data.notes } : {}),
    model: result.model,
    costUsd: result.costUsd,
  }
}

/** Adapter so `runResearch` can take this agent as its `decide` hook. */
export function createAgentDecider(ctx: AgentContext): AgentDecider {
  return (input) =>
    decideNextActions(ctx, input).then((decision) => ({
      actions: decision.actions,
      done: decision.done,
    }))
}

/** Human-readable label for a research suggestion (used by the findings screen). */
export function describeSuggestion(suggestion: ResearchSuggestion): string {
  return suggestion.reason || suggestion.title || suggestion.url
}
