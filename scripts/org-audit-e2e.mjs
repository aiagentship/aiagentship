// End-to-end check of the whole engine: research -> questions -> answers -> blueprint -> result.
// Usage:  node scripts/org-audit-e2e.mjs example.com
// Loads .env.local for keys (server-side only, never printed).
import { readFileSync } from 'node:fs'
import { fileURLToPath } from 'node:url'

const envPath = fileURLToPath(new URL('../.env.local', import.meta.url))
try {
  for (const line of readFileSync(envPath, 'utf8').split(/\r?\n/)) {
    const match = /^([A-Za-z_][A-Za-z0-9_]*)=(.*)$/.exec(line.trim())
    if (match && process.env[match[1]] === undefined) process.env[match[1]] = match[2]
  }
} catch {
  console.error('Could not read .env.local')
}
process.env.ORG_AUDIT_DATA_DIR ||= fileURLToPath(new URL('../data', import.meta.url))
process.env.ORG_AUDIT_RATE_LIMIT_DISABLED ||= '1'

const { createRun, newRunId, getRun, resultIdFor, getResult } = await import('../lib/org-audit/store.ts')
const { runResearchStage, runQuestionsStage, runAnswersStage, runBlueprintStage } = await import(
  '../lib/org-audit/pipeline.ts'
)
const { entriesForRun, spendForRun } = await import('../lib/org-audit/cost.ts')
const { resultPayload } = await import('../lib/org-audit/serialize.ts')

const domain = process.argv[2]
if (!domain) {
  console.error('Pass a domain, e.g. node scripts/_debug-e2e.mjs ramotion.com')
  process.exit(1)
}

const started = Date.now()
const runId = newRunId()
await createRun({ id: runId, domain, email: 'e2e@example.com', consent: true })
console.log(`run ${runId} | ${domain}`)

const t0 = Date.now()
const { research, findingSet } = await runResearchStage(runId)
console.log(
  `research: ${((Date.now() - t0) / 1000).toFixed(1)}s | pages ${research.pages.length} | searches ${research.searches.length} | findings ${findingSet.findings.length}` +
    (research.degraded?.length ? ` | degraded: ${research.degraded.join('; ')}` : ''),
)

await runQuestionsStage(runId, findingSet, [])
let run = await getRun(runId)
console.log(`questions: ${run.questions.map((q) => q.key).join(', ') || 'none'}`)

// Simulated visitor answers (representative, not real user input).
const submitted = {
  team_size: '6-15',
  top_workflows: 'proposals,client_onboarding,reporting,inbound',
  workflow_hours: '15-30',
  tools: 'email,docs,project_mgmt',
  knowledge_home: 'mixture',
  data_sensitivity: 'medium',
  ai_use: 'informal',
}
await runAnswersStage(runId, submitted)

const t1 = Date.now()
const { partial, warnings } = await runBlueprintStage(runId)
console.log(`blueprint: ${((Date.now() - t1) / 1000).toFixed(1)}s | partial=${partial}${warnings.length ? ` | warnings: ${warnings.join('; ')}` : ''}`)

run = await getRun(runId)
const bp = run.blueprint
if (!bp) {
  console.error('NO BLUEPRINT PRODUCED')
  process.exit(1)
}

console.log(`\n--- executive summary ---\n${bp.executiveSummary}`)
console.log(`\nscores: overall ${bp.scores.overall}/100${bp.scores.preliminary ? ' (preliminary)' : ''}`)
for (const d of bp.scores.dimensions) console.log(`  ${d.label}: ${d.score}`)
console.log(`workflows: ${bp.workflows.map((w) => `${w.name} [${w.classification}/${w.automationPotential}]`).join(' | ')}`)
console.log(`brain map: ${bp.workflowBrainMap.map((e) => `${e.name}:${e.exists}`).join(' | ')}`)
console.log(`brain cards: ${bp.brainCards.length} (${bp.brainCards.filter((c) => c.status === 'needs_input').length} needs_input)`)
for (const c of bp.brainCards) console.log(`  - ${c.title} [${c.status}, ${c.confidence}, src ${c.sources.length}]`)

console.log(`\nteam: ${bp.team.agents.length} agents`)
for (const a of bp.team.agents) {
  console.log(`  - ${a.id} "${a.name}" autonomy=${a.autonomy_level} refs=${a.evidence_refs.length} gate="${a.human_review_gate.slice(0, 60)}"`)
}
console.log(`  lead count: ${bp.team.agents.filter((a) => a.id.includes('lead') || a.id.includes('orchestrat')).length}`)
console.log(`  mermaid chars: ${bp.team.team_map_mermaid.length} | access rules ${bp.team.shared_brain_access_rules.length} | build order ${bp.team.build_order.length} | top3 ${bp.team.top_three.length}`)
console.log(`  escalation: ${bp.team.escalation_path.slice(0, 120)}`)

console.log(`\nroadmap:`)
for (const p of bp.roadmap) console.log(`  ${p.phase}d: ${p.title} | goals ${p.goals.length} | agents ${p.agents.length}`)
console.log(`risks: ${bp.risksAndGuardrails.length} | what we need: ${bp.whatWeNeedFromYou.length}`)
console.log(`next step: ${bp.nextStep.text.slice(0, 140)}`)
console.log(`booking has run id: ${bp.nextStep.bookingUrl.includes(runId)}`)

const calls = await entriesForRun(runId)
const spend = await spendForRun(runId)
console.log(`\nmodel calls: ${calls.length} | total $${spend.toFixed(5)} | wall ${((Date.now() - started) / 1000).toFixed(1)}s`)
for (const c of calls) console.log(`  ${c.tier} -> ${c.model} | ${c.promptTokens}+${c.completionTokens} tok | $${c.costUsd.toFixed(6)}`)

const payload = await resultPayload(resultIdFor(runId))
console.log(`result payload: ${payload ? `ok (preview=${Boolean(payload.preview)}...)` : 'MISSING'}`)
