// Pricing reference for the Token Cost Estimator.
// USD per 1,000,000 tokens (input / output). Figures are indicative public
// list prices; the UI labels them as estimates. Update when providers change.

export type LlmModel = {
  id: string
  name: string
  provider: string
  inputPer1M: number
  outputPer1M: number
  /** Rough context window in tokens, for display only. */
  contextK: number
  tier: 'budget' | 'balanced' | 'premium'
  notes?: string
}

export const LLM_MODELS: LlmModel[] = [
  // Groq
  { id: 'groq-gpt-oss-120b', name: 'GPT-OSS 120B', provider: 'Groq', inputPer1M: 0.15, outputPer1M: 0.60, contextK: 128, tier: 'balanced' },
  { id: 'groq-gpt-oss-20b', name: 'GPT-OSS 20B', provider: 'Groq', inputPer1M: 0.075, outputPer1M: 0.30, contextK: 128, tier: 'budget' },
  { id: 'groq-llama-3.3-70b', name: 'Llama 3.3 70B', provider: 'Groq', inputPer1M: 0.59, outputPer1M: 0.79, contextK: 128, tier: 'balanced' },
  { id: 'groq-llama-3.1-8b', name: 'Llama 3.1 8B', provider: 'Groq', inputPer1M: 0.05, outputPer1M: 0.08, contextK: 128, tier: 'budget' },
  // OpenAI
  { id: 'openai-gpt-4o', name: 'GPT-4o', provider: 'OpenAI', inputPer1M: 2.50, outputPer1M: 10.00, contextK: 128, tier: 'premium' },
  { id: 'openai-gpt-4o-mini', name: 'GPT-4o mini', provider: 'OpenAI', inputPer1M: 0.15, outputPer1M: 0.60, contextK: 128, tier: 'budget' },
  { id: 'openai-gpt-4.1', name: 'GPT-4.1', provider: 'OpenAI', inputPer1M: 2.00, outputPer1M: 8.00, contextK: 1000, tier: 'premium' },
  { id: 'openai-gpt-4.1-mini', name: 'GPT-4.1 mini', provider: 'OpenAI', inputPer1M: 0.40, outputPer1M: 1.60, contextK: 1000, tier: 'balanced' },
  { id: 'openai-o4-mini', name: 'o4-mini', provider: 'OpenAI', inputPer1M: 1.10, outputPer1M: 4.40, contextK: 200, tier: 'balanced', notes: 'reasoning model' },
  // Anthropic
  { id: 'anthropic-sonnet-4', name: 'Claude Sonnet 4', provider: 'Anthropic', inputPer1M: 3.00, outputPer1M: 15.00, contextK: 200, tier: 'premium' },
  { id: 'anthropic-haiku-3.5', name: 'Claude Haiku 3.5', provider: 'Anthropic', inputPer1M: 0.80, outputPer1M: 4.00, contextK: 200, tier: 'balanced' },
  { id: 'anthropic-opus-4', name: 'Claude Opus 4', provider: 'Anthropic', inputPer1M: 15.00, outputPer1M: 75.00, contextK: 200, tier: 'premium' },
  // NVIDIA NIM
  { id: 'nvidia-nemotron-120b', name: 'Nemotron 3.5 Super 120B', provider: 'NVIDIA NIM', inputPer1M: 0.00, outputPer1M: 0.00, contextK: 128, tier: 'budget', notes: 'free tier' },
]

export type ToolIntegration = {
  id: string
  name: string
  monthlyUsd: number
  notes?: string
}

export const TOOL_INTEGRATIONS: ToolIntegration[] = [
  { id: 'zapier', name: 'Zapier (Starter)', monthlyUsd: 19.99 },
  { id: 'make', name: 'Make (Core)', monthlyUsd: 9.00 },
  { id: 'n8n-cloud', name: 'n8n Cloud (Starter)', monthlyUsd: 20.00 },
  { id: 'n8n-self', name: 'n8n self-hosted', monthlyUsd: 0.00, notes: 'infra only' },
  { id: 'mcp-self', name: 'MCP servers (self-hosted)', monthlyUsd: 0.00 },
  { id: 'slack', name: 'Slack (Pro)', monthlyUsd: 7.25 },
  { id: 'notion', name: 'Notion (Plus)', monthlyUsd: 10.00 },
  { id: 'airtable', name: 'Airtable (Team)', monthlyUsd: 20.00 },
]

export const TASK_PRESETS = [
  { id: 'email-triage', label: 'Email triage & drafting', avgInputTokens: 1500, avgOutputTokens: 400 },
  { id: 'proposal-draft', label: 'Proposal / estimate drafting', avgInputTokens: 4000, avgOutputTokens: 2000 },
  { id: 'meeting-summary', label: 'Meeting notes → summary + actions', avgInputTokens: 3000, avgOutputTokens: 800 },
  { id: 'research-brief', label: 'Prospect / company research brief', avgInputTokens: 6000, avgOutputTokens: 1500 },
  { id: 'content-repurpose', label: 'Content repurposing (1 post → many)', avgInputTokens: 2500, avgOutputTokens: 1500 },
  { id: 'data-extraction', label: 'Document / data extraction', avgInputTokens: 5000, avgOutputTokens: 1000 },
  { id: 'custom', label: 'Custom (set tokens manually)', avgInputTokens: 2000, avgOutputTokens: 800 },
]
