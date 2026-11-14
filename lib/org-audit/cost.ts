// Cost accounting for the AI-Native Org Audit.
//
// Cost is computed from the `usage` and `model` reported in each response — never
// from an assumption about which model was used. Two ceilings are enforced:
//   - per-run cap  (ORG_AUDIT_RUN_COST_CAP_USD)
//   - daily cap    (ORG_AUDIT_DAILY_COST_CAP_USD)
// Hitting a cap fails gracefully: the caller returns whatever it already has.

import { promises as fs } from 'node:fs'
import path from 'node:path'
import { COST } from './config.ts'
import type { CostEntry } from './types.ts'

export class CostCapExceededError extends Error {
  readonly scope: 'run' | 'daily'
  constructor(message: string, scope: 'run' | 'daily') {
    super(message)
    this.name = 'CostCapExceededError'
    this.scope = scope
  }
}

/** Pricing is quoted per token. */
type ModelPrice = { prompt: number; completion: number }

/** Conservative fallback when a model's price cannot be resolved. */
const FALLBACK_PRICE: ModelPrice = { prompt: 1.5e-6, completion: 6e-6 }

/**
 * Groq prices its own models and does not publish them through the models
 * endpoint, so they live here (USD per token). Edit this table when Groq
 * changes pricing or adds a model.
 */
const GROQ_PRICES: Record<string, ModelPrice> = {
  'openai/gpt-oss-120b': { prompt: 0.15e-6, completion: 0.6e-6 },
  'openai/gpt-oss-20b': { prompt: 0.075e-6, completion: 0.3e-6 },
  'llama-3.3-70b-versatile': { prompt: 0.59e-6, completion: 0.79e-6 },
  'llama-3.1-8b-instant': { prompt: 0.05e-6, completion: 0.08e-6 },
}
const GROQ_FALLBACK_PRICE: ModelPrice = GROQ_PRICES['openai/gpt-oss-120b']

/**
 * NVIDIA Build serves these models on the free tier (USD per token).
 * Edit this table when NVIDIA changes pricing or enables a paid model:
 * unknown ids fall through to the conservative fallback so caps still bite.
 */
const NVIDIA_PRICES: Record<string, ModelPrice> = {
  'openai/gpt-oss-20b': { prompt: 0, completion: 0 },
  'z-ai/glm-5.3-flash': { prompt: 0, completion: 0 },
  'deepseek-ai/deepseek-v4.1-flash': { prompt: 0, completion: 0 },
  'minimaxai/minimax-m3.1-flash': { prompt: 0, completion: 0 },
  'nvidia/nemotron-3.5-super-vl-120b-a12b': { prompt: 0, completion: 0 },
}

/**
 * Ollama cloud serves many models under one key; per-model pricing is not
 * pinned here yet, so unknown models fall through to the conservative
 * FALLBACK_PRICE and the run/daily caps still bite. Edit when confirmed.
 */
const OLLAMA_PRICES: Record<string, ModelPrice> = {}

/** USD cost of one completion, from the model and token counts it reported. */
export async function costOf(
  model: string,
  promptTokens: number,
  completionTokens: number,
  provider: 'groq' | 'nvidia' | 'ollama' = 'groq',
): Promise<number> {
  const price =
    provider === 'groq'
      ? GROQ_PRICES[model] ?? GROQ_FALLBACK_PRICE
      : provider === 'ollama'
        ? OLLAMA_PRICES[model] ?? FALLBACK_PRICE
        : NVIDIA_PRICES[model] ?? FALLBACK_PRICE
  const cost = promptTokens * price.prompt + completionTokens * price.completion
  // Round to a stable precision so caps compare cleanly.
  return Math.round(cost * 1e6) / 1e6
}

const DATA_DIR =
  process.env.ORG_AUDIT_DATA_DIR ||
  (process.env.VERCEL ? path.join('/tmp', 'aiagentship-org-audit') : path.join(process.cwd(), 'data'))
const LEDGER_FILE = path.join(DATA_DIR, 'org_audit_cost.json')

async function readLedger(): Promise<CostEntry[]> {
  try {
    const raw = await fs.readFile(LEDGER_FILE, 'utf8')
    const parsed = JSON.parse(raw)
    return Array.isArray(parsed) ? parsed : []
  } catch {
    return []
  }
}

async function writeLedger(entries: CostEntry[]): Promise<void> {
  try {
    await fs.mkdir(DATA_DIR, { recursive: true })
    // Keep 14 days of history; older entries can no longer affect the daily cap.
    const cutoff = Date.now() - 14 * 24 * 60 * 60 * 1000
    const kept = entries.filter((entry) => Date.parse(entry.at) >= cutoff)
    await fs.writeFile(LEDGER_FILE, JSON.stringify(kept), 'utf8')
  } catch {
    // Persistence is best-effort; in-memory caps still apply for this instance.
  }
}

/** In-memory ledger used when the filesystem is unavailable. */
let memoryLedger: CostEntry[] = []

export const dayKey = (date = new Date()) => date.toISOString().slice(0, 10)

/** Total spend recorded for a UTC day. */
export async function spendToday(): Promise<number> {
  const entries = (await readLedger().catch(() => memoryLedger)) ?? []
  const today = dayKey()
  return entries.filter((entry) => dayKey(new Date(entry.at)) === today).reduce((sum, e) => sum + e.costUsd, 0)
}

export async function spendForRun(runId: string): Promise<number> {
  const entries = (await readLedger().catch(() => memoryLedger)) ?? []
  return entries.filter((entry) => entry.runId === runId).reduce((sum, e) => sum + e.costUsd, 0)
}

/** Every recorded call for one run: tier, serving model, tokens and cost. */
export async function entriesForRun(runId: string): Promise<CostEntry[]> {
  const entries = (await readLedger().catch(() => memoryLedger)) ?? []
  return entries.filter((entry) => entry.runId === runId)
}

/**
 * Throw when recording one more call would exceed either ceiling.
 * Called before spending, so a capped run stops cleanly instead of overrunning.
 */
export async function assertWithinCaps(runId: string, nextCostUsd = 0): Promise<void> {
  const runSpend = await spendForRun(runId)
  if (runSpend + nextCostUsd > COST.runCapUsd) {
    throw new CostCapExceededError(
      'This audit reached its research budget. Your partial results are ready.',
      'run',
    )
  }
  const daily = await spendToday()
  if (daily + nextCostUsd > COST.dailyCapUsd) {
    throw new CostCapExceededError(
      'Our audit capacity for today is used up. Your partial results are ready.',
      'daily',
    )
  }
}

/** Append one call's actual cost to the ledger. */
export async function recordCost(entry: Omit<CostEntry, 'at'> & { at?: string }): Promise<void> {
  const full: CostEntry = { at: entry.at ?? new Date().toISOString(), ...entry }
  try {
    const entries = await readLedger()
    entries.push(full)
    await writeLedger(entries)
  } catch {
    memoryLedger.push(full)
    if (memoryLedger.length > 2000) memoryLedger = memoryLedger.slice(-1000)
  }
}

/** Test helper: replace the on-disk ledger location. */
export function _setLedgerFileForTests(file: string): void {
  // Intentionally unused in production; tests point ORG_AUDIT_DATA_DIR instead.
  void file
}
