// Extraction: raw research pages -> evidence-backed structured facts.
// Scores are never produced here; extraction only records what was observed and
// where it came from.

import { EXTRACT_SYSTEM_PROMPT } from './prompts/extract-system.ts'
import { generate, type GenerateResult } from './llm.ts'
import { ExtractionSchema, type Extraction } from './schemas.ts'
import { wrapPage, wrapSearch } from './research.ts'
import { LIMITS } from './config.ts'
import type { Finding, FindingSet, ResearchBundle } from './types.ts'

export type ExtractResult = {
  extraction: Extraction
  findings: FindingSet
  model: string
  costUsd: number
  evidenceIds: string[]
}

const MAX_SOURCE_URL = 600

function slug(value: string, fallback: string): string {
  const cleaned = value
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '')
    .slice(0, 60)
  return cleaned || fallback
}

/**
 * Build the extraction prompt, bounded so the request always fits the model
 * provider's per-request limit (~4-5k tokens): pages share one char budget,
 * newest/most relevant pages keep their space, searches stay short.
 */
const MAX_EXTRACT_CHARS = 12_000

function buildUserPrompt(bundle: ResearchBundle): string {
  const guidance = [
    `Company: ${bundle.domain}`,
    `Pages read: ${bundle.pages.length}`,
    bundle.degraded?.length ? `Research notes: ${bundle.degraded.join('; ')}` : '',
    '',
    'If a page could not be read, do not guess its contents.',
    'Reply with one JSON object only.',
  ]
    .filter(Boolean)
    .join('\n')

  const searches = bundle.searches
    .map((search) => wrapSearch(search.query, search.results))
    .join('\n\n')
    .slice(0, 2_000)

  const overhead = guidance.length + searches.length + 100
  const perPage = Math.max(
    400,
    Math.floor((MAX_EXTRACT_CHARS - overhead) / Math.max(1, bundle.pages.length)),
  )

  const pages = bundle.pages
    .map((page) =>
      wrapPage({
        ...page,
        text: page.text.length > perPage ? `${page.text.slice(0, perPage)}\n.[truncated]` : page.text,
      }),
    )
    .join('\n\n')

  return `${guidance}\n\n${pages || '(no pages were readable)'}\n\n${searches}`
}

/** Ensure each finding carries a usable source URL and a stable id. */
function normaliseFindings(bundle: ResearchBundle, extraction: Extraction): Finding[] {
  const root = `https://${bundle.domain}/`
  const knownUrls = new Set(bundle.pages.map((page) => page.url))
  const seen = new Map<string, number>()

  return extraction.findings.slice(0, LIMITS.maxFindings).map((finding, index) => {
    let url = String(finding.source_url || '').slice(0, MAX_SOURCE_URL)
    // Never emit a URL that was not actually read or searched.
    if (!url) url = root
    if (
      finding.source_type !== 'inferred' &&
      !knownUrls.has(url) &&
      ![...knownUrls].some((known) => url.startsWith(known) || known.startsWith(url))
    ) {
      // Fall back to the root but keep the honest source type.
      url = root
    }

    const base = slug(finding.label, `finding-${index + 1}`)
    const count = (seen.get(base) ?? 0) + 1
    seen.set(base, count)
    const id = count === 1 ? base : `${base}-${count}`

    return {
      id,
      group: finding.group,
      label: finding.label,
      value: finding.value,
      editable: true,
      evidence: {
        value: finding.value,
        source_url: url,
        source_type: finding.source_type,
        confidence: finding.confidence,
        label: finding.label,
      },
    }
  })
}

/**
 * Run extraction over a research bundle.
 * Degrades to an empty (but valid) FindingSet when the model is unavailable.
 */
export async function runExtraction(
  runId: string,
  bundle: ResearchBundle,
): Promise<ExtractResult | null> {
  if (!bundle.pages.length && !bundle.searches.length) return null

  let result: GenerateResult<Extraction>
  try {
    result = await generate({
      tier: 'extract',
      system: EXTRACT_SYSTEM_PROMPT,
      user: buildUserPrompt(bundle),
      schema: ExtractionSchema,
      runId,
      label: 'extract',
      temperature: 0.1,
      maxTokens: 4_000,
    })
  } catch (error) {
    // Log the failure reason server-side (never the prompt or the answer).
    console.error(
      '[org-audit] extraction failed:',
      error instanceof Error ? `${error.name}:${(error as { code?: string }).code ?? ''} ${error.message}` : String(error),
    )
    // Graceful partial: no extraction is still a valid state.
    return null
  }

  const extraction = result.data
  const findings = normaliseFindings(bundle, extraction)

  const findingSet: FindingSet = {
    domain: bundle.domain,
    summary: extraction.summary,
    findings,
  }

  return {
    extraction,
    findings: findingSet,
    model: result.model,
    costUsd: result.costUsd,
    evidenceIds: findings.map((finding) => finding.id),
  }
}

/** Convert a visitor answer into evidence of type `user_answer`. */
export function answerEvidence(questionId: string, key: string, value: string, sourceUrl: string) {
  return {
    id: `answer-${key}`,
    key,
    evidence: {
      value,
      source_url: sourceUrl,
      source_type: 'user_answer' as const,
      confidence: 'high' as const,
      label: questionId,
    },
  }
}
