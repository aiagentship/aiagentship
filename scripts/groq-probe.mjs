// Tiny Groq availability probe: one 32-token call per candidate model.
// Diagnostic only, through the app's configured key; never prints it.
// Run with: node --env-file=.env.local scripts/groq-probe.mjs

const key = process.env.GROQ_API_KEY
if (!key) throw new Error('GROQ_API_KEY missing')
const candidates = [
  'openai/gpt-oss-120b',
  'openai/gpt-oss-20b',
  'llama-3.3-70b-versatile',
  'llama-3.1-8b-instant',
  'qwen/qwen3-32b',
]

for (const model of candidates) {
  try {
    const res = await fetch('https://api.groq.com/openai/v1/chat/completions', {
      method: 'POST',
      headers: { Authorization: `Bearer ${key}`, 'Content-Type': 'application/json' },
      body: JSON.stringify({
        model,
        messages: [{ role: 'user', content: 'Reply with exactly: {"ok":true}' }],
        max_completion_tokens: 32,
      }),
      signal: AbortSignal.timeout(20_000),
    })
    const body = await res.json().catch(() => null)
    if (res.ok && body?.choices?.[0]?.message?.content) {
      console.log(`OK       ${model} -> ${String(body.choices[0].message.content).slice(0, 40)}`)
    } else {
      console.log(`FAIL     ${model} -> ${res.status} ${String(body?.error?.message || '').slice(0, 90)}`)
    }
  } catch (error) {
    console.log(`ERROR    ${model} -> ${error instanceof Error ? error.message : String(error)}`)
  }
}
