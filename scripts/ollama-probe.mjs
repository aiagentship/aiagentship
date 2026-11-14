// Ollama probe: sends ONE real chat request through the audit engine's own
// generate() seam (lib/org-audit/llm.ts) to Ollama cloud, schema-validated
// exactly like a production blueprint call, and prints the real reply.
//
//   node --env-file=.env.local scripts/ollama-probe.mjs
//
// The key is read from OLLAMA_API_KEY (server-side only) and never printed.

import { z } from 'zod'

// Route BOTH tiers at Ollama for this probe: if the primary call fails, the
// fallback would otherwise silently answer from another provider, and this
// probe exists to prove the Ollama call itself works.
process.env.BLUEPRINT_MODEL = 'ollama/glm-5.3-flash'
process.env.FALLBACK_MODEL = 'ollama/glm-5.3-flash'

const { generate } = await import('../lib/org-audit/llm.ts')

const started = Date.now()
try {
  const result = await generate({
    tier: 'blueprint',
    system: 'You answer in one short sentence, plainly. No hype, no guarantees.',
    user: 'In one sentence: what does it mean for a small services firm to operate as an AI-native organization?',
    schema: z.object({ answer: z.string().min(1).max(600) }),
    runId: 'ollama-probe',
    label: 'ollama-probe',
    maxTokens: 400,
  })
  const ms = Date.now() - started
  console.log(`model: ${result.model}`)
  console.log(
    `latency: ${ms} ms | prompt tokens: ${result.promptTokens} | completion tokens: ${result.completionTokens} | cost: $${result.costUsd}`,
  )
  console.log(`reply: ${result.data.answer}`)
  // Strict: the reply must have been served by Ollama, not a fallback.
  if (result.usedFallback || !result.model.includes('glm')) {
    console.log(`NOTE: not served by Ollama (model ${result.model}). Check OLLAMA_API_KEY / model name.`)
    process.exit(1)
  }
} catch (error) {
  const code = error && typeof error === 'object' && 'code' in error ? String(error.code) : 'unknown'
  console.error(`probe failed (${code}): ${error instanceof Error ? error.message : String(error)}`)
  if (code === 'provider_missing') {
    console.error('OLLAMA_API_KEY is not loaded. Run with: node --env-file=.env.local scripts/ollama-probe.mjs')
  }
  process.exit(1)
}
