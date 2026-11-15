// Runtime configuration for the AI-Native Org Audit.
// Every value is overridable through environment variables; nothing here is a secret.
// The `with { type: 'json' }` attribute lets the same import work under Next's
// bundler and under `node --test` (which strips types but needs explicit attributes).
import scoringConfig from './scoring-config.json' with { type: 'json' }

type EnvNum = { raw: string | undefined; fallback: number; min: number; max: number }

function num({ raw, fallback, min, max }: EnvNum): number {
  const parsed = Number.parseFloat(String(raw ?? ''))
  if (!Number.isFinite(parsed)) return fallback
  return Math.min(max, Math.max(min, parsed))
}

const env = process.env

/**
 * Which model provider serves the tiers. Three providers are wired:
 *   groq        — the OpenAI-compatible Groq endpoint (GROQ_API_KEY); the default
 *   nvidia      — the OpenAI-compatible NVIDIA Build endpoint (NVIDIA_API_KEY)
 *   ollama      — Ollama cloud (OLLAMA_API_KEY), OpenAI-compatible at ollama.com/v1
 * The default comes from LLM_PROVIDER. A tier slug may also name its own
 * provider explicitly with a `groq/` or `ollama/` prefix, which wins over the
 * default.
 */
export const LLM_PROVIDER = (env.LLM_PROVIDER?.trim() || 'groq').toLowerCase()

/** The default model when the chosen provider has no per-tier override. */
const DEFAULT_MODEL =
  LLM_PROVIDER === 'nvidia'
    ? env.NVIDIA_DEFAULT_MODEL?.trim() || 'nvidia/nemotron-3.5-super-vl-120b-a12b'
    : LLM_PROVIDER === 'ollama'
      ? env.OLLAMA_DEFAULT_MODEL?.trim() || 'glm-5.3-flash'
      : env.GROQ_DEFAULT_MODEL?.trim() || 'openai/gpt-oss-120b'

/** Model tier slugs. Every tier defaults to the provider's default model. */
export const MODELS = {
  extract: env.EXTRACT_MODEL?.trim() || DEFAULT_MODEL,
  question: env.QUESTION_MODEL?.trim() || DEFAULT_MODEL,
  blueprint: env.BLUEPRINT_MODEL?.trim() || DEFAULT_MODEL,
  fallback: env.FALLBACK_MODEL?.trim() || DEFAULT_MODEL,
} as const

export type ModelTier = keyof typeof MODELS

/**
 * Failover chain for the audit's model calls, in try order. Groq gives each
 * model its own daily token pool (TPD), so when one pool runs dry mid-run the
 * call escalates to the next model instead of waiting out a window that will
 * not refill during the run. Override with LLM_MODEL_CHAIN (comma-separated
 * slugs). Other providers keep a single default, so no chain there.
 */
const MODEL_CHAIN_RAW = env.LLM_MODEL_CHAIN?.trim()
export const MODEL_CHAIN: string[] =
  MODEL_CHAIN_RAW !== undefined && MODEL_CHAIN_RAW !== ''
    ? MODEL_CHAIN_RAW.split(',').map((slug) => slug.trim()).filter(Boolean)
    : LLM_PROVIDER === 'groq'
      ? ['openai/gpt-oss-120b', 'openai/gpt-oss-20b', 'qwen/qwen3.8-27b', 'openai/gpt-oss-safeguard-20b']
      : []

/** Cost ceilings. Enforced from the usage + model reported in each response. */
export const COST = {
  runCapUsd: num({ raw: env.ORG_AUDIT_RUN_COST_CAP_USD, fallback: 0.75, min: 0.01, max: 50 }),
  dailyCapUsd: num({ raw: env.ORG_AUDIT_DAILY_COST_CAP_USD, fallback: 15, min: 0.1, max: 500 }),
} as const

/** Research cache lifetime per domain. */
export const CACHE_TTL_HOURS = num({
  raw: env.ORG_AUDIT_CACHE_TTL_HOURS,
  fallback: 24,
  min: 0,
  max: 24 * 30,
})

/** Hard research caps chosen by the agent, bounded here. */
export const LIMITS = {
  maxPages: num({ raw: env.ORG_AUDIT_MAX_PAGES, fallback: scoringConfig.limits.maxPages, min: 1, max: 30 }),
  maxSearches: num({
    raw: env.ORG_AUDIT_MAX_SEARCHES,
    fallback: scoringConfig.limits.maxSearches,
    min: 0,
    max: 12,
  }),
  maxToolCalls: num({
    raw: env.ORG_AUDIT_MAX_TOOL_CALLS,
    fallback: scoringConfig.limits.maxToolCalls,
    min: 1,
    max: 30,
  }),
  maxQuestions: num({
    raw: env.ORG_AUDIT_MAX_QUESTIONS,
    fallback: scoringConfig.limits.maxQuestions,
    min: 1,
    max: 12,
  }),
  maxFindings: scoringConfig.limits.maxFindings,
  maxBrainCards: scoringConfig.limits.maxBrainCards,
  minBrainCards: scoringConfig.limits.minBrainCards,
  maxAgents: scoringConfig.limits.maxAgents,
  minAgents: scoringConfig.limits.minAgents,
  pageCharBudget: scoringConfig.limits.pageCharBudget,
  runTokenBudget: num({
    raw: env.ORG_AUDIT_RUN_TOKEN_BUDGET,
    fallback: scoringConfig.limits.runTokenBudget,
    min: 10_000,
    max: 400_000,
  }),
} as const

/** Research behaviour. */
export const RESEARCH = {
  timeoutMs: num({ raw: env.ORG_AUDIT_FETCH_TIMEOUT_MS, fallback: 20_000, min: 3_000, max: 60_000 }),
  maxRedirects: 5,
  /** Concurrency for page fetches. */
  concurrency: 3,
  /** Hard ceiling on provider spend for a single run's research, in USD. */
  researchCostCapUsd: num({ raw: env.ORG_AUDIT_RESEARCH_CAP_USD, fallback: 0.2, min: 0.01, max: 5 }),
} as const

/** Booking and kit links used in the blueprint and results page. */
export const LINKS = {
  bookingUrl: env.BOOKING_URL?.trim() || 'https://calendly.com/chat-aiagentship/30min',
  whopUrl: env.WHOP_URL?.trim() || 'https://whop.com/ai-agentship-com/agent-workforce-kit/',
} as const

/** Plunk sender, shared with the rest of the site but used only by this module's templates. */
export const EMAIL = {
  fromEmail: env.PLUNK_FROM_EMAIL?.trim() || undefined,
  fromName: env.PLUNK_FROM_NAME?.trim() || undefined,
  /** Operator notification address. Falls back to the sender address. */
  notifyTo: env.ORG_AUDIT_NOTIFY_EMAIL?.trim() || env.PLUNK_FROM_EMAIL?.trim() || undefined,
} as const

export const SCORING = scoringConfig

export { scoringConfig }
