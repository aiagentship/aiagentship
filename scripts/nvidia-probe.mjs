// NVIDIA NIM probe: sends ONE real chat request through the audit engine's own
// generate() seam (lib/org-audit/llm.ts) to NVIDIA Build, schema-validated
// exactly like a production blueprint call, and prints the real reply.
//
//   node --env-file=.env.local scripts/nvidia-probe.mjs
//
// The key is read from NVIDIA_API_KEY (server-side only) and never printed.
// NVIDIA has no 8k/min window clamp in the app, so the full maxTokens budget
// is available — useful for the team-design JSON that Groq truncates.

import { z } from 'zod'

// Route BOTH tiers at NVIDIA for this probe: if the primary call fails, the
// fallback would otherwise silently answer from another provider.
process.env.LLM_PROVIDER = 'nvidia'
process.env.NVIDIA_DEFAULT_MODEL = 'nvidia/nemotron-3.5-super-vl-120b-a12b'
process.env.BLUEPRINT_MODEL = 'nvidia/nemotron-3.5-super-vl-120b-a12b'
process.env.FALLBACK_MODEL = 'nvidia/nemotron-3.5-super-vl-120b-a12b'

const { generate } = await import('../lib/org-audit/llm.ts')

const started = Date.now()
try {
  const result = await generate({
    tier: 'blueprint',
    system: 'You answer in one short sentence, plainly. No hype, no guarantees. Return JSON only.',
    user: 'In one sentence: what does it mean for a small services firm to operate as an AI-native organization?',
    schema: z.object({ answer: z.string().min(1).max(600) }),
    runId: 'nvidia-probe',
    label: 'nvidia-probe',
    maxTokens: 400,
  })
  const ms = Date.now() - started
  console.log(`model: ${result.model}`)
  console.log(`served by fallback tier: ${result.usedFallback}`)
  console.log(
    `latency: ${ms} ms | prompt tokens: ${result.promptTokens} | completion tokens: ${result.completionTokens} | cost: $${result.costUsd}`,
  )
  console.log(`reply: ${result.data.answer}`)
  if (result.usedFallback || !String(result.model).toLowerCase().includes('nemotron')) {
    console.log(`NOTE: not served by NVIDIA NIM (model ${result.model}). Check NVIDIA_API_KEY / model name.`)
    process.exit(1)
  }
} catch (error) {
  const code = error && typeof error === 'object' && 'code' in error ? String(error.code) : 'unknown'
  console.error(`probe failed (${code}): ${error instanceof Error ? error.message : String(error)}`)
  if (code === 'provider_missing') {
    console.error('NVIDIA_API_KEY is not loaded. Run with: node --env-file=.env.local scripts/nvidia-probe.mjs')
  }
  process.exit(1)
}
