// Model access for the AI-Native Org Audit.
//
// Three OpenAI-compatible chat endpoints behind a `generate()` seam so a
// provider can be swapped without touching callers:
//   groq   — default (LLM_PROVIDER=groq, GROQ_API_KEY)
//   nvidia — selected with LLM_PROVIDER=nvidia (NVIDIA_API_KEY)
//   ollama — Ollama cloud (LLM_PROVIDER=ollama, OLLAMA_API_KEY), or any tier
//            with an `ollama/<model>` slug, e.g. ollama/glm-5.3-flash
// Each tier can be overridden individually through its own env variable, a
// slug may name its provider explicitly (`groq/<model>`, `ollama/<model>`),
// and BLUEPRINT_MODEL can be pinned on its own.
//
// Every call returns strict JSON validated against a zod schema:
//   parse -> validate -> one repair retry -> fallback tier -> graceful partial.

import type { z } from 'zod'
import { LLM_PROVIDER, MODELS, MODEL_CHAIN, type ModelTier } from './config.ts'
import { assertWithinCaps, CostCapExceededError, costOf, recordCost } from './cost.ts'
import { shapeBlock } from './schema-shape.ts'

const GROQ_CHAT = 'https://api.groq.com/openai/v1/chat/completions'
const NVIDIA_CHAT = 'https://integrate.api.nvidia.com/v1/chat/completions'
// Ollama cloud, OpenAI-compatible surface (docs.ollama.com: base https://ollama.com/v1),
// authenticated with OLLAMA_API_KEY as a Bearer token. Server-side only.
const OLLAMA_CHAT = 'https://ollama.com/v1/chat/completions'

/** Which endpoint a model slug is served by. */
export type Provider = 'groq' | 'nvidia' | 'ollama'

/**
 * Resolve a tier slug to a provider + model id.
 * The `groq/<model>` and `ollama/<model>` prefixes name their provider;
 * anything else is served by the configured default provider. NVIDIA model
 * ids already contain a `nvidia/` segment, so that prefix is deliberately
 * NOT a switch.
 */
export function resolveModel(slug: string, providerOverride?: Provider): { provider: Provider; model: string } {
  if (providerOverride) {
    return { provider: providerOverride, model: slug }
  }
  if (slug.startsWith('groq/')) return { provider: 'groq', model: slug.slice('groq/'.length) }
  if (slug.startsWith('ollama/')) return { provider: 'ollama', model: slug.slice('ollama/'.length) }
  const provider: Provider =
    LLM_PROVIDER === 'nvidia' ? 'nvidia' : LLM_PROVIDER === 'ollama' ? 'ollama' : 'groq'
  return { provider, model: slug }
}

export type ChatMessage = { role: 'system' | 'user' | 'assistant'; content: string }

export type GenerateOptions<T> = {
  tier: ModelTier
  /** Override the tier's default model slug (e.g. to pin a specific model). */
  model?: string
  system: string
  user: string
  /** Parsed from the model's JSON; typed by the schema's OUTPUT (input may be looser). */
  schema: z.ZodType<T, z.ZodTypeDef, unknown>
  runId: string
  /** Extra context recorded in logs, never sent to the model. */
  label?: string
  temperature?: number
  maxTokens?: number
  /** Groq gpt-oss only: low/medium/high. Low keeps reasoning from eating the completion budget. */
  reasoningEffort?: 'low' | 'medium' | 'high'
  /** Force a specific provider for the primary model (e.g. 'nvidia'), overriding the global LLM_PROVIDER. */
  provider?: Provider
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

// header doc update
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
  choices?: { message?: { content?: string | null }; finish_reason?: string | null }[]
  usage?: { prompt_tokens?: number; completion_tokens?: number; total_tokens?: number }
  error?: { message?: string }
}

/**
 * Load balancing across Groq accounts.
 *
 * Groq bills each API key (account) its own daily token pool (TPD) and its own
 * per-minute (TPM) window, so spreading calls across accounts both delays
 * exhaustion and reduces the burst pressure that trips 429s. The balancer:
 *   - round-robins the starting account for every call (module-level pointer),
 *   - skips accounts that are in a cooldown after a daily-pool exhaustion,
 *   - rotates to the next account immediately on a daily-limit 429 (instead of
 *     waiting out a window that will not refill during the run),
 *   - falls back to retrying the cooled accounts if every account is cooling.
 * Account keys live in env only (GROQ_API_KEY, GROQ_API_KEY_2, ...) and are
 * never logged — only account *indices* appear in logs.
 */
let groqRrIndex = 0
const groqCooldown = new Map<number, number>()
const GROQ_COOLDOWN_DEFAULT_MS = 5 * 60_000
const GROQ_COOLDOWN_MAX_MS = 24 * 60 * 60_000

function cooldownFromMessage(message: string): number {
  const match = /try again in (?:(\d+)m)?(?:(\d+(?:\.\d+)?)s)?/i.exec(message)
  if (!match || (!match[1] && !match[2])) return GROQ_COOLDOWN_DEFAULT_MS
  const minutes = match[1] ? Number(match[1]) : 0
  const seconds = match[2] ? Number(match[2]) : 0
  const ms = minutes * 60_000 + seconds * 1_000
  if (!Number.isFinite(ms) || ms <= 0) return GROQ_COOLDOWN_DEFAULT_MS
  return Math.min(GROQ_COOLDOWN_MAX_MS, Math.max(60_000, ms))
}

export function __resetGroqBalancerForTests(): void {
  groqRrIndex = 0
  groqCooldown.clear()
}

async function callModel(
  slug: string,
  messages: ChatMessage[],
  options: { temperature?: number; maxTokens?: number; reasoningEffort?: 'low' | 'medium' | 'high' },
  providerOverride?: Provider,
): Promise<{
  content: string
  model: string
  provider: Provider
  promptTokens: number
  completionTokens: number
}> {
  const { provider, model } = resolveModel(slug, providerOverride)
  // Groq accounts are pooled: spreading calls across them balances load so no
  // single account exhausts first. Keys live in env only (GROQ_API_KEY,
  // GROQ_API_KEY_2, ...) and are never logged — only their indices appear.
  const keys: string[] =
    provider === 'groq'
      ? [process.env.GROQ_API_KEY, process.env.GROQ_API_KEY_2, process.env.GROQ_API_KEY_3].filter(
          (value): value is string => Boolean(value),
        )
      : [provider === 'ollama' ? process.env.OLLAMA_API_KEY : process.env.NVIDIA_API_KEY].filter(
          (value): value is string => Boolean(value),
        )
  if (!keys.length) throw new GenerationError('Model provider is not configured.', 'provider_missing')

  const endpoint = provider === 'groq' ? GROQ_CHAT : provider === 'ollama' ? OLLAMA_CHAT : NVIDIA_CHAT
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
    // gpt-oss reasoning tokens count against max_completion_tokens; lowering
    // the effort keeps them from eating the whole completion budget. Only
    // sent where the provider/model accepts it (verified against Groq).
    ...(options.reasoningEffort && provider === 'groq' && model.includes('gpt-oss')
      ? { reasoning_effort: options.reasoningEffort }
      : {}),
    // NVIDIA NIM Nemotron thinking models spend their whole token budget on
    // reasoning unless disabled via the chat template. Disable it for JSON
    // generation so the content budget is actually available.
    ...(provider === 'nvidia' && model.toLowerCase().includes('nemotron')
      ? { chat_template_kwargs: { enable_thinking: false } }
      : {}),
  }

  // Up to three attempts per account. Two known empty-body modes: Groq
  // occasionally returns an empty body under load (a retry usually fixes
  // that), and a reasoning model can burn its whole token reservation before
  // writing any content (finish_reason: length) — that case gets one retry
  // with the rest of the 8k/min window instead of the same doomed payload.
  let lastFinish: string | null = null
  let lastCompletion = 0

  const runAttempts = async (key: string): Promise<{
    content: string
    model: string
    provider: Provider
    promptTokens: number
    completionTokens: number
  }> => {
    for (let attempt = 0; attempt < 3; attempt += 1) {
      if (attempt > 0) await new Promise((resolve) => setTimeout(resolve, 3_000))
      const response = await fetchWithRateLimitRetry(endpoint, key, payload)
      const body = (await response.json().catch(() => null)) as ChatResponse | null
      if (!response.ok || body?.error) {
        const message = body?.error?.message || `http_${response.status}`
        throw new GenerationError(`Model error: ${message}`, `http_${response.status}`)
      }
      const choice = body?.choices?.[0]
      const content = choice?.message?.content
      if (choice?.finish_reason) lastFinish = choice.finish_reason
      if (body?.usage?.completion_tokens) lastCompletion = body.usage.completion_tokens
      if (typeof content === 'string' && content.trim()) {
        return {
          content,
          model: body?.model || model,
          provider,
          promptTokens: body?.usage?.prompt_tokens ?? 0,
          completionTokens: body?.usage?.completion_tokens ?? 0,
        }
      }
      // Empty because the reservation ran out: reasoning tokens count against
      // max_completion_tokens. Ask for the rest of the window once.
      if (lastFinish === 'length' && provider === 'groq' && options.maxTokens) {
        const chars = messages.reduce((sum, message) => sum + message.content.length, 0)
        const estimatedPromptTokens = Math.ceil(chars / 4.0) + 16
        const ceiling = Math.max(512, 7_700 - estimatedPromptTokens - 64)
        if (maxTokens !== undefined && ceiling > maxTokens) {
          maxTokens = ceiling
          payload.max_completion_tokens = ceiling
          console.error(
            `[org-audit] ${provider}/${model} ran out of token budget (finish_reason: length, `
            + `${lastCompletion} completion tokens); retrying with max_completion_tokens=${ceiling}`,
          )
          continue
        }
      }
    }
    throw new GenerationError(
      `The model returned an empty answer${lastFinish ? ` (finish_reason: ${lastFinish}, ${lastCompletion} completion tokens)` : ''}.`,
      'empty_response',
    )
  }

  // Load-balanced account order: round-robin the starting account so demand
  // spreads evenly, skip accounts still in a daily-pool cooldown, and fall
  // back to retrying cooled accounts if every one of them is cooling.
  const now = Date.now()
  const baseOrder = Array.from({ length: keys.length }, (_, i) => (groqRrIndex + i) % keys.length)
  const freshOrder = baseOrder.filter((index) => (groqCooldown.get(index) ?? 0) <= now)
  const tryOrder = freshOrder.length ? freshOrder : baseOrder

  for (const keyIndex of tryOrder) {
    try {
      const result = await runAttempts(keys[keyIndex])
      // Advance the round-robin pointer on success so the next call starts
      // on the following account. (On failure we leave it untouched so the
      // cooled account is retried later, not abandoned forever.)
      if (provider === 'groq') groqRrIndex = (keyIndex + 1) % keys.length
      return result
    } catch (error) {
      // A daily pool belongs to the account, not the model: cool that
      // account down and try the next one instead of escalating models.
      if (
        error instanceof GenerationError
        && error.code === 'daily_limit'
      ) {
        groqCooldown.set(keyIndex, now + cooldownFromMessage(error.message))
        console.error(
          `[org-audit] Groq account #${keyIndex + 1} daily pool exhausted; `
            + `cooling down and load-balancing to the next account`,
        )
        continue
      }
      throw error
    }
  }
  /* c8 ignore next */
  throw new GenerationError('The model could not be reached.', 'unknown')
}

/** Provider rate limits (429) and oversized requests (413) are worth waiting out. */
const RETRYABLE_STATUS = new Set([413, 429])
const RETRY_DELAYS_MS = [10_000, 25_000]
/** A Groq daily token pool (TPD) never refills during a run: do not wait it out. */
const DAILY_LIMIT_PATTERN = /tokens per day|\(TPD\)/i

/** Pull a readable message out of an error body, never printing credentials. */
function errorBodyMessage(text: string): string {
  try {
    const parsed = JSON.parse(text) as { error?: { message?: string } }
    if (parsed.error?.message) return parsed.error.message
  } catch {
    // Fall through to the raw body.
  }
  return text.slice(0, 200)
}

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
        signal: AbortSignal.timeout(60_000),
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
    // Drain the body so the connection can be reused, then decide: wait out
    // the window (a per-minute limit refills in seconds) or fail fast so the
    // caller can escalate to another model (a daily pool does not refill
    // during a run, and waiting only burns the visitor's time).
    const bodyText = await response.text().catch(() => '')
    if (response.status === 429 && DAILY_LIMIT_PATTERN.test(bodyText)) {
      console.error(`[org-audit] model daily token pool exhausted; escalating without waiting`)
      throw new GenerationError(
        `Model daily token pool exhausted: ${errorBodyMessage(bodyText)}`,
        'daily_limit',
      )
    }
    // An output-tokens-per-minute limit that the request can never fit (its
    // reservation alone exceeds the cap) is fixed by shrinking the
    // reservation, not by waiting: retry immediately with the smaller cap.
    if (response.status === 429) {
      const otpm = /output tokens per minute \(OTPM\): Limit (\d+)/i.exec(bodyText)
      const requested = Number(payload.max_completion_tokens ?? payload.max_tokens ?? 0)
      if (otpm && requested > Number(otpm[1])) {
        const cap = Math.max(256, Number(otpm[1]) - 64)
        if (payload.max_completion_tokens !== undefined) payload.max_completion_tokens = cap
        else if (payload.max_tokens !== undefined) payload.max_tokens = cap
        console.error(
          `[org-audit] output reservation ${requested} exceeds the model's OTPM limit `
            + `${otpm[1]}; retrying with ${cap}`,
        )
        continue
      }
    }
    lastStatus = response.status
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
  const primary = options.model ?? MODELS[tier]
  const fallback = MODELS.fallback
  // Failover order: the tier's primary model first, then every chain model
  // (each Groq model has its own daily token pool), then the fallback tier.
  // A model that has already been tried is never retried on escalation.
  const chain = [primary, ...MODEL_CHAIN, fallback].filter(
    (model, index, all) => model && all.indexOf(model) === index,
  )
  const tried = new Set<string>()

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
    tried.add(attempt.model)
    try {
      const result = await callModel(attempt.model, attempt.messages, {
        temperature: options.temperature ?? 0.2,
        maxTokens: options.maxTokens,
        reasoningEffort: options.reasoningEffort,
      }, attempt.model === primary ? options.provider : undefined)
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
          // The fallback attempt runs through this same branch; its tier is
          // tagged 'fallback' when it was pushed (repair keeps the original).
          usedFallback: attempt.tier === 'fallback',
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

      // Repair failed — escalate to the next untried model in the chain.
      escalate(attempt)
    } catch (error) {
      if (error instanceof CostCapExceededError) throw error
      lastError =
        error instanceof GenerationError
          ? error
          : new GenerationError('The model could not be reached.', 'unknown')

      // Transport failures also escalate to the next untried chain model.
      escalate(attempt)
    }
  }

  throw lastError ?? new GenerationError('Generation failed.', 'unknown')

  /** Queue the next untried model from the chain, if any is left. */
  function escalate(failed: (typeof attempts)[number]): void {
    const nextModel = chain.find((model) => !tried.has(model))
    if (!nextModel) return
    attempts.push({
      model: nextModel,
      messages: [
        { role: 'system', content: systemWithShape },
        { role: 'user', content: user },
      ],
      repaired: false,
      tier: nextModel === fallback ? 'fallback' : failed.tier,
    })
  }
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
