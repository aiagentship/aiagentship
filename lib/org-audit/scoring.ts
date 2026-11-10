// Deterministic scoring for the AI-Native Org Audit.
//
// Scores are computed here in code, never by the LLM. The formula lives in
// scoring-config.json; callers pass it in so this module stays free of the JSON
// import and can be unit-tested directly under `node --test`.
//
// Every signal carries an evidence source. Inferred evidence is weighted lower
// through the reliability multipliers in the config.

import type {
  Answer,
  Evidence,
  Finding,
  FindingSet,
  Scores,
  ScoreBreakdown,
  ScoreKey,
  Workflow,
  WorkflowClass,
} from './types.ts'

/* ------------------------------------------------------------------ */
/* Config shape (subset of scoring-config.json that this module uses)  */
/* ------------------------------------------------------------------ */

export type ScoringConfig = {
  reliability: {
    sourceType: Record<string, number>
    confidence: Record<string, number>
  }
  dimensions: Record<
    string,
    {
      label: string
      explanation: string
      signals: Record<string, { weight: number; value?: number; valueFrom?: string }>
    }
  >
  overallWeights: Record<string, number | string>
  preliminaryThreshold: number
  workflow: {
    automationPotential: Record<string, number>
    hoursFactorCap: number
    classification: { runThreshold: number; assistThreshold: number; $comment?: string }
    hoursSavedAssumption: Record<string, number | string>
    maxTracked: number
  }
}

/* ------------------------------------------------------------------ */
/* Inputs                                                              */
/* ------------------------------------------------------------------ */

export type WorkflowSeed = {
  id: string
  name: string
  /** 0-1 from research or the visitor. */
  repeatability: number
  documentation: number
  weeklyHours: number | null
  /** 0-5 scale, higher = more sensitive. */
  dataSensitivity: number
  /** 0-1 how reachable the tools an agent would need are. */
  toolAccess: number
  evidenceRefs: string[]
}

export type ScoreInputs = {
  findings: Finding[]
  summary: string
  answers: Answer[]
  workflowSeeds: WorkflowSeed[]
  /** Lower-cased tool names detected or reported. */
  tools: string[]
  /** Role titles observed or reported. */
  ownerRoles: string[]
  /** True when a human owner for agent work was identified. */
  reviewCapacity: boolean
  /** 0-5 data sensitivity reported by the visitor. */
  dataSensitivity: number
  /** Whether AI use today was described at all. */
  aiUseDescribed: boolean
  /** Whether any policy/guardrail is documented. */
  policiesPresent: boolean
  evidenceById: Record<string, Evidence>
}

const clamp = (value: number, min = 0, max = 100): number =>
  Math.round(Math.min(max, Math.max(min, value)))

const round3 = (value: number): number => Math.round(value * 1000) / 1000

const asNumber = (value: string | null | undefined): number | null => {
  if (value === null || value === undefined) return null
  const match = /-?\d+(\.\d+)?/.exec(String(value))
  if (!match) return null
  const parsed = Number.parseFloat(match[0])
  return Number.isFinite(parsed) ? parsed : null
}

/** Reliability multiplier for one piece of evidence. */
export function reliability(evidence: Evidence | undefined, config: ScoringConfig): number {
  if (!evidence) return 0
  const bySource = config.reliability.sourceType[evidence.source_type] ?? 0.5
  const byConfidence = config.reliability.confidence[evidence.confidence] ?? 0.6
  return bySource * byConfidence
}

/** Confidence-weighted presence of a finding in a group (0..1). */
function hasFinding(
  findings: Finding[],
  group: string,
  test: RegExp,
  config: ScoringConfig,
): number {
  let best = 0
  for (const finding of findings) {
    if (finding.group !== group) continue
    if (!test.test(`${finding.label} ${finding.value}`)) continue
    const weight = reliability(finding.evidence, config)
    if (weight > best) best = weight
  }
  return best
}

const countFindings = (findings: Finding[], group: string): number =>
  findings.filter((finding) => finding.group === group).length

function answerValue(answers: Answer[], key: string): string | null {
  const found = answers.find((answer) => answer.key === key && !answer.skipped && answer.value)
  return found?.value ?? null
}

/* ------------------------------------------------------------------ */
/* Workflow scoring                                                    */
/* ------------------------------------------------------------------ */

/** 0-100 automation potential for one workflow. */
export function automationPotential(seed: WorkflowSeed, config: ScoringConfig): number {
  const w = config.workflow.automationPotential
  const sensitivityHeadroom = 1 - Math.min(1, Math.max(0, seed.dataSensitivity) / 5)
  const hoursFactor = seed.weeklyHours
    ? Math.min(1, seed.weeklyHours / config.workflow.hoursFactorCap)
    : 0.35
  const total =
    clamp01(seed.repeatability) * w.repeatability +
    clamp01(seed.documentation) * w.documentation +
    hoursFactor * w.weeklyHours +
    sensitivityHeadroom * w.dataSensitivityHeadroom +
    clamp01(seed.toolAccess) * w.toolAccess
  const weightSum = Object.values(w).reduce((sum, value) => sum + value, 0) || 1
  return clamp((total / weightSum) * 100)
}

const clamp01 = (value: number): number => Math.min(1, Math.max(0, Number(value) || 0))

export function classify(score: number, config: ScoringConfig): WorkflowClass {
  const { runThreshold, assistThreshold } = config.workflow.classification
  if (score >= runThreshold) return 'agent_runs_it_with_review'
  if (score >= assistThreshold) return 'agent_assists_a_person'
  return 'keep_human_led'
}

/**
 * Estimated weekly hours saved. Derived only from visitor-provided hours using
 * the assumption factors in the config; the formula is surfaced to the visitor.
 */
export function estimateHoursSaved(
  seed: { weeklyHours: number | null; automationPotential: number; classification: WorkflowClass },
  config: ScoringConfig,
): { hours: number | null; formula: string } {
  const rawFactor = config.workflow.hoursSavedAssumption[seed.classification] ?? 0
  const factor = typeof rawFactor === 'number' ? rawFactor : 0
  const formula = `${seed.weeklyHours ?? '?'} hours/week x ${Math.round(factor * 100)}% (assumption for "${labelForClass(seed.classification)}")`
  if (!seed.weeklyHours || seed.weeklyHours <= 0) return { hours: null, formula }
  return { hours: Math.round(seed.weeklyHours * factor * 10) / 10, formula }
}

export function labelForClass(workflowClass: WorkflowClass): string {
  if (workflowClass === 'agent_runs_it_with_review') return 'agent runs it with review'
  if (workflowClass === 'agent_assists_a_person') return 'agent assists a person'
  return 'keep human-led for now'
}

export function buildWorkflows(seeds: WorkflowSeed[], config: ScoringConfig): Workflow[] {
  return seeds.slice(0, config.workflow.maxTracked).map((seed) => {
    const potential = automationPotential(seed, config)
    const classification = classify(potential, config)
    const { hours, formula } = estimateHoursSaved(
      { ...seed, automationPotential: potential, classification },
      config,
    )
    return {
      id: seed.id,
      name: seed.name,
      weeklyHours: seed.weeklyHours,
      automationPotential: potential,
      classification,
      rationale: rationaleFor(seed, potential, classification),
      inputs: {
        repeatability: Math.round(clamp01(seed.repeatability) * 100),
        documentation: Math.round(clamp01(seed.documentation) * 100),
        weeklyHours: seed.weeklyHours ?? 0,
        dataSensitivity: Math.round((seed.dataSensitivity / 5) * 100),
        toolAccess: Math.round(clamp01(seed.toolAccess) * 100),
      },
      estimatedHoursSavedPerWeek: hours,
      hoursSavedFormula: formula,
      evidenceRefs: seed.evidenceRefs,
    }
  })
}

function rationaleFor(seed: WorkflowSeed, potential: number, cls: WorkflowClass): string {
  const parts: string[] = []
  parts.push(
    `Repeatability ${Math.round(clamp01(seed.repeatability) * 100)}/100, written down ${Math.round(clamp01(seed.documentation) * 100)}/100`,
  )
  if (seed.weeklyHours) parts.push(`${seed.weeklyHours} hours a week`)
  if (seed.dataSensitivity >= 4) parts.push('high data sensitivity')
  else if (seed.dataSensitivity <= 1) parts.push('low data sensitivity')
  const head = `Score ${potential}/100: ${parts.join(', ')}.`
  if (cls === 'agent_runs_it_with_review') return `${head} An agent can carry this end to end with a person checking the output.`
  if (cls === 'agent_assists_a_person') return `${head} An agent can prepare and draft this while a person stays in the loop.`
  return `${head} Keep this with a person for now.`
}

/* ------------------------------------------------------------------ */
/* Dimension scoring                                                   */
/* ------------------------------------------------------------------ */

type SignalValues = Record<string, number>

function dimensionScore(
  key: ScoreKey,
  config: ScoringConfig,
  values: SignalValues,
): { score: number; inferredShare: number } {
  const dimension = config.dimensions[key]
  if (!dimension) return { score: 0, inferredShare: 0 }

  let weighted = 0
  let totalWeight = 0
  let inferredWeight = 0

  for (const [name, signal] of Object.entries(dimension.signals)) {
    const raw = values[name]
    if (raw === undefined || raw === null || Number.isNaN(raw)) continue
    const value = Math.min(1, Math.max(0, raw))
    const weight = signal.weight
    weighted += value * weight
    totalWeight += weight
    if (name.endsWith('_inferred')) inferredWeight += value * weight
  }

  if (totalWeight === 0) return { score: 0, inferredShare: 0 }
  return {
    score: clamp((weighted / totalWeight) * 100),
    inferredShare: round3(inferredWeight / totalWeight),
  }
}

/** Score inputs plus the config they are scored against. */
type ScoreInputsWithConfig = ScoreInputs & { __config: ScoringConfig; __faqPages?: number }

function knowledgeSignals(inputs: ScoreInputsWithConfig): SignalValues {
  const { findings } = inputs
  return {
    has_about: hasFinding(findings, 'company', /what they do|positioning|about|founded|years/i, inputs.__config),
    has_services: countFindings(findings, 'offers') > 0 ? 1 : 0,
    has_pricing: hasFinding(findings, 'offers', /price|pricing|rate|fee|from \$|retainer/i, inputs.__config),
    has_proof: hasFinding(findings, 'offers', /case study|client|result|testimonial|worked with/i, inputs.__config) ||
      hasFinding(findings, 'company', /case study|client|testimonial/i, inputs.__config),
    has_faq: hasFinding(findings, 'company', /faq|question/i, inputs.__config) || hasFaqPage(inputs),
    has_team: countFindings(findings, 'size') > 0 ? 1 : 0,
    has_resources: hasFinding(findings, 'company', /blog|guide|article|resource|insight/i, inputs.__config),
    offers_are_specific: offersSpecificity(findings),
    audience_is_specific: countFindings(findings, 'audience') > 0 ? 1 : 0,
  }
}

function hasFaqPage(inputs: ScoreInputsWithConfig): number {
  return inputs.__faqPages ?? 0
}

function offersSpecificity(findings: Finding[]): number {
  const offers = findings.filter((finding) => finding.group === 'offers')
  if (!offers.length) return 0
  const specific = offers.filter((finding) =>
    /\d|fixed|retainer|project|hour|month|week|package|from/i.test(`${finding.label} ${finding.value}`),
  ).length
  return Math.min(1, specific / Math.max(1, Math.min(3, offers.length)))
}

function workflowSignals(inputs: ScoreInputs, config: ScoringConfig): SignalValues {
  const seeds = inputs.workflowSeeds.slice(0, config.workflow.maxTracked)
  if (!seeds.length) return { workflow_count: 0, workflow_documentation: 0, workflow_hours_known: 0, processes_described: 0 }
  const target = 4
  const hoursKnown = seeds.filter((seed) => seed.weeklyHours !== null && seed.weeklyHours > 0).length
  return {
    workflow_count: Math.min(1, seeds.length / target),
    workflow_documentation: seeds.reduce((sum, seed) => sum + clamp01(seed.documentation), 0) / seeds.length,
    workflow_hours_known: hoursKnown / seeds.length,
    processes_described: hasFinding(inputs.findings, 'company', /process|how we work|method|approach|step/i, config),
  }
}

function toolSignals(inputs: ScoreInputs, config: ScoringConfig): SignalValues {
  const seeds = inputs.workflowSeeds.slice(0, config.workflow.maxTracked)
  const detected = new Set([...inputs.tools.map((tool) => tool.toLowerCase()).filter(Boolean)])
  const sensitivityHeadroom = 1 - Math.min(1, Math.max(0, inputs.dataSensitivity) / 5)
  return {
    tools_detected: Math.min(1, detected.size / 4),
    tool_access: seeds.length
      ? seeds.reduce((sum, seed) => sum + clamp01(seed.toolAccess), 0) / seeds.length
      : 0,
    data_sensitivity_headroom: sensitivityHeadroom,
  }
}

function teamSignals(inputs: ScoreInputs, config: ScoringConfig): SignalValues {
  const sizeKnown = answerValue(inputs.answers, 'team_size')
  const ownerRoles = inputs.ownerRoles.filter(Boolean)
  return {
    team_size_known: sizeKnown ? 1 : countFindings(inputs.findings, 'size') > 0 ? 0.7 : 0,
    owner_roles_identified: Math.min(1, ownerRoles.length / 2),
    review_capacity: inputs.reviewCapacity ? 1 : 0,
  }
}

function governanceSignals(inputs: ScoreInputs, config: ScoringConfig): SignalValues {
  const sensitivityHeadroom = 1 - Math.min(1, Math.max(0, inputs.dataSensitivity) / 5)
  const aiUse = answerValue(inputs.answers, 'ai_use')
  const hasProcessAnswered = Boolean(answerValue(inputs.answers, 'knowledge_home'))
  return {
    sensitivity_is_manageable: sensitivityHeadroom,
    ai_use_documented: inputs.aiUseDescribed || Boolean(aiUse) ? 1 : 0,
    review_gate_defined: inputs.reviewCapacity ? 1 : 0,
    policies_present: inputs.policiesPresent ? 1 : hasProcessAnswered ? 0.5 : 0,
  }
}

/**
 * The evidence that supports one dimension, used to measure how much of the
 * score rests on inferred or website-derived material.
 */
function dimensionEvidence(key: string, inputs: ScoreInputsWithConfig): Evidence[] {
  const findings = inputs.findings
  const answers = inputs.answers.filter((answer) => !answer.skipped && answer.value)
  const answerEvidence = (keys: string[]): Evidence[] =>
    answers
      .filter((answer) => keys.includes(answer.key))
      .map((answer) => ({
        value: String(answer.value),
        source_url: `answer:${answer.key}`,
        source_type: 'user_answer' as const,
        confidence: 'high' as const,
      }))

  switch (key) {
    case 'knowledge':
      return findings
        .filter((finding) => ['company', 'offers', 'audience', 'size'].includes(finding.group))
        .map((finding) => finding.evidence)
    case 'workflow':
      return [
        ...findings.filter((finding) => ['company', 'offers'].includes(finding.group)).map((finding) => finding.evidence),
        ...answerEvidence(['top_workflows', 'workflow_hours']),
      ]
    case 'tools':
      return [
        ...findings.filter((finding) => finding.group === 'tools').map((finding) => finding.evidence),
        ...answerEvidence(['tools']),
      ]
    case 'team':
      return [
        ...findings.filter((finding) => finding.group === 'size').map((finding) => finding.evidence),
        ...answerEvidence(['team_size']),
      ]
    case 'governance':
      return answerEvidence(['data_sensitivity', 'ai_use', 'knowledge_home', 'bottleneck'])
    default:
      return []
  }
}

/** Share of evidence that is inferred (0 when there is no evidence). */
function shareInferred(evidence: Evidence[]): number {
  if (!evidence.length) return 0
  const inferred = evidence.filter((item) => item.source_type === 'inferred').length
  return round3(inferred / evidence.length)
}

/** Share of evidence that came from the company's own footprint rather than the visitor. */
function shareFromFootprint(evidence: Evidence[]): number {
  if (!evidence.length) return 0
  const footprint = evidence.filter((item) => item.source_type !== 'user_answer').length
  return round3(footprint / evidence.length)
}

/* ------------------------------------------------------------------ */
/* Public API                                                          */
/* ------------------------------------------------------------------ */

export type ScoreResult = Scores & {
  dimensionScores: Record<string, number>
  workflows: Workflow[]
}

export function computeScores(
  inputs: ScoreInputs & { __faqPages?: number },
  config: ScoringConfig,
  workflows: Workflow[],
): ScoreResult {
  const full = { ...inputs, __config: config } as ScoreInputsWithConfig

  const builders: Record<string, () => SignalValues> = {
    knowledge: () => knowledgeSignals(full),
    workflow: () => workflowSignals(full, config),
    tools: () => toolSignals(full, config),
    team: () => teamSignals(full, config),
    governance: () => governanceSignals(full, config),
  }

  const dimensions: ScoreBreakdown[] = []
  const dimensionScores: Record<string, number> = {}
  const allEvidence: Evidence[] = []

  for (const [key, build] of Object.entries(builders)) {
    const dimension = config.dimensions[key]
    if (!dimension) continue
    const { score } = dimensionScore(key as ScoreKey, config, build())
    const evidence = dimensionEvidence(key, full)
    allEvidence.push(...evidence)
    const inferredShare = shareInferred(evidence)
    dimensionScores[key] = score
    dimensions.push({
      key: key as ScoreKey,
      label: dimension.label,
      score,
      explanation: dimension.explanation,
      inferredShare,
    })
  }

  // Overall: weighted sum of the five dimensions.
  let overall = 0
  let weightSum = 0
  for (const [key, weight] of Object.entries(config.overallWeights)) {
    if (typeof weight !== 'number') continue
    const score = dimensionScores[key]
    if (score === undefined) continue
    overall += score * weight
    weightSum += weight
  }
  if (weightSum > 0) overall = overall / weightSum

  // Preliminary when most of the supporting evidence came from the company's
  // own footprint rather than from the visitor's own answers.
  const footprintShare = shareFromFootprint(allEvidence)
  const preliminary = allEvidence.length > 0 && footprintShare >= config.preliminaryThreshold

  const overallScore = clamp(overall)
  dimensionScores.overall = overallScore

  const preliminaryReason = preliminary
    ? `Most of this rests on what your website says (${Math.round(footprintShare * 100)}%), so treat it as preliminary.`
    : 'Your answers plus the website evidence back most of these scores.'

  return {
    dimensions,
    overall: overallScore,
    preliminary,
    note: preliminaryReason,
    dimensionScores,
    workflows,
  }
}

/** One-line explanation for the overall score, shown under the big number. */
export function overallExplanation(result: ScoreResult): string {
  const sorted = [...result.dimensions].sort((a, b) => a.score - b.score)
  const weakest = sorted[0]
  const strongest = sorted[sorted.length - 1]
  if (!weakest || !strongest) return ''
  return `Strongest: ${strongest.label.toLowerCase()} (${strongest.score}). Biggest gap: ${weakest.label.toLowerCase()} (${weakest.score}).`
}

/** Convenience: derive tool/role/answer inputs from a finding set + answers. */
export function deriveInputs(
  findingSet: FindingSet | null,
  answers: Answer[],
  options: { dataSensitivity: number; reviewCapacity: boolean; aiUseDescribed: boolean; policiesPresent: boolean },
): Omit<ScoreInputs, 'workflowSeeds' | 'evidenceById'> {
  const findings = findingSet?.findings ?? []
  const toolFindings = findings.filter((finding) => finding.group === 'tools')
  const tools = [
    ...toolFindings.flatMap((finding) =>
      String(finding.value)
        .split(/[,;/]| and /i)
        .map((part) => part.trim().toLowerCase())
        .filter((part) => part.length > 1 && part.length < 60),
    ),
  ]
  const ownerRoles = [
    ...new Set(
      findings
        .filter((finding) => finding.group === 'size' && /lead|manager|director|founder|partner|analyst|consultant/i.test(`${finding.label} ${finding.value}`))
        .map((finding) => finding.value.trim())
        .filter((value) => value.length > 2 && value.length < 80),
    ),
  ]
  return {
    findings,
    summary: findingSet?.summary ?? '',
    answers,
    tools,
    ownerRoles,
    ...options,
  }
}
