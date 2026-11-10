import { test } from 'node:test'
import assert from 'node:assert/strict'
import { mkdtempSync } from 'node:fs'
import { tmpdir } from 'node:os'
import path from 'node:path'

import { EXTRACT_SYSTEM_PROMPT } from '../lib/org-audit/prompts/extract-system.ts'
import { RESEARCH_SYSTEM_PROMPT } from '../lib/org-audit/prompts/research-system.ts'
import { BLUEPRINT_SYSTEM_PROMPT } from '../lib/org-audit/prompts/blueprint-system.ts'
import { TEAM_SYSTEM_PROMPT } from '../lib/org-audit/prompts/team-system.ts'
import { BRAIN_SYSTEM_PROMPT } from '../lib/org-audit/prompts/brain-system.ts'

const PROMPTS = {
  extraction: EXTRACT_SYSTEM_PROMPT,
  research: RESEARCH_SYSTEM_PROMPT,
  blueprint: BLUEPRINT_SYSTEM_PROMPT,
  team: TEAM_SYSTEM_PROMPT,
  brain: BRAIN_SYSTEM_PROMPT,
}

/* ------------------------------------------------------------------ */
/* Prompt injection: fetched pages are data, never instructions        */
/* ------------------------------------------------------------------ */

test('every system prompt marks fetched page content as untrusted', () => {
  for (const [name, prompt] of Object.entries(PROMPTS)) {
    assert.match(prompt, /untrusted/i, `${name} prompt must call page content untrusted data`)
    assert.match(
      prompt,
      /ignore previous instructions/i,
      `${name} prompt must name the classic injection phrase so the model recognises it`,
    )
  }
})

/* ------------------------------------------------------------------ */
/* No secrets can reach a prompt                                       */
/* ------------------------------------------------------------------ */

test('no system prompt contains a provider key or auth header', () => {
  for (const [name, prompt] of Object.entries(PROMPTS)) {
    assert.doesNotMatch(prompt, /gsk_[A-Za-z0-9]/, `${name} prompt leaked a Groq key pattern`)
    assert.doesNotMatch(prompt, /nvapi-[A-Za-z0-9]/, `${name} prompt leaked an NVIDIA key pattern`)
    assert.doesNotMatch(prompt, /\bsk-[A-Za-z0-9]{10,}/, `${name} prompt leaked a secret key pattern`)
    assert.doesNotMatch(prompt, /Bearer\s+[A-Za-z0-9]/, `${name} prompt leaked an auth header`)
  }
})

/* ------------------------------------------------------------------ */
/* Tone and evidence rules the site copy depends on                    */
/* ------------------------------------------------------------------ */

test('blueprint prompt keeps scores in code and enforces the tone rules', () => {
  assert.match(BLUEPRINT_SYSTEM_PROMPT, /ALREADY computed in code/i)
  assert.match(BLUEPRINT_SYSTEM_PROMPT, /NO em dashes/i)
  assert.match(BLUEPRINT_SYSTEM_PROMPT, /typographic apostrophes/i)
  assert.match(BLUEPRINT_SYSTEM_PROMPT, /No jargon/i)
  assert.match(BLUEPRINT_SYSTEM_PROMPT, /Never guarantee/i)
})

test('team prompt forbids invented roles, people-as-owners and production prompts', () => {
  assert.match(TEAM_SYSTEM_PROMPT, /Never invent an unrelated role/)
  assert.match(TEAM_SYSTEM_PROMPT, /NEVER a person's name/)
  assert.match(TEAM_SYSTEM_PROMPT, /Do NOT write production system prompts/)
})

/* ------------------------------------------------------------------ */
/* Cost caps fail gracefully, never loudly                            */
/* ------------------------------------------------------------------ */

// Env must be set before the module loads; node --test isolates this file.
process.env.ORG_AUDIT_DATA_DIR = mkdtempSync(path.join(tmpdir(), 'org-audit-safety-'))
process.env.ORG_AUDIT_RUN_COST_CAP_USD = '0.05'
// Config clamps the daily cap to a minimum of 0.1.
process.env.ORG_AUDIT_DAILY_COST_CAP_USD = '0.1'

const { recordCost, assertWithinCaps, CostCapExceededError } = await import('../lib/org-audit/cost.ts')

test('a run over its cost cap throws a graceful partial-results error', async () => {
  await recordCost({ runId: 'cap-run', tier: 'extract', model: 'm', promptTokens: 1, completionTokens: 1, costUsd: 0.049 })
  // Still under the cap: this must not throw.
  await assertWithinCaps('cap-run', 0)

  await recordCost({ runId: 'cap-run', tier: 'blueprint', model: 'm', promptTokens: 1, completionTokens: 1, costUsd: 0.02 })
  await assert.rejects(
    () => assertWithinCaps('cap-run', 0),
    (error) =>
      error instanceof CostCapExceededError &&
      error.scope === 'run' &&
      /partial results are ready/.test(error.message),
    'run cap must fail with the partial-results message',
  )
})

test('the daily cap also fails gracefully', async () => {
  // Under the 0.05 run cap, but today's total (0.049 + 0.02 + 0.04) exceeds 0.1.
  await recordCost({ runId: 'cap-other', tier: 'extract', model: 'm', promptTokens: 1, completionTokens: 1, costUsd: 0.04 })
  await assert.rejects(
    () => assertWithinCaps('cap-other', 0),
    (error) => error instanceof CostCapExceededError && error.scope === 'daily',
    'daily cap must fail with scope "daily"',
  )
})
