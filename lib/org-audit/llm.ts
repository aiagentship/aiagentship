// Model access for the AI-Native Org Audit.
//
// Two OpenAI-compatible chat endpoints behind a `generate()` seam so a
// self-hosted model can be swapped in later without touching callers:
//   groq   — default (LLM_PROVIDER=groq, GROQ_API_KEY)
//   nvidia — selected with LLM_PROVIDER=nvidia (NVIDIA_API_KEY)
// Each tier can be overridden individually through its own env variable, a
// slug may name its provider explicitly (`groq/<model>`), and BLUEPRINT_MODEL
// can be pinned on its own.
//
// Every call returns strict JSON validated against a zod schema:
//   parse -> validate -> one repair retry -> fallback tier -> graceful partial.

import type { z } from 'zod'
import { LLM_PROVIDER, MODELS, type ModelTier } from './config.ts'
import { assertWithinCaps, CostCapExceededError, costOf, recordCost } from './cost.ts'
import { shapeBlock } from './schema-shape.ts'

const GROQ_CHAT = 'https://api.groq.com/openai/v1/chat/completions'
const NVIDIA_CHAT = 'https://integrate.api.nvidia.com/v1/chat/completions'

/** Which endpoint a model slug is served by. */
export type Provider = 'groq' | 'nvidia'

/**
 * Resolve a tier slug to a provider + model id.
 * The `groq/<model>` prefix names Groq; anything else is served by the
 * configured default provider. NVIDIA model ids already contain a `nvidia/`
 * segment, so that prefix is deliberately NOT a switch.
 */
export function resolveModel(slug: string): { provider: Provider; model: string } {
  if (slug.startsWith('groq/')) return { provider: 'groq', model: slug.slice('groq/'.length) }
  return { provider: LLM_PROVIDER === 'nvidia' ? 'nvidia' : 'groq', model: slug }
}

export type ChatMessage = { role: 'system' | 'user' | 'assistant'; content: string }

export type GenerateOptions<T> = {
  tier: ModelTier
  system: string
  user: string
  /** Parsed from the model's JSON; typed by the schema's OUTPUT (input may be looser). */
  schema: z.ZodType<T, z.ZodTypeDef, unknown>
  runId: string
  /** Extra context recorded in logs, never sent to the model. */
  label?: string
  temperature?: number
  maxTokens?: number
}

export type GenerateResult<T> = {
  data: T
  /** The model that actually served the call, as reported in the response. */
  model: string
  costUsd: number
  promptTokens: number
  completionTokens: number
  /** True when the first parse failed and a repair pass produced the result. */
  repaired: boolean
  /** True when the fallback tier produced the result. */
  usedFallback: boolean
}

export class GenerationError extends Error {
  readonly code: string
  constructor(message: string, code: string) {
    super(message)
    this.name = 'GenerationError'
    this.code = code
  }
}

/** Cumulative token spend per run, enforced before each call. */
const runTokens = new Map<string, number>()
export function runTokenSpend(runId: string): number {
  return runTokens.get(runId) ?? 0
}
export function resetRunBudget(runId: string): void {
  runTokens.delete(runId)
}

type ChatResponse = {
  model?: string
  choices?: { message?: { content?: string | null } }[]
  usage?: { prompt_tokens?: number; completion_tokens?: number; total_tokens?: number }
  error?: { message?: string }
}

async function callModel(
  slug: string,
  messages: ChatMessage[],
  options: { temperature?: number; maxTokens?: number },
): Promise<{
  content: string
  model: string
  provider: Provider
  promptTokens: number
  completionTokens: number
}> {
  const { provider, model } = resolveModel(slug)
  const key = provider === 'groq' ? process.env.GROQ_API_KEY : process.env.NVIDIA_API_KEY
  if (!key) throw new GenerationError('Model provider is not configured.', 'provider_missing')

  const endpoint = provider === 'groq' ? GROQ_CHAT : NVIDIA_CHAT
  // gpt-oss models only accept the default temperature.
  const sendTemperature = options.temperature !== undefined && !model.includes('gpt-oss')

  // Groq counts prompt + max_completion_tokens against its 8k-per-minute
  // window, so an oversized reservation is rejected before the model runs.
  // Clamp the reservation from an estimated prompt size, with headroom.
  let maxTokens = options.maxTokens
  if (provider === 'groq' && maxTokens) {
    const chars = messages.reduce((sum, message) => sum + message.content.length, 0)
    const estimatedPromptTokens = Math.ceil(chars / 4.0) + 16
    maxTokens = Math.max(512, Math.min(maxTokens, 7_700 - estimatedPromptTokens))
  }

  const payload: Record<string, unknown> = {
    model,
    messages,
    ...(sendTemperature ? { temperature: options.temperature } : {}),
    ...(maxTokens
      ? provider === 'groq'
        ? { max_completion_tokens: maxTokens }
        : { max_tokens: maxTokens }
      : {}),
  }

  // Up to two attempts: Groq occasionally returns an empty body under load,
  // and a single retry almost always succeeds.
  for (let attempt = 0; attempt < 2; attempt += 1) {
    if (attempt > 0) await new Promise((resolve) => setTimeout(resolve, 3_000))
    const response = await fetchWithRateLimitRetry(endpoint, key, payload)
    const body = (await response.json().catch(() => null)) as ChatResponse | null
    if (!response.ok || body?.error) {
      const message = body?.error?.message || `http_${response.status}`
      throw new GenerationError(`Model error: ${message}`, `http_${response.status}`)
    }
    const content = body?.choices?.[0]?.message?.content
    if (typeof content === 'string' && content.trim()) {
      return {
        content,
        model: body?.model || model,
        provider,
        promptTokens: body?.usage?.prompt_tokens ?? 0,
        completionTokens: body?.usage?.completion_tokens ?? 0,
      }
    }
  }
  throw new GenerationError('The model returned an empty answer.', 'empty_response')
}

/** Provider rate limits (429) and oversized requests (413) are worth waiting out. */
const RETRYABLE_STATUS = new Set([413, 429])
const RETRY_DELAYS_MS = [15_000, 45_000]

/** One fetch against the resolved provider, retrying rate limits twice. */
async function fetchWithRateLimitRetry(
  endpoint: string,
  key: string,
  payload: Record<string, unknown>,
): Promise<Response> {
  let lastStatus = 0
  for (let attempt = 0; attempt <= RETRY_DELAYS_MS.length; attempt += 1) {
    let response: Response
    try {
      response = await fetch(endpoint, {
        method: 'POST',
        headers: { Authorization: `Bearer ${key}`, 'Content-Type': 'application/json' },
        body: JSON.stringify(payload),
        signal: AbortSignal.timeout(90_000),
      })
    } catch (error) {
      const timedOut = error instanceof Error && error.name === 'TimeoutError'
      throw new GenerationError(
        timedOut ? 'The model took too long to answer.' : 'The model could not be reached.',
        timedOut ? 'timeout' : 'network_error',
      )
    }

    if (!RETRYABLE_STATUS.has(response.status) || attempt === RETRY_DELAYS_MS.length) {
      return response
    }
    lastStatus = response.status
    // Drain the body so the connection can be reused, then wait out the window.
    await response.text().catch(() => '')
    await new Promise((resolve) => setTimeout(resolve, RETRY_DELAYS_MS[attempt]))
  }
  /* c8 ignore next */
  return new Response(null, { status: lastStatus })
}

/**
 * Pull the first JSON object or array out of a model answer.
 * Tolerates markdown fences and prose around the payload.
 */
export function extractJson(text: string): unknown {
  const fenced = /```(?:json)?\s*([\s\S]*?)```/i.exec(text)
  const candidates = [fenced?.[1], text].filter(Boolean) as string[]
  for (const candidate of candidates) {
    const start = candidate.search(/[[{]/)
    if (start === -1) continue
    const opener = candidate[start]
    const closer = opener === '{' ? '}' : ']'
    let depth = 0
    let inString = false
    let escaped = false
    for (let i = start; i < candidate.length; i += 1) {
      const char = candidate[i]
      if (inString) {
        if (escaped) escaped = false
        else if (char === '\\') escaped = true
        else if (char === '"') inString = false
        continue
      }
      if (char === '"') inString = true
      else if (char === opener) depth += 1
      else if (char === closer) {
        depth -= 1
        if (depth === 0) {
          const slice = candidate.slice(start, i + 1)
          try {
            return JSON.parse(slice)
          } catch {
            break
          }
        }
      }
    }
  }
  throw new GenerationError('The answer was not valid JSON.', 'invalid_json')
}

async function trackAndCharge(
  runId: string,
  tier: string,
  model: string,
  provider: Provider,
  promptTokens: number,
  completionTokens: number,
): Promise<number> {
  const costUsd = await costOf(model, promptTokens, completionTokens, provider)
  await recordCost({ runId, tier, model, promptTokens, completionTokens, costUsd })
  // Actual spend counts against the run cap immediately.
  await assertWithinCaps(runId, 0)
  return costUsd
}

/**
 * Generate a schema-validated object.
 * Degradation path: primary tier -> repair retry -> fallback tier -> throws.
 */
export async function generate<T>(options: GenerateOptions<T>): Promise<GenerateResult<T>> {
  const { tier, system, user, schema, runId } = options
  // The exact field names travel with every call; prompts alone leave the
  // model free to invent a structure that fails validation.
  const systemWithShape = `${system}${shapeBlock(schema)}`
  const primary = MODELS[tier]
  const fallback = MODELS.fallback

  const alreadySpent = runTokenSpend(runId)
  if (alreadySpent > 0) {
    // Checked before spending so a capped run stops with a partial result.
    await assertWithinCaps(runId, 0)
  }

  const attempts: { model: string; messages: ChatMessage[]; repaired: boolean; tier: string }[] = [
    {
      model: primary,
      messages: [
        { role: 'system', content: systemWithShape },
        { role: 'user', content: user },
      ],
      repaired: false,
      tier,
    },
  ]

  let lastError: GenerationError | null = null

  for (let index = 0; index < attempts.length; index += 1) {
    const attempt = attempts[index]
    try {
      const result = await callModel(attempt.model, attempt.messages, {
        temperature: options.temperature ?? 0.2,
        maxTokens: options.maxTokens,
      })
      runTokens.set(runId, runTokenSpend(runId) + result.promptTokens + result.completionTokens)

      const parsed = parseAndValidate(result.content, schema)
      if (parsed.ok) {
        const costUsd = await trackAndCharge(
          runId,
          attempt.tier,
          result.model,
          result.provider,
          result.promptTokens,
          result.completionTokens,
        )
        return {
          data: parsed.data,
          model: result.model,
          costUsd,
          promptTokens: result.promptTokens,
          completionTokens: result.completionTokens,
          repaired: attempt.repaired,
          usedFallback: false,
        }
      }

      lastError = new GenerationError(parsed.error, 'schema_mismatch')
      // One repair retry against the same model, quoting the validation error.
      if (!attempt.repaired) {
        attempts.push({
          model: attempt.model,
          messages: [
            { role: 'system', content: systemWithShape },
            { role: 'user', content: user },
            { role: 'assistant', content: result.content },
            {
              role: 'user',
              content:
                `Your previous answer did not match the required JSON schema.\n` +
                `Problem: ${parsed.error}\n` +
                `Reply with corrected JSON only. No prose, no markdown fences.`,
            },
          ],
          repaired: true,
          tier: attempt.tier,
        })
        continue
      }

      // Repair failed — move to the fallback tier once.
      if (attempt.model !== fallback && index === attempts.length - 1) {
        attempts.push({
          model: fallback,
          messages: [
            { role: 'system', content: systemWithShape },
            { role: 'user', content: user },
          ],
          repaired: false,
          tier: 'fallback',
        })
      }
    } catch (error) {
      if (error instanceof CostCapExceededError) throw error
      lastError =
        error instanceof GenerationError
          ? error
          : new GenerationError('The model could not be reached.', 'unknown')

      // Transport failures also escalate to the fallback tier once.
      if (attempt.model !== fallback && index === attempts.length - 1) {
        attempts.push({
          model: fallback,
          messages: [
            { role: 'system', content: systemWithShape },
            { role: 'user', content: user },
          ],
          repaired: false,
          tier: 'fallback',
        })
      }
    }
  }

  throw lastError ?? new GenerationError('Generation failed.', 'unknown')
}

function parseAndValidate<T>(
  content: string,
  schema: z.ZodType<T, z.ZodTypeDef, unknown>,
): { ok: true; data: T } | { ok: false; error: string } {
  let raw: unknown
  try {
    raw = extractJson(content)
  } catch (error) {
    return { ok: false, error: error instanceof Error ? error.message : 'invalid_json' }
  }
  const result = schema.safeParse(raw)
  if (!result.success) {
    const issue = result.error.issues[0]
    const where = issue?.path.join('.') || '(root)'
    return { ok: false, error: `${where}: ${issue?.message ?? 'does not match the schema'}` }
  }
  return { ok: true, data: result.data }
}

/** Convenience: run a prompt and return only the validated data. */
export async function generateData<T>(options: GenerateOptions<T>): Promise<T> {
  const result = await generate(options)
  return result.data
}

export { CostCapExceededError }
