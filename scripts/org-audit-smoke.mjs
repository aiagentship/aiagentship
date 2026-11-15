// Production smoke test for the AI-Native Org Audit.
// Usage: node scripts/org-audit-smoke.mjs [domain] [email]
const base = 'https://aiagentship.com'
const domain = process.argv[2] || 'stripe.com'
const email = process.argv[3] || `smoke+${Date.now()}@example.com`

const post = async (path, body) => {
  const res = await fetch(base + path, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(body),
  })
  if (!res.ok) throw new Error(`${path} -> ${res.status}: ${(await res.text()).slice(0, 200)}`)
  return res
}

/** Read an SSE stream, collecting `data:` payloads until it ends. */
async function readSse(res) {
  const reader = res.body.getReader()
  const decoder = new TextDecoder()
  let buffer = ''
  const events = []
  while (true) {
    const { done, value } = await reader.read()
    if (done) break
    buffer += decoder.decode(value, { stream: true })
    let index
    while ((index = buffer.indexOf('\n\n')) >= 0) {
      const chunk = buffer.slice(0, index)
      buffer = buffer.slice(index + 2)
      for (const line of chunk.split('\n')) {
        if (line.startsWith('data:')) events.push(line.slice(5).trim())
      }
    }
  }
  return events
}

const t0 = Date.now()
const log = (msg) => console.log(`[${Math.round((Date.now() - t0) / 1000)}s] ${msg}`)

// 1. create
const createRes = await (await post('/api/org-audit/create', { domain, email, consent: true, startedAt: Date.now() - 5000 })).json()
log(`created run ${createRes.runId} for ${createRes.domain}`)

// 2. start (research + questions)
const startEvents = await readSse(await post('/api/org-audit/start', { runId: createRes.runId }))
const last = startEvents[startEvents.length - 1]
const parsed = JSON.parse(last)
if (!parsed.questions) throw new Error(`start did not yield questions: ${last.slice(0, 200)}`)
log(`got ${parsed.questions.length} questions: ${parsed.questions.map((q) => q.key).join(', ')}`)

// 3. answers
const submitted = {}
for (const q of parsed.questions) {
  if (q.options && q.options.length) submitted[q.key] = q.options[0].value
  else submitted[q.key] = 'Manual follow-ups take too long and reporting eats whole days'
}
const answersEvents = await readSse(await post('/api/org-audit/answers', { runId: createRes.runId, answers: submitted }))
const doneEvent = answersEvents.find((event) => event.includes('"resultId"') || event.includes('done'))
log(`answers stream events: ${answersEvents.length}, last: ${(answersEvents[answersEvents.length - 1] || '').slice(0, 120)}`)

const resultMatch = (answersEvents[answersEvents.length - 1] || '').match(/"resultId":"([^"]+)"/)
if (!resultMatch) throw new Error('no resultId in answers stream (pipeline likely stalled)')
log(`result id: ${resultMatch[1]}`)

// 4. result
const resultRes = await fetch(`${base}/api/org-audit/result?id=${resultMatch[1]}`)
if (!resultRes.ok) throw new Error(`result fetch ${resultRes.status}`)
const result = await resultRes.json()
const blueprint = result.blueprint ?? result
const agents = blueprint?.team?.agents ?? []
log(`agents: ${agents.map((a) => `${a.name} (${a.id})`).join(' | ') || 'NONE'}`)
log(`mermaid head: ${(blueprint?.team?.team_map_mermaid || '').split('\n').slice(0, 4).join(' / ')}`)
log(`brain cards: ${(blueprint?.brainPreview ?? blueprint?.brainCards ?? []).length}`)
log(`recipes: ${(blueprint?.automationRecipes ?? []).length}`)
log(`executive summary starts: ${(blueprint?.executiveSummary || '').slice(0, 160)}`)
log(`done in ${Math.round((Date.now() - t0) / 1000)}s`)
