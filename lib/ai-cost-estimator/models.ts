// Pricing + capability reference for the AI Cost Estimator / Model Recommender.
//
// Prices are public list prices (USD per 1M tokens) as of November 2026. IQ is
// a 0-100 capability index anchored to the Artificial Analysis Intelligence
// Index v5 (best model near 95), so the newest frontier models rank above
// their predecessors. Speed is output tokens/sec at the provider endpoint.
// `estimated: true` marks prices that are indicative rather than confirmed.

export type LlmModel = {
  id: string
  name: string
  provider: string
  inputPer1M: number
  outputPer1M: number
  contextK: number
  intelligence: number // 0-100 capability index (AA Intelligence Index v5 style)
  speedTps: number // output tokens/sec
  tier: 'budget' | 'balanced' | 'premium' | 'frontier'
  notes?: string
  estimated?: boolean
  /** Newest generation as of November 2026 (drives the "Newest" filter). */
  latest?: boolean
}

export function blendedPrice(m: Pick<LlmModel, 'inputPer1M' | 'outputPer1M'>): number {
  return (m.inputPer1M + m.outputPer1M) / 2
}

export function tierFor(inputPer1M: number, outputPer1M: number): LlmModel['tier'] {
  const b = (inputPer1M + outputPer1M) / 2
  if (b < 1) return 'budget'
  if (b < 5) return 'balanced'
  if (b < 15) return 'premium'
  return 'frontier'
}

export const LLM_MODELS: LlmModel[] = [
  // ---- Anthropic ----
  { id: 'anthropic-fable-5.2', name: 'Claude Fable 5.2 (max)', provider: 'Anthropic', inputPer1M: 8.00, outputPer1M: 40.00, contextK: 1000, intelligence: 94, speedTps: 50, tier: 'frontier', notes: 'reasoning' },
  { id: 'anthropic-opus-5.5', name: 'Claude Opus 5.5 (max)', provider: 'Anthropic', inputPer1M: 4.00, outputPer1M: 20.00, contextK: 1000, intelligence: 86, speedTps: 25, tier: 'frontier', notes: 'reasoning' },
  { id: 'anthropic-sonnet-5.5', name: 'Claude Sonnet 5.5 (max)', provider: 'Anthropic', inputPer1M: 2.00, outputPer1M: 10.00, contextK: 1000, intelligence: 79, speedTps: 85, tier: 'premium', notes: 'reasoning' },
  { id: 'anthropic-opus-5', name: 'Claude Opus 5 (max)', provider: 'Anthropic', inputPer1M: 5.00, outputPer1M: 25.00, contextK: 1000, intelligence: 73, speedTps: 30, tier: 'frontier', notes: 'reasoning' },
  { id: 'anthropic-haiku-5.5', name: 'Claude Haiku 5.5', provider: 'Anthropic', inputPer1M: 0.10, outputPer1M: 0.50, contextK: 1000, intelligence: 53, speedTps: 180, tier: 'budget', notes: 'fast' },
  { id: 'anthropic-opus-4.5', name: 'Claude Opus 4.5', provider: 'Anthropic', inputPer1M: 5.00, outputPer1M: 25.00, contextK: 200, intelligence: 68, speedTps: 45, tier: 'frontier' },
  { id: 'anthropic-sonnet-4.5', name: 'Claude Sonnet 4.5', provider: 'Anthropic', inputPer1M: 3.00, outputPer1M: 15.00, contextK: 200, intelligence: 62, speedTps: 75, tier: 'premium' },
  { id: 'anthropic-haiku-4.5', name: 'Claude Haiku 4.5', provider: 'Anthropic', inputPer1M: 1.00, outputPer1M: 5.00, contextK: 200, intelligence: 48, speedTps: 140, tier: 'balanced' },
  { id: 'anthropic-opus-4', name: 'Claude Opus 4', provider: 'Anthropic', inputPer1M: 15.00, outputPer1M: 75.00, contextK: 200, intelligence: 64, speedTps: 45, tier: 'frontier' },
  { id: 'anthropic-sonnet-4', name: 'Claude Sonnet 4', provider: 'Anthropic', inputPer1M: 3.00, outputPer1M: 15.00, contextK: 200, intelligence: 58, speedTps: 80, tier: 'premium' },
  { id: 'anthropic-haiku-3.5', name: 'Claude Haiku 3.5', provider: 'Anthropic', inputPer1M: 0.80, outputPer1M: 4.00, contextK: 200, intelligence: 36, speedTps: 130, tier: 'budget' },
  // ---- OpenAI ----
  { id: 'openai-gpt-6-astra', name: 'GPT-6 Astra (max)', provider: 'OpenAI', inputPer1M: 10.00, outputPer1M: 50.00, contextK: 400, intelligence: 83, speedTps: 60, tier: 'frontier', notes: 'reasoning' },
  { id: 'openai-gpt-6-1-sol', name: 'GPT-6.1 Sol (max)', provider: 'OpenAI', inputPer1M: 2.00, outputPer1M: 10.00, contextK: 400, intelligence: 79, speedTps: 75, tier: 'frontier', notes: 'reasoning' },
  { id: 'openai-gpt-6-1-terra', name: 'GPT-6.1 Terra (max)', provider: 'OpenAI', inputPer1M: 1.00, outputPer1M: 5.00, contextK: 1000, intelligence: 74, speedTps: 120, tier: 'premium', notes: 'reasoning' },
  { id: 'openai-gpt-5-6-sol', name: 'GPT-5.6 Sol (max)', provider: 'OpenAI', inputPer1M: 4.00, outputPer1M: 20.00, contextK: 400, intelligence: 65, speedTps: 70, tier: 'premium', notes: 'reasoning' },
  { id: 'openai-gpt-6-luna', name: 'GPT-6 Luna', provider: 'OpenAI', inputPer1M: 0.10, outputPer1M: 0.50, contextK: 400, intelligence: 54, speedTps: 200, tier: 'balanced', notes: 'fast' },
  { id: 'openai-gpt-5-6-terra', name: 'GPT-5.6 Terra', provider: 'OpenAI', inputPer1M: 2.00, outputPer1M: 12.00, contextK: 400, intelligence: 61, speedTps: 100, tier: 'premium' },
  { id: 'openai-gpt-5-6-luna', name: 'GPT-5.6 Luna', provider: 'OpenAI', inputPer1M: 0.20, outputPer1M: 1.20, contextK: 400, intelligence: 51, speedTps: 180, tier: 'budget', notes: 'fast' },
  { id: 'openai-gpt-5', name: 'GPT-5', provider: 'OpenAI', inputPer1M: 1.25, outputPer1M: 10.00, contextK: 400, intelligence: 59, speedTps: 80, tier: 'premium', notes: 'reasoning' },
  { id: 'openai-gpt-5-mini', name: 'GPT-5 mini', provider: 'OpenAI', inputPer1M: 0.25, outputPer1M: 2.00, contextK: 400, intelligence: 46, speedTps: 95, tier: 'balanced' },
  { id: 'openai-o4-mini', name: 'o4-mini', provider: 'OpenAI', inputPer1M: 1.10, outputPer1M: 4.40, contextK: 200, intelligence: 52, speedTps: 70, tier: 'balanced', notes: 'reasoning' },
  { id: 'openai-gpt-4.1', name: 'GPT-4.1', provider: 'OpenAI', inputPer1M: 2.00, outputPer1M: 8.00, contextK: 1000, intelligence: 49, speedTps: 90, tier: 'balanced' },
  { id: 'openai-gpt-4.1-mini', name: 'GPT-4.1 mini', provider: 'OpenAI', inputPer1M: 0.40, outputPer1M: 1.60, contextK: 1000, intelligence: 39, speedTps: 110, tier: 'budget' },
  { id: 'openai-gpt-4o', name: 'GPT-4o', provider: 'OpenAI', inputPer1M: 2.50, outputPer1M: 10.00, contextK: 128, intelligence: 38, speedTps: 100, tier: 'budget' },
  { id: 'openai-gpt-4o-mini', name: 'GPT-4o mini', provider: 'OpenAI', inputPer1M: 0.15, outputPer1M: 0.60, contextK: 128, intelligence: 32, speedTps: 120, tier: 'budget' },
  // ---- Google ----
  { id: 'google-gemini-4-carbon', name: 'Gemini 4 Carbon (high)', provider: 'Google', inputPer1M: 2.50, outputPer1M: 10.00, contextK: 1000, intelligence: 87, speedTps: 100, tier: 'frontier', estimated: true },
  { id: 'google-gemini-4-argon', name: 'Gemini 4 Argon (high)', provider: 'Google', inputPer1M: 1.50, outputPer1M: 6.00, contextK: 1000, intelligence: 73, speedTps: 120, tier: 'premium', estimated: true },
  { id: 'google-gemini-3-pro', name: 'Gemini 3 Pro', provider: 'Google', inputPer1M: 2.00, outputPer1M: 12.00, contextK: 1000, intelligence: 65, speedTps: 110, tier: 'premium' },
  { id: 'google-gemini-4-hydrogen', name: 'Gemini 4 Hydrogen (low)', provider: 'Google', inputPer1M: 0.40, outputPer1M: 1.60, contextK: 1000, intelligence: 58, speedTps: 180, tier: 'balanced', notes: 'fast', estimated: true },
  { id: 'google-gemini-2.5-pro', name: 'Gemini 2.5 Pro', provider: 'Google', inputPer1M: 1.25, outputPer1M: 10.00, contextK: 1000, intelligence: 58, speedTps: 120, tier: 'premium' },
  { id: 'google-gemini-3.8-flash', name: 'Gemini 3.8 Flash (high)', provider: 'Google', inputPer1M: 0.50, outputPer1M: 2.50, contextK: 1000, intelligence: 45, speedTps: 200, tier: 'budget', notes: 'fast', estimated: true },
  { id: 'google-gemini-2.5-flash', name: 'Gemini 2.5 Flash', provider: 'Google', inputPer1M: 0.30, outputPer1M: 2.50, contextK: 1000, intelligence: 41, speedTps: 250, tier: 'budget', notes: 'fast' },
  // ---- Moonshot (Kimi) ----
  { id: 'kimi-k3.1-pro', name: 'Kimi K3.1 Pro', provider: 'Moonshot (open)', inputPer1M: 2.00, outputPer1M: 10.00, contextK: 1000, intelligence: 67, speedTps: 27, tier: 'premium', notes: 'reasoning, open weights' },
  { id: 'kimi-k2.6', name: 'Kimi K2.6', provider: 'Moonshot', inputPer1M: 1.00, outputPer1M: 2.40, contextK: 256, intelligence: 55, speedTps: 40, tier: 'balanced', estimated: true },
  { id: 'kimi-k2', name: 'Kimi K2', provider: 'Moonshot (open)', inputPer1M: 0.60, outputPer1M: 2.50, contextK: 128, intelligence: 49, speedTps: 60, tier: 'budget', notes: 'open weights' },
  // ---- Alibaba (Qwen) ----
  { id: 'qwen3.8-max', name: 'Qwen3.8 Max', provider: 'Alibaba (open)', inputPer1M: 2.00, outputPer1M: 6.00, contextK: 1000, intelligence: 49, speedTps: 60, tier: 'premium', notes: 'open weights' },
  { id: 'qwen3.5-397b', name: 'Qwen3.5 397B-A17B', provider: 'Alibaba (open)', inputPer1M: 0.20, outputPer1M: 0.60, contextK: 256, intelligence: 45, speedTps: 58, tier: 'balanced', notes: 'open weights' },
  { id: 'qwen3-235b', name: 'Qwen3 235B', provider: 'Alibaba (open)', inputPer1M: 0.20, outputPer1M: 0.60, contextK: 128, intelligence: 44, speedTps: 50, tier: 'balanced', notes: 'open weights' },
  { id: 'qwen3.5-flash', name: 'Qwen3.5 Flash', provider: 'Alibaba', inputPer1M: 0.10, outputPer1M: 0.40, contextK: 1000, intelligence: 43, speedTps: 150, tier: 'budget', notes: 'reasoning, fast' },
  { id: 'qwen3.8-flash-next', name: 'Qwen3.8-Flash-Next', provider: 'Alibaba', inputPer1M: 0.10, outputPer1M: 0.40, contextK: 1000, intelligence: 41, speedTps: 180, tier: 'budget', notes: 'fast', estimated: true },
  { id: 'qwen3.5-35b', name: 'Qwen3.5 35B-A3B', provider: 'Alibaba (open)', inputPer1M: 0.40, outputPer1M: 1.00, contextK: 256, intelligence: 39, speedTps: 190, tier: 'budget', notes: 'fast, open weights', estimated: true },
  { id: 'qwen3-32b', name: 'Qwen3 32B', provider: 'Alibaba (open)', inputPer1M: 0.08, outputPer1M: 0.24, contextK: 128, intelligence: 35, speedTps: 120, tier: 'budget', notes: 'open weights' },
  { id: 'qwen3.5-9b', name: 'Qwen3.5 9B', provider: 'Alibaba (open)', inputPer1M: 0.10, outputPer1M: 0.28, contextK: 128, intelligence: 35, speedTps: 220, tier: 'budget', notes: 'fast, open weights', estimated: true },
  // ---- Zhipu (GLM) ----
  { id: 'glm-5.3', name: 'GLM-5.3 (max)', provider: 'Zhipu (open)', inputPer1M: 1.00, outputPer1M: 3.20, contextK: 1000, intelligence: 46, speedTps: 55, tier: 'premium', notes: 'reasoning, open weights', estimated: true },
  { id: 'glm-5.2', name: 'GLM-5.2', provider: 'Zhipu (open)', inputPer1M: 1.40, outputPer1M: 4.40, contextK: 1000, intelligence: 44, speedTps: 55, tier: 'premium', notes: 'open weights' },
  { id: 'glm-5.3-flash', name: 'GLM-5.3-Flash', provider: 'Zhipu (open)', inputPer1M: 0.10, outputPer1M: 0.40, contextK: 1000, intelligence: 41, speedTps: 150, tier: 'budget', notes: 'fast, open weights', estimated: true },
  { id: 'glm-5', name: 'GLM-5', provider: 'Zhipu (open)', inputPer1M: 1.00, outputPer1M: 3.20, contextK: 128, intelligence: 39, speedTps: 55, tier: 'balanced', notes: 'reasoning, open weights' },
  // ---- DeepSeek ----
  { id: 'deepseek-v4-pro', name: 'DeepSeek V4 Pro', provider: 'DeepSeek (open)', inputPer1M: 1.74, outputPer1M: 3.48, contextK: 1000, intelligence: 70, speedTps: 60, tier: 'premium', notes: 'reasoning, open weights' },
  { id: 'deepseek-r1', name: 'DeepSeek R1', provider: 'DeepSeek (open)', inputPer1M: 0.55, outputPer1M: 2.19, contextK: 128, intelligence: 55, speedTps: 40, tier: 'balanced', notes: 'reasoning, open weights' },
  { id: 'deepseek-v3.2', name: 'DeepSeek V3.2', provider: 'DeepSeek (open)', inputPer1M: 0.28, outputPer1M: 0.42, contextK: 128, intelligence: 52, speedTps: 60, tier: 'budget', notes: 'open weights, cache hit $0.028' },
  { id: 'deepseek-v4.1-flash', name: 'DeepSeek V4.1 Flash', provider: 'DeepSeek (open)', inputPer1M: 0.15, outputPer1M: 0.60, contextK: 1000, intelligence: 47, speedTps: 180, tier: 'budget', notes: 'reasoning, fast, open weights, off-peak' },
  // ---- xAI ----
  { id: 'xai-grok-4.7', name: 'Grok 4.7 (xhigh)', provider: 'xAI', inputPer1M: 3.00, outputPer1M: 15.00, contextK: 256, intelligence: 51, speedTps: 60, tier: 'premium', notes: 'reasoning', estimated: true },
  // ---- MiniMax ----
  { id: 'minimax-m3.1-flash', name: 'MiniMax M3.1-Flash', provider: 'MiniMax', inputPer1M: 0.20, outputPer1M: 0.80, contextK: 1000, intelligence: 42, speedTps: 150, tier: 'budget', notes: 'fast', estimated: true },
  // ---- Meta / Llama (hosted) ----
  { id: 'meta-llama-4-maverick', name: 'Llama 4 Maverick', provider: 'Meta (hosted)', inputPer1M: 0.20, outputPer1M: 0.60, contextK: 1000, intelligence: 44, speedTps: 90, tier: 'balanced' },
  { id: 'meta-llama-4-scout', name: 'Llama 4 Scout', provider: 'Meta (hosted)', inputPer1M: 0.11, outputPer1M: 0.34, contextK: 10000, intelligence: 39, speedTps: 120, tier: 'budget' },
  // ---- Mistral ----
  { id: 'mistral-large-3', name: 'Mistral Large 3', provider: 'Mistral', inputPer1M: 0.25, outputPer1M: 0.75, contextK: 128, intelligence: 48, speedTps: 80, tier: 'balanced' },
  { id: 'mistral-large-2', name: 'Mistral Large 2', provider: 'Mistral', inputPer1M: 2.00, outputPer1M: 6.00, contextK: 128, intelligence: 44, speedTps: 70, tier: 'premium' },
  { id: 'mistral-small-4', name: 'Mistral Small 4', provider: 'Mistral', inputPer1M: 0.10, outputPer1M: 0.30, contextK: 32, intelligence: 39, speedTps: 150, tier: 'budget' },
  { id: 'mistral-small-3', name: 'Mistral Small 3', provider: 'Mistral', inputPer1M: 0.10, outputPer1M: 0.30, contextK: 32, intelligence: 35, speedTps: 150, tier: 'budget' },
  // ---- Groq (hosted, fast) ----
  { id: 'groq-qwen3.8-27b', name: 'Qwen3.8 27B', provider: 'Groq', inputPer1M: 0.15, outputPer1M: 0.60, contextK: 128, intelligence: 44, speedTps: 500, tier: 'balanced', estimated: true },
  { id: 'groq-gpt-oss-120b', name: 'GPT-OSS 120B', provider: 'Groq', inputPer1M: 0.15, outputPer1M: 0.60, contextK: 128, intelligence: 42, speedTps: 500, tier: 'balanced' },
  { id: 'groq-gpt-oss-20b', name: 'GPT-OSS 20B', provider: 'Groq', inputPer1M: 0.075, outputPer1M: 0.30, contextK: 128, intelligence: 32, speedTps: 1000, tier: 'budget' },
  // ---- NVIDIA NIM ----
  { id: 'nvidia-nemotron-120b', name: 'Nemotron 3.5 Super 120B', provider: 'NVIDIA NIM', inputPer1M: 0.00, outputPer1M: 0.00, contextK: 128, intelligence: 38, speedTps: 60, tier: 'budget', notes: 'free tier' },
]

// Newest-generation models (November 2026), kept in one place so "what counts
// as current" stays easy to update. The estimator's Newest filter, the NEW
// badges and the flagship quick-select all read from this list.
const LATEST_IDS = new Set<string>([
  // Anthropic
  'anthropic-fable-5.2', 'anthropic-opus-5.5', 'anthropic-sonnet-5.5', 'anthropic-haiku-5.5',
  // OpenAI
  'openai-gpt-6-astra', 'openai-gpt-6-1-sol', 'openai-gpt-6-1-terra', 'openai-gpt-6-luna',
  // Google
  'google-gemini-4-carbon', 'google-gemini-4-argon', 'google-gemini-4-hydrogen',
  // Moonshot / Alibaba / Zhipu / DeepSeek
  'kimi-k3.1-pro', 'qwen3.8-max', 'qwen3.5-flash', 'qwen3.8-flash-next',
  'glm-5.3', 'glm-5.3-flash', 'glm-5.2',
  'deepseek-v4-pro', 'deepseek-v4.1-flash',
  // xAI / Mistral / MiniMax / Meta / Groq / NVIDIA
  'xai-grok-4.7', 'mistral-large-3', 'minimax-m3.1-flash',
  'meta-llama-4-maverick', 'meta-llama-4-scout',
  'groq-qwen3.8-27b', 'nvidia-nemotron-120b',
])
for (const m of LLM_MODELS) if (LATEST_IDS.has(m.id)) m.latest = true

/** Newest-generation models in the pool (optionally restricted to a pool). */
export function latestModels(pool: LlmModel[] = LLM_MODELS): LlmModel[] {
  return pool.filter((m) => m.latest)
}

/** Newest frontier-tier models worth comparing side by side. */
export function flagshipModels(pool: LlmModel[] = LLM_MODELS): LlmModel[] {
  return pool.filter((m) => m.latest && m.intelligence >= 65)
}

export type ToolIntegration = {
  id: string
  name: string
  monthlyUsd: number
  notes?: string
}

export const TOOL_INTEGRATIONS: ToolIntegration[] = [
  { id: 'zapier-starter', name: 'Zapier (Starter)', monthlyUsd: 19.99 },
  { id: 'zapier-pro', name: 'Zapier (Pro)', monthlyUsd: 49.00 },
  { id: 'make-core', name: 'Make (Core)', monthlyUsd: 9.00 },
  { id: 'make-pro', name: 'Make (Pro)', monthlyUsd: 16.00 },
  { id: 'n8n-cloud', name: 'n8n Cloud (Starter)', monthlyUsd: 20.00 },
  { id: 'n8n-self', name: 'n8n self-hosted', monthlyUsd: 0.00, notes: 'infra only' },
  { id: 'mcp-self', name: 'MCP servers (self-hosted)', monthlyUsd: 0.00 },
  { id: 'langchain', name: 'LangChain / LangSmith', monthlyUsd: 39.00 },
  { id: 'vector-db', name: 'Vector DB (Pinecone/Weaviate)', monthlyUsd: 25.00 },
  { id: 'slack', name: 'Slack (Pro)', monthlyUsd: 7.25 },
  { id: 'notion', name: 'Notion (Plus)', monthlyUsd: 10.00 },
  { id: 'airtable', name: 'Airtable (Team)', monthlyUsd: 20.00 },
  { id: 'hubspot', name: 'HubSpot (Starter)', monthlyUsd: 15.00 },
]

export const TASK_PRESETS = [
  { id: 'email-triage', label: 'Email triage & drafting', avgInputTokens: 1500, avgOutputTokens: 400, description: 'Classify, summarize and draft replies to inbound email.' },
  { id: 'proposal-draft', label: 'Proposal / estimate drafting', avgInputTokens: 4000, avgOutputTokens: 2000, description: 'Turn a brief into a full proposal with scope, timeline and pricing.' },
  { id: 'meeting-summary', label: 'Meeting notes → summary + actions', avgInputTokens: 3000, avgOutputTokens: 800, description: 'Summarize calls, extract decisions and action items.' },
  { id: 'research-brief', label: 'Prospect / company research brief', avgInputTokens: 6000, avgOutputTokens: 1500, description: 'Multi-page research with sources and a structured brief.' },
  { id: 'content-repurpose', label: 'Content repurposing', avgInputTokens: 2500, avgOutputTokens: 1500, description: 'One long-form piece into posts, newsletter and thread.' },
  { id: 'data-extraction', label: 'Document / data extraction', avgInputTokens: 5000, avgOutputTokens: 1000, description: 'Pull structured fields from PDFs, invoices, contracts.' },
  { id: 'code-review', label: 'Code review & refactoring', avgInputTokens: 8000, avgOutputTokens: 2000, description: 'Review PRs, suggest fixes, write tests.' },
  { id: 'customer-support', label: 'Customer support agent', avgInputTokens: 2000, avgOutputTokens: 600, description: 'Answer tickets using the company knowledge base.' },
  { id: 'custom', label: 'Custom (set tokens manually)', avgInputTokens: 2000, avgOutputTokens: 800, description: 'Define your own token profile.' },
]

export const TIER_LABELS: Record<LlmModel['tier'], string> = {
  budget: 'Budget',
  balanced: 'Balanced',
  premium: 'Premium',
  frontier: 'Frontier',
}

export const TIER_COLORS: Record<LlmModel['tier'], string> = {
  budget: 'text-emerald-400',
  balanced: 'text-sky-400',
  premium: 'text-violet-400',
  frontier: 'text-amber-400',
}
