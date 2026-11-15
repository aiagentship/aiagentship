// Orchestration for one audit run.
//
// research -> extract -> gap questions -> (after answers) blueprint
// Every stage updates the run's status so the flow page can show live progress,
// and every stage is individually allowed to fail into a partial result.

import { createAgentDecider } from './agent.ts'
import { runResearch, emptyBundle } from './research.ts'
import { runExtraction } from './extract.ts'
import { buildQuestions, normaliseAnswers, answerOf, sensitivityScale, answerList } from './questions.ts'
import { deriveInputs, buildWorkflows, type WorkflowSeed } from './scoring.ts'
import { buildBlueprint } from './blueprint.ts'
import { createWebAccess, type WebAccess } from './web-access.ts'
import { getCachedFindings, getCachedResearch, setCachedFindings, setCachedResearch } from './cache.ts'
import { CostCapExceededError } from './cost.ts'
import { SCORING, LIMITS } from './config.ts'
import { addRunWarning, getAnswers, getEvidence, getRun, saveAnswers, saveEvidence, saveResult, updateRun } from './store.ts'
import type { Answer, FindingSet, OrgAuditRun, ResearchBundle, RunStatus } from './types.ts'

const progress = async (runId: string, status: RunStatus): Promise<void> => {
  await updateRun(runId, { status })
}

/* ------------------------------------------------------------------ */
/* Stage 1: research + extraction                                      */
/* ------------------------------------------------------------------ */

export async function runResearchStage(
  runId: string,
  web: WebAccess = createWebAccess(),
): Promise<{ research: ResearchBundle; findingSet: FindingSet; warnings: string[] }> {
  const run = await getRun(runId)
  if (!run) throw new Error('run_not_found')

  const warnings: string[] = []
  let research: ResearchBundle
  let researchFromCache = false

  const cached = await getCachedResearch(run.domain)
  if (cached && cached.pages.length) {
    research = cached
    researchFromCache = true
    await progress(runId, {
      stage: 'researching',
      message: 'Using recent findings for this domain',
      progress: 40,
    })
  } else {
    try {
      research = await runResearch({
        domain: run.domain,
        web,
        runId,
        onProgress: (status) => progress(runId, status),
        decide: createAgentDecider({ runId, domain: run.domain, origin: `https://${run.domain}` }),
        deadlineMs: 65_000,
      })
      if (research.pages.length || research.searches.length) {
        await setCachedResearch(research)
      }
    } catch (error) {
      if (error instanceof CostCapExceededError) {
        warnings.push(error.message)
        research = emptyBundle(run.domain, error.message)
      } else {
        warnings.push('We could not finish reading your site.')
        research = emptyBundle(run.domain, 'research_failed')
      }
    }
  }

  if (research.degraded?.length) {
    warnings.push(...research.degraded.map((entry) => `Research note: ${entry}`))
  }

  await progress(runId, {
    stage: 'extracting',
    message: 'Mapping your workflows',
    progress: 80,
  })

  let findingSet: FindingSet | null = null
  // A cached research bundle pairs with a cached extraction written at the
  // same time: reuse it and skip the extraction call entirely.
  if (researchFromCache) {
    findingSet = await getCachedFindings(run.domain)
    if (findingSet) {
      console.error(`[org-audit] ${runId}: reusing cached findings for ${run.domain}`)
    }
  }
  if (!findingSet) {
    try {
      const extracted = await runExtraction(runId, research)
      if (extracted) {
        findingSet = extracted.findings
        if (findingSet.findings.length) {
          await setCachedFindings(run.domain, findingSet)
        }
      }
    } catch (error) {
      if (error instanceof CostCapExceededError) warnings.push(error.message)
      else warnings.push('We could not structure the findings this time.')
    }
  }

  if (!findingSet) {
    // Build a minimal findingSet from whatever we did manage to read, so the
    // blueprint still has industry context instead of a blank slate.
    const pageTitles = research.pages
      .map((p) => p.title || p.url)
      .filter(Boolean)
      .slice(0, 8)
    const pageSnippets = research.pages
      .map((p) => (p.text || '').slice(0, 200).trim())
      .filter(Boolean)
      .slice(0, 4)
    findingSet = {
      domain: research.domain,
      summary:
        research.pages.length > 0
          ? `${run.domain} is a business whose public site we could only partially read (${research.pages.length} pages). ` +
            `Page titles seen: ${pageTitles.join(', ') || 'none'}. ` +
            `Your answers below will carry most of the blueprint.`
          : `We were not able to read ${run.domain} directly, so your answers will carry the blueprint. ` +
            `If the site is reachable, try again in a few minutes.`,
      findings: research.pages.length
        ? [
            {
              id: 'f-homepage',
              group: 'company' as const,
              label: 'Company',
              value: pageSnippets[0] || run.domain,
              editable: true,
              evidence: {
                value: pageSnippets[0] || run.domain,
                source_url: research.pages[0]?.url || `https://${run.domain}`,
                source_type: 'website' as const,
                confidence: 'low' as const,
                label: 'Company',
              },
            },
          ]
        : [],
    }
  }

  await saveEvidence(runId, { research, findings: findingSet! })
  await updateRun(runId, { research, findings: findingSet! })
  if (warnings.length) await addRunWarning(runId, warnings[0])

  return { research, findingSet: findingSet!, warnings }
}

/* ------------------------------------------------------------------ */
/* Stage 2: gap questions                                              */
/* ------------------------------------------------------------------ */

export async function runQuestionsStage(
  runId: string,
  findingSet: FindingSet,
  existingAnswers: Answer[],
): Promise<void> {
  const questions = buildQuestions(findingSet, existingAnswers, { maxQuestions: LIMITS.maxQuestions })
  await updateRun(runId, {
    questions,
    answers: existingAnswers,
    status: {
      stage: 'questions_ready',
      message: 'A few questions before your blueprint',
      progress: 90,
    },
  })
}

/** Record submitted answers and mark the run ready for the blueprint. */
export async function runAnswersStage(
  runId: string,
  submitted: Record<string, unknown>,
): Promise<Answer[]> {
  const run = await getRun(runId)
  if (!run) throw new Error('run_not_found')
  const answers = normaliseAnswers(run.questions, submitted)
  await saveAnswers(runId, { questions: run.questions, answers })
  await updateRun(runId, {
    answers,
    status: { stage: 'answered', message: 'Building your blueprint', progress: 92 },
  })
  return answers
}

/* ------------------------------------------------------------------ */
/* Stage 3: blueprint                                                  */
/* ------------------------------------------------------------------ */

/** Derive workflow seeds from findings + answers. Deterministic code. */
export function deriveWorkflowSeeds(
  findingSet: FindingSet,
  answers: Answer[],
): WorkflowSeed[] {
  const seeds: WorkflowSeed[] = []
  const seen = new Set<string>()

  // Workflows the extraction observed.
  const workflowFindings = findingSet.findings.filter(
    (finding) => finding.group === 'offers' || finding.group === 'company',
  )
  for (const finding of workflowFindings) {
    const name = finding.value.trim()
    // Real workflow names are short noun phrases; long sentences are taglines
    // or about-copy that happen to contain a workflow word.
    if (name.length < 4 || name.length > 100 || seen.has(name.toLowerCase())) continue
    if (!/process|onboard|report|proposal|review|triage|deliver|invoice|schedul|support|research|draft|content|quality|follow/i.test(name)) continue
    seen.add(name.toLowerCase())
    seeds.push({
      id: `wf-${finding.id}`,
      name: name.slice(0, 140),
      repeatability: 0.7,
      documentation: 0.5,
      weeklyHours: null,
      dataSensitivity: 2,
      toolAccess: 0.5,
      evidenceRefs: [finding.id],
    })
    if (seeds.length >= SCORING.workflow.maxTracked) break
  }

  // Workflows the visitor picked.
  const chosen = answerList(answers, 'top_workflows')
  const labelMap: Record<string, string> = {
    proposals: 'Writing proposals and estimates',
    client_onboarding: 'Client onboarding',
    delivery: 'Delivering the work',
    reporting: 'Reporting and client updates',
    inbound: 'Answering new enquiries',
    scheduling: 'Scheduling and coordination',
    admin: 'Admin and paperwork',
    marketing: 'Content and marketing',
    billing: 'Invoicing and follow-up',
    quality: 'Review and quality checks',
  }
  for (const key of chosen) {
    const name = labelMap[key] ?? key
    if (seen.has(name.toLowerCase())) continue
    seen.add(name.toLowerCase())
    seeds.push({
      id: `wf-${key}`,
      name,
      repeatability: 0.75,
      documentation: 0.5,
      weeklyHours: null,
      dataSensitivity: 2,
      toolAccess: 0.6,
      evidenceRefs: ['answer-top_workflows'],
    })
    if (seeds.length >= SCORING.workflow.maxTracked) break
  }

  // Sensitivity and hours scale every seed.
  const sensitivity = sensitivityScale(answerOf(answers, 'data_sensitivity'))
  const hoursBand = answerOf(answers, 'workflow_hours')
  const bandHours: Record<string, number> = {
    '0-5': 3,
    '5-15': 10,
    '15-30': 22,
    '30-60': 45,
    '60+': 75,
  }
  const totalHours = hoursBand ? bandHours[hoursBand] ?? null : null
  const perWorkflow = totalHours && seeds.length ? Math.round((totalHours / seeds.length) * 10) / 10 : null

  return seeds.map((seed) => ({
    ...seed,
    dataSensitivity: sensitivity,
    weeklyHours: perWorkflow,
    toolAccess: answerList(answers, 'tools').length ? 0.7 : 0.4,
  }))
}

export async function runBlueprintStage(runId: string): Promise<{ partial: boolean; warnings: string[] }> {
  const run = await getRun(runId)
  if (!run) throw new Error('run_not_found')

  const evidence = await getEvidence(runId)
  const answerRow = await getAnswers(runId)
  const findingSet = evidence?.findings ?? {
    domain: run.domain,
    summary: '',
    findings: [],
  }
  const answers = answerRow?.answers ?? run.answers
  const research = evidence?.research ?? emptyBundle(run.domain, 'no_research')

  await progress(runId, {
    stage: 'blueprinting',
    message: 'Designing your agent team',
    progress: 94,
  })

  const workflowSeeds = deriveWorkflowSeeds(findingSet, answers)
  const baseInputs = deriveInputs(findingSet, answers, {
    dataSensitivity: sensitivityScale(answerOf(answers, 'data_sensitivity')),
    reviewCapacity: Boolean(answerOf(answers, 'bottleneck') || answerOf(answers, 'team_size')),
    aiUseDescribed: Boolean(answerOf(answers, 'ai_use')),
    policiesPresent: Boolean(answerOf(answers, 'knowledge_home')),
  })

  const warnings: string[] = [...run.warnings]
  let partial = false

  try {
    const outcome = await buildBlueprint({
      runId,
      domain: run.domain,
      research,
      findingSet,
      answers,
      workflowSeeds,
      calibration: run.calibration,
      scoreInputs: {
        ...baseInputs,
        workflowSeeds,
        evidenceById: Object.fromEntries(findingSet.findings.map((finding) => [finding.id, finding.evidence])),
      },
      ...(run.warnings.length ? { partial: true, warnings: run.warnings } : {}),
    })

    const blueprint = outcome.blueprint
    partial = Boolean(blueprint.partial)

    await saveResult({
      runId,
      domain: run.domain,
      email: run.email,
      blueprint,
      createdAt: new Date().toISOString(),
      confirmedAt: null,
    })

    await updateRun(runId, {
      blueprint,
      costUsd: Math.round((run.costUsd + (blueprint.costUsd ?? 0)) * 1e6) / 1e6,
      modelsUsed: outcome.modelsUsed,
      status: { stage: 'complete', message: 'Your blueprint is ready', progress: 100 },
      ...(warnings.length ? { warnings } : {}),
    })

    return { partial, warnings }
  } catch (error) {
    if (error instanceof CostCapExceededError) {
      warnings.push(error.message)
    } else {
      warnings.push('We hit a problem building the blueprint, so it may be shorter than usual.')
    }
    partial = true

    // Graceful partial: still produce something from the scores alone.
    try {
      const outcome = await buildBlueprint({
        runId,
        domain: run.domain,
        research,
        findingSet,
        answers,
        workflowSeeds,
        calibration: run.calibration,
        scoreInputs: {
          ...baseInputs,
          workflowSeeds,
          evidenceById: Object.fromEntries(findingSet.findings.map((finding) => [finding.id, finding.evidence])),
        },
        partial: true,
        warnings,
      })
      await saveResult({
        runId,
        domain: run.domain,
        email: run.email,
        blueprint: outcome.blueprint,
        createdAt: new Date().toISOString(),
        confirmedAt: null,
      })
      await updateRun(runId, {
        blueprint: outcome.blueprint,
        modelsUsed: outcome.modelsUsed,
        status: { stage: 'complete', message: 'Your blueprint is ready', progress: 100 },
        warnings,
      })
    } catch {
      await updateRun(runId, {
        status: { stage: 'failed', message: 'Something went wrong. Please try again.', progress: 100 },
        warnings,
      })
    }
    return { partial, warnings }
  }
}

/* ------------------------------------------------------------------ */
/* Full synchronous run (used by tests and the start route)            */
/* ------------------------------------------------------------------ */

export async function runAllStages(runId: string): Promise<OrgAuditRun | null> {
  await runResearchStage(runId)
  const run = await getRun(runId)
  if (!run || !run.findings) return null
  await runQuestionsStage(runId, run.findings, run.answers)
  return getRun(runId)
}
