// Failover behaviour of the model seam:
//   - a Groq daily-token-pool (TPD) 429 fails fast and escalates to the next
//     model in the chain instead of waiting out a window that never refills
//   - a repeated schema mismatch also escalates down the chain
// The provider is stubbed at fetch level; no network is touched.

import { test } from 'node:test'
import assert from 'node:assert/strict'
import { z } from 'zod'

// Point the cost ledger and any file caches at a throwaway location before
// the modules under test read their configuration. Extra Groq accounts are
// cleared so rotation tests control the key list themselves.
process.env.ORG_AUDIT_DATA_DIR = 'data-test-failover'
process.env.GROQ_API_KEY = 'test-key'
delete process.env.GROQ_API_KEY_2
delete process.env.GROQ_API_KEY_3

const { generate, resetRunBudget, GenerationError, __resetGroqBalancerForTests } = await import('../lib/org-audit/llm.ts')
const { MODEL_CHAIN } = await import('../lib/org-audit/config.ts')

const TinySchema = z.object({ ok: z.boolean() })

/**
 * Stub global fetch. `script` maps the nth request to a canned response;
 * every request is recorded so tests can assert the escalation order.
 */
function stubFetch(script) {
  const calls = []
  globalThis.fetch = async (_url, init) => {
    const payload = JSON.parse(init.body)
    const step = script[Math.min(calls.length, script.length - 1)]
    calls.push({ model: payload.model, ...step.record })
    return new Response(JSON.stringify(step.body), {
      status: step.status,
      headers: { 'Content-Type': 'application/json' },
    })
  }
  return calls
}

const okBody = (model) => ({
  model,
  choices: [{ message: { content: '{"ok":true}' }, finish_reason: 'stop' }],
  usage: { prompt_tokens: 10, completion_tokens: 5 },
})

test('a daily token pool 429 fails fast and the next chain model serves the call', async () => {
  __resetGroqBalancerForTests()
  resetRunBudget('test-tpd')
  const calls = stubFetch([
    {
      status: 429,
      body: {
        error: {
          message:
            'Rate limit reached for model `openai/gpt-oss-120b` on tokens per day (TPD): Limit 200000, Used 200000. Please try again in 32m',
        },
      },
      record: {},
    },
    { status: 200, body: okBody('openai/gpt-oss-20b'), record: {} },
  ])

  const startedAt = Date.now()
  const result = await generate({
    tier: 'blueprint',
    system: 'sys',
    user: 'usr',
    schema: TinySchema,
    runId: 'test-tpd',
  })
  const elapsedMs = Date.now() - startedAt

  assert.equal(result.data.ok, true)
  assert.equal(result.model, 'openai/gpt-oss-20b')
  // Fail-fast: no 15s/45s waits before escalating.
  assert.ok(elapsedMs < 5_000, `escalation took ${elapsedMs}ms; expected a fast failover`)
  assert.equal(calls.length, 2)
  assert.notEqual(calls[0].model, calls[1].model)
})

test('a daily pool exhaustion rotates to the next Groq account before changing model', async () => {
  __resetGroqBalancerForTests()
  resetRunBudget('test-rotate')
  process.env.GROQ_API_KEY_2 = 'test-key-2'
  const seen = []
  globalThis.fetch = async (_url, init) => {
    const auth = init.headers.Authorization
    const model = JSON.parse(init.body).model
    if (seen.length === 0) {
      seen.push({ auth, model })
      return new Response(
        JSON.stringify({
          error: {
            message:
              'Rate limit reached for model `openai/gpt-oss-120b` on tokens per day (TPD): Limit 200000, Used 200000. Please try again in 20m',
          },
        }),
        { status: 429, headers: { 'Content-Type': 'application/json' } },
      )
    }
    seen.push({ auth, model })
    return new Response(JSON.stringify(okBody(model)), {
      status: 200,
      headers: { 'Content-Type': 'application/json' },
    })
  }

  const result = await generate({
    tier: 'blueprint',
    system: 'sys',
    user: 'usr',
    schema: TinySchema,
    runId: 'test-rotate',
  })

  assert.equal(result.data.ok, true)
  assert.equal(seen.length, 2)
  // Same model, second account, no wasted waits between the two requests.
  assert.equal(seen[0].model, seen[1].model)
  assert.ok(seen[0].auth.includes('test-key'), 'first request uses the primary account')
  assert.ok(seen[1].auth.includes('test-key-2'), 'second request uses the alternate account')
  delete process.env.GROQ_API_KEY_2
})

test('three accounts round-robin so demand spreads instead of exhausting one first', async () => {
  __resetGroqBalancerForTests()
  resetRunBudget('test-rr')
  process.env.GROQ_API_KEY_2 = 'test-key-2'
  process.env.GROQ_API_KEY_3 = 'test-key-3'
  const authors = []
  globalThis.fetch = async (_url, init) => {
    const auth = init.headers.Authorization
    authors.push(auth)
    const model = JSON.parse(init.body).model
    return new Response(JSON.stringify(okBody(model)), {
      status: 200,
      headers: { 'Content-Type': 'application/json' },
    })
  }

  for (let i = 0; i < 3; i += 1) {
    await generate({
      tier: 'blueprint',
      system: 'sys',
      user: 'usr',
      schema: TinySchema,
      runId: `test-rr-${i}`,
    })
    resetRunBudget(`test-rr-${i}`)
  }

  const unique = new Set(authors)
  assert.equal(unique.size, 3, `expected all three accounts used, saw: ${[...unique].join(' | ')}`)
  assert.ok(authors[0].includes('test-key'), 'first call starts on account 1')
  assert.ok(authors[1].includes('test-key-2'), 'second call moves to account 2')
  assert.ok(authors[2].includes('test-key-3'), 'third call moves to account 3')

  delete process.env.GROQ_API_KEY_2
  delete process.env.GROQ_API_KEY_3
})

test('a cooled account is skipped until its cooldown elapses', async () => {
  __resetGroqBalancerForTests()
  resetRunBudget('test-cool')
  process.env.GROQ_API_KEY_2 = 'test-key-2'
  process.env.GROQ_API_KEY_3 = 'test-key-3'
  const authors = []
  globalThis.fetch = async (_url, init) => {
    const auth = init.headers.Authorization
    const model = JSON.parse(init.body).model
    authors.push(auth)
    if (auth.includes('test-key') && authors.length === 1) {
      return new Response(
        JSON.stringify({
          error: {
            message:
              'Rate limit reached for model `openai/gpt-oss-120b` on tokens per day (TPD): Limit 200000, Used 200000. Please try again in 32m',
          },
        }),
        { status: 429, headers: { 'Content-Type': 'application/json' } },
      )
    }
    return new Response(JSON.stringify(okBody(model)), {
      status: 200,
      headers: { 'Content-Type': 'application/json' },
    })
  }

  // First call: account 1 is exhausted -> rotates to account 2, account 1 cools.
  await generate({
    tier: 'blueprint',
    system: 'sys',
    user: 'usr',
    schema: TinySchema,
    runId: 'test-cool',
  })
  resetRunBudget('test-cool')

  // Second call: account 1 is still cooling, so it must not be the first pick.
  await generate({
    tier: 'blueprint',
    system: 'sys',
    user: 'usr',
    schema: TinySchema,
    runId: 'test-cool-2',
  })

  // The last request belongs to the second call and must not come from the
  // cooled account 1.
  const last = authors[authors.length - 1]
  assert.ok(!last.endsWith('test-key'), 'cooled account 1 is skipped on the next call')

  delete process.env.GROQ_API_KEY_2
  delete process.env.GROQ_API_KEY_3
})

test('an output reservation above the model OTPM limit is shrunk and retried on the same model', async () => {
  resetRunBudget('test-otpm')
  let requested = 0
  let sawShrunkRequest = false
  const calls = []
  globalThis.fetch = async (_url, init) => {
    const payload = JSON.parse(init.body)
    calls.push(payload.model)
    if (calls.length === 1) {
      requested = payload.max_completion_tokens
      return new Response(
        JSON.stringify({
          error: {
            message:
              'Rate limit reached for model `qwen/qwen3.8-27b` on output tokens per minute (OTPM): Limit 1000, Requested 2000. reduce max_tokens',
          },
        }),
        { status: 429, headers: { 'Content-Type': 'application/json' } },
      )
    }
    sawShrunkRequest = payload.max_completion_tokens < requested
    return new Response(JSON.stringify(okBody('qwen/qwen3.8-27b')), {
      status: 200,
      headers: { 'Content-Type': 'application/json' },
    })
  }

  const startedAt = Date.now()
  const result = await generate({
    tier: 'blueprint',
    system: 'sys',
    user: 'usr',
    schema: TinySchema,
    runId: 'test-otpm',
    maxTokens: 2000,
  })
  const elapsedMs = Date.now() - startedAt

  assert.equal(result.data.ok, true)
  assert.ok(sawShrunkRequest, 'the retry should carry a shrunk output reservation')
  // No 10s/25s waits: the fixed request goes out immediately.
  assert.ok(elapsedMs < 3_000, `OTPM retry took ${elapsedMs}ms; expected an immediate retry`)
  assert.equal(calls.length, 2)
  assert.equal(calls[0], calls[1])
})

test('a repeated schema mismatch escalates down the chain instead of stopping', async () => {
  resetRunBudget('test-schema')
  const badBody = (model) => ({
    model,
    choices: [{ message: { content: 'not json at all' }, finish_reason: 'stop' }],
    usage: { prompt_tokens: 10, completion_tokens: 5 },
  })
  const chainModels = ['openai/gpt-oss-120b', ...MODEL_CHAIN, 'openai/gpt-oss-120b']
  const uniqueModels = [...new Set(chainModels)]
  const calls = stubFetch(
    uniqueModels.map((model) => ({ status: 200, body: badBody(model), record: {} })),
  )

  await assert.rejects(
    generate({
      tier: 'blueprint',
      system: 'sys',
      user: 'usr',
      schema: TinySchema,
      runId: 'test-schema',
    }),
    (error) => error instanceof GenerationError && error.code === 'schema_mismatch',
  )

  // Every untried chain model got one shot (plus one repair retry on the
  // first model), then the error surfaced.
  const requested = new Set(calls.map((call) => call.model))
  assert.ok(
    requested.size >= 2,
    `expected escalation across models, only saw: ${[...requested].join(', ')}`,
  )
})

test('the Groq chain lists models that differ from the primary', () => {
  assert.ok(Array.isArray(MODEL_CHAIN))
  if (process.env.LLM_PROVIDER === undefined || process.env.LLM_PROVIDER === 'groq') {
    assert.ok(MODEL_CHAIN.length >= 2, 'the Groq chain should offer real failover depth')
    assert.ok(MODEL_CHAIN.every((slug) => typeof slug === 'string' && slug.length > 0))
  }
})
