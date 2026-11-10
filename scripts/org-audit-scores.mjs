// Step-5 sample runner: research + extraction + scoring for real domains.
// Usage:  node scripts/org-audit-scores.mjs https://a.com https://b.com https://c.com
//
// Loads .env.local for keys (server-side only, never printed), runs the real
// engine up to the scoring stage (no blueprint), and prints scores, the
// questions that would be asked, and the cost/model per call.

import { readFileSync } from 'node:fs'
import { fileURLToPath } from 'node:url'

// 1. Load env BEFORE any engine module is imported (they read env at load time).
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

const { createRun, newRunId, getRun } = await import('../lib/org-audit/store.ts')
const { runResearchStage, runQuestionsStage, deriveWorkflowSeeds } = await import('../lib/org-audit/pipeline.ts')
const { deriveInputs, computeScores, buildWorkflows } = await import('../lib/org-audit/scoring.ts')
const { sensitivityScale, answerOf } = await import('../lib/org-audit/questions.ts')
const { entriesForRun, spendForRun } = await import('../lib/org-audit/cost.ts')

const config = JSON.parse(
  readFileSync(fileURLToPath(new URL('../lib/org-audit/scoring-config.json', import.meta.url)), 'utf8'),
)

const domains = process.argv.slice(2).filter((arg) => !arg.startsWith('--'))
const withAnswers = process.argv.includes('--answers') || !process.argv.includes('--no-answers')
if (domains.length === 0) {
  console.error('Pass one or more domains, e.g. node scripts/org-audit-scores.mjs https://example.com')
  process.exit(1)
}

// Representative answers, clearly labelled as simulated, so the full scoring
// path (workflow seeds, hours formula, team signals) is exercised too.
const REPRESENTATIVE_ANSWERS = [
  { questionId: 'q-team_size', key: 'team_size', value: '6-15', skipped: false },
  { questionId: 'q-top_workflows', key: 'top_workflows', value: 'proposals,client_onboarding,reporting,inbound', skipped: false },
  { questionId: 'q-workflow_hours', key: 'workflow_hours', value: '15-30', skipped: false },
  { questionId: 'q-tools', key: 'tools', value: 'email,docs,project_mgmt', skipped: false },
  { questionId: 'q-knowledge_home', key: 'knowledge_home', value: 'mixture', skipped: false },
  { questionId: 'q-data_sensitivity', key: 'data_sensitivity', value: 'medium', skipped: false },
  { questionId: 'q-ai_use', key: 'ai_use', value: 'informal', skipped: false },
]

const reports = []

for (const domainArg of domains) {
  const started = Date.now()
  const runId = newRunId()
  await createRun({ id: runId, domain: domainArg, email: 'sample@example.com', consent: true })

  console.log(`\n=== ${domainArg} ===`)
  try {
    const { research, findingSet } = await runResearchStage(runId)
    await runQuestionsStage(runId, findingSet, [])

    const run = await getRun(runId)
    const scorePass = (answers) => {
      const workflowSeeds = deriveWorkflowSeeds(findingSet, answers)
      const baseInputs = deriveInputs(findingSet, answers, {
        dataSensitivity: sensitivityScale(answerOf(answers, 'data_sensitivity')),
        reviewCapacity: Boolean(answerOf(answers, 'bottleneck') || answerOf(answers, 'team_size')),
        aiUseDescribed: Boolean(answerOf(answers, 'ai_use')),
        policiesPresent: Boolean(answerOf(answers, 'knowledge_home')),
      })
      const workflows = buildWorkflows(workflowSeeds, config)
      const scores = computeScores(
        {
          ...baseInputs,
          workflowSeeds,
          evidenceById: Object.fromEntries(findingSet.findings.map((f) => [f.id, f.evidence])),
        },
        config,
        workflows,
      )
      return { workflows, scores }
    }

    const { workflows, scores } = scorePass(run.answers)
    const withRep = withAnswers ? scorePass(REPRESENTATIVE_ANSWERS) : null

    const calls = await entriesForRun(runId)
    const spend = await spendForRun(runId)
    const seconds = ((Date.now() - started) / 1000).toFixed(1)

    console.log(`pages read: ${research.pages.length} | searches: ${research.searches.length} | findings: ${findingSet.findings.length} | questions that would be asked: ${run.questions.length} | ${seconds}s`)
    if (research.degraded?.length) console.log(`degraded: ${research.degraded.join('; ')}`)
    console.log(`summary: ${findingSet.summary}`)
    console.log(`OVERALL: ${scores.overall}/100${scores.preliminary ? ' (preliminary)' : ''}`)
    for (const dimension of scores.dimensions) {
      console.log(`  ${dimension.label}: ${dimension.score} (inferred share ${Math.round(dimension.inferredShare * 100)}%)`)
    }
    for (const workflow of workflows) {
      console.log(`  workflow: ${workflow.name} -> ${workflow.classification} (${workflow.automationPotential})`)
    }
    if (withRep) {
      console.log(`WITH REPRESENTATIVE ANSWERS -> OVERALL: ${withRep.scores.overall}/100${withRep.scores.preliminary ? ' (preliminary)' : ''}`)
      for (const dimension of withRep.scores.dimensions) {
        console.log(`  ${dimension.label}: ${dimension.score}`)
      }
      for (const workflow of withRep.workflows) {
        const hours = workflow.estimatedHoursSavedPerWeek !== null ? ` ~${workflow.estimatedHoursSavedPerWeek} hrs/wk back` : ''
        console.log(`  workflow: ${workflow.name} -> ${workflow.classification} (${workflow.automationPotential})${hours}`)
      }
    }
    console.log(`questions: ${run.questions.map((q) => q.key + (q.guess ? `~${q.guess}` : '')).join(', ') || 'none'}`)
    console.log(`cost: $${spend.toFixed(5)} across ${calls.length} model call(s)`)
    for (const call of calls) {
      console.log(`  ${call.tier} -> ${call.model} | ${call.promptTokens}+${call.completionTokens} tok | $${call.costUsd.toFixed(6)}`)
    }

    reports.push({
      domain: run.domain,
      overall: scores.overall,
      preliminary: scores.preliminary,
      dimensions: Object.fromEntries(scores.dimensions.map((d) => [d.key, d.score])),
      ...(withRep
        ? {
            withRepresentativeAnswers: {
              overall: withRep.scores.overall,
              dimensions: Object.fromEntries(withRep.scores.dimensions.map((d) => [d.key, d.score])),
              workflows: withRep.workflows.map((w) => `${w.name} (${w.classification}, ${w.automationPotential})`),
            },
          }
        : {}),
      pages: research.pages.length,
      findings: findingSet.findings.length,
      questions: run.questions.length,
      workflows: workflows.map((w) => `${w.name} (${w.classification}, ${w.automationPotential})`),
      costUsd: spend,
      models: [...new Set(calls.map((call) => call.model))],
      seconds: Number(seconds),
    })
  } catch (error) {
    console.error(`FAILED: ${error instanceof Error ? error.message : error}`)
    reports.push({ domain: domainArg, error: error instanceof Error ? error.message : String(error) })
  }
}

console.log('\n=== JSON REPORT ===')
console.log(JSON.stringify(reports, null, 2))
