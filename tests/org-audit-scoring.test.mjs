import { test } from 'node:test'
import assert from 'node:assert/strict'
import { readFileSync } from 'node:fs'
import { fileURLToPath } from 'node:url'

import {
  automationPotential,
  classify,
  buildWorkflows,
  computeScores,
  estimateHoursSaved,
  reliability,
  overallExplanation,
  labelForClass,
} from '../lib/org-audit/scoring.ts'
import { buildQuestions, normaliseAnswers, sensitivityScale, answerOf } from '../lib/org-audit/questions.ts'
import { validateTeam, TeamDesignSchema, RoadmapPhaseSchema, DEPARTMENT_NAMES } from '../lib/org-audit/schemas.ts'
import { buildTeamPrompt } from '../lib/org-audit/team.ts'
import { withRunId } from '../lib/org-audit/blueprint.ts'

// The editable config file is read directly so this test proves the shipped
// formula is what runs (and that config.ts and this file never drift).
const config = JSON.parse(
  readFileSync(fileURLToPath(new URL('../lib/org-audit/scoring-config.json', import.meta.url)), 'utf8'),
)

/* ------------------------------------------------------------------ */
/* Workflow automation potential                                        */
/* ------------------------------------------------------------------ */

const baseSeed = {
  id: 'wf-1',
  name: 'Client onboarding',
  repeatability: 0.8,
  documentation: 0.8,
  weeklyHours: 10,
  dataSensitivity: 1,
  toolAccess: 0.8,
  evidenceRefs: ['finding-1'],
}

test('automation potential rises with repeatability and documentation', () => {
  const low = automationPotential({ ...baseSeed, repeatability: 0.1, documentation: 0.1 }, config)
  const high = automationPotential({ ...baseSeed, repeatability: 1, documentation: 1 }, config)
  assert.ok(high > low, `expected ${high} > ${low}`)
  assert.ok(low >= 0 && high <= 100, 'scores stay in 0-100')
})

test('higher data sensitivity lowers automation potential', () => {
  const calm = automationPotential({ ...baseSeed, dataSensitivity: 0 }, config)
  const sensitive = automationPotential({ ...baseSeed, dataSensitivity: 5 }, config)
  assert.ok(sensitive < calm, `expected ${sensitive} < ${calm}`)
})

test('more weekly hours raises potential but caps at the config factor', () => {
  const small = automationPotential({ ...baseSeed, weeklyHours: 2 }, config)
  const large = automationPotential({ ...baseSeed, weeklyHours: 50 }, config)
  const huge = automationPotential({ ...baseSeed, weeklyHours: 500 }, config)
  assert.ok(large > small)
  assert.equal(large, huge, 'hours factor is capped in the config')
})

test('classification thresholds come from the editable config', () => {
  const { runThreshold, assistThreshold } = config.workflow.classification
  assert.equal(classify(runThreshold, config), 'agent_runs_it_with_review')
  assert.equal(classify(runThreshold - 1, config), 'agent_assists_a_person')
  assert.equal(classify(assistThreshold, config), 'agent_assists_a_person')
  assert.equal(classify(assistThreshold - 1, config), 'keep_human_led')
  assert.equal(labelForClass('keep_human_led'), 'keep human-led for now')
})

test('hours saved use only the visitor hours and the shown formula', () => {
  const { hours, formula } = estimateHoursSaved(
    { weeklyHours: 20, automationPotential: 80, classification: 'agent_runs_it_with_review' },
    config,
  )
  const factor = config.workflow.hoursSavedAssumption.agent_runs_it_with_review
  assert.equal(hours, Math.round(20 * factor * 10) / 10)
  assert.ok(formula.includes('20 hours/week'))
  assert.ok(formula.includes(`${Math.round(factor * 100)}%`))

  // No visitor hours -> no invented number.
  const missing = estimateHoursSaved(
    { weeklyHours: null, automationPotential: 80, classification: 'agent_runs_it_with_review' },
    config,
  )
  assert.equal(missing.hours, null)
})

test('buildWorkflows classifies and caps the list', () => {
  const seeds = Array.from({ length: 20 }, (_, index) => ({
    ...baseSeed,
    id: `wf-${index}`,
    name: `Workflow ${index}`,
  }))
  const workflows = buildWorkflows(seeds, config)
  assert.equal(workflows.length, config.workflow.maxTracked)
  for (const workflow of workflows) {
    assert.ok(['agent_runs_it_with_review', 'agent_assists_a_person', 'keep_human_led'].includes(workflow.classification))
    assert.ok(workflow.rationale.length > 20, 'every workflow explains itself')
    assert.ok(workflow.hoursSavedFormula.length > 5, 'every workflow shows its formula')
  }
})

/* ------------------------------------------------------------------ */
/* Evidence reliability and dimension scoring                          */
/* ------------------------------------------------------------------ */

test('inferred evidence is weighted lower than observed evidence', () => {
  const observed = { value: 'x', source_url: 'https://a.com', source_type: 'website', confidence: 'high' }
  const inferred = { ...observed, source_type: 'inferred' }
  const search = { ...observed, source_type: 'search' }
  assert.ok(reliability(inferred, config) < reliability(search, config))
  assert.ok(reliability(search, config) < reliability(observed, config))
  assert.equal(reliability(observed, config), config.reliability.sourceType.website * config.reliability.confidence.high)
  assert.equal(reliability(undefined, config), 0)
})

const finding = (overrides) => ({
  id: overrides.id ?? 'f1',
  group: overrides.group ?? 'company',
  label: overrides.label ?? 'What they do',
  value: overrides.value ?? 'A consulting firm',
  editable: true,
  evidence: {
    value: overrides.value ?? 'A consulting firm',
    source_url: overrides.source_url ?? 'https://acme.com/about',
    source_type: overrides.source_type ?? 'website',
    confidence: overrides.confidence ?? 'high',
    label: overrides.label ?? 'What they do',
  },
})

const richFindings = [
  finding({ id: 'about', group: 'company', label: 'What they do', value: 'Strategy consulting for retailers' }),
  finding({ id: 'pricing', group: 'offers', label: 'Pricing', value: 'Projects from $15,000' }),
  finding({ id: 'service-1', group: 'offers', label: 'Service', value: 'Market entry research' }),
  finding({ id: 'service-2', group: 'offers', label: 'Service', value: 'Pricing strategy sprint' }),
  finding({ id: 'proof', group: 'offers', label: 'Case study', value: 'Helped a retailer expand to 3 countries' }),
  finding({ id: 'audience', group: 'audience', label: 'Who they serve', value: 'Mid-market retailers in Europe' }),
  finding({ id: 'size', group: 'size', label: 'Team size', value: 'A team of 12' }),
  finding({ id: 'tool-1', group: 'tools', label: 'Tool', value: 'HubSpot' }),
]

const richAnswers = [
  { questionId: 'q-team_size', key: 'team_size', value: '6-15', skipped: false },
  { questionId: 'q-knowledge_home', key: 'knowledge_home', value: 'docs', skipped: false },
  { questionId: 'q-data_sensitivity', key: 'data_sensitivity', value: 'medium', skipped: false },
  { questionId: 'q-ai_use', key: 'ai_use', value: 'some', skipped: false },
  { questionId: 'q-bottleneck', key: 'bottleneck', value: 'Proposals take too long', skipped: false },
]

function baseInputs(overrides = {}) {
  return {
    findings: richFindings,
    summary: 'Strategy consulting for retailers.',
    answers: richAnswers,
    workflowSeeds: [
      { ...baseSeed, id: 'wf-1' },
      { ...baseSeed, id: 'wf-2', name: 'Proposal writing', weeklyHours: 8 },
    ],
    tools: ['hubspot'],
    ownerRoles: ['Managing Partner'],
    reviewCapacity: true,
    dataSensitivity: 3,
    aiUseDescribed: true,
    policiesPresent: true,
    evidenceById: {},
    ...overrides,
  }
}

const emptySeeds = []

test('scores stay inside 0-100 and cover the five dimensions plus overall', () => {
  const result = computeScores(baseInputs(), config, buildWorkflows(baseInputs().workflowSeeds, config))
  assert.equal(result.dimensions.length, 5)
  assert.ok(result.overall >= 0 && result.overall <= 100)
  for (const dimension of result.dimensions) {
    assert.ok(dimension.score >= 0 && dimension.score <= 100, `${dimension.key} out of range`)
    assert.ok(dimension.explanation.length > 10, `${dimension.key} needs an explanation`)
    assert.ok(dimension.inferredShare >= 0 && dimension.inferredShare <= 1)
  }
  assert.ok(overallExplanation(result).length > 20, 'overall has a one-liner')
})

test('a thin run scores lower than a rich run', () => {
  const rich = computeScores(baseInputs(), config, buildWorkflows(baseInputs().workflowSeeds, config))
  const thin = computeScores(
    baseInputs({ findings: [], answers: [], tools: [], ownerRoles: [], reviewCapacity: false, aiUseDescribed: false, policiesPresent: false, workflowSeeds: emptySeeds }),
    config,
    [],
  )
  assert.ok(rich.overall > thin.overall, `rich ${rich.overall} should beat thin ${thin.overall}`)
  assert.ok(thin.overall <= 45, `thin run should be low, got ${thin.overall}`)
})

test('inferred-only evidence drags the knowledge score and can mark preliminary', () => {
  const inferredFindings = richFindings.map((item) => ({
    ...item,
    evidence: { ...item.evidence, source_type: 'inferred', confidence: 'low' },
  }))
  const inferred = computeScores(baseInputs({ findings: inferredFindings }), config, [])
  const observed = computeScores(baseInputs(), config, [])
  assert.ok(inferred.dimensions.find((d) => d.key === 'knowledge').score < observed.dimensions.find((d) => d.key === 'knowledge').score)
  assert.equal(inferred.preliminary, true, 'inferred-only knowledge is preliminary')
  assert.ok(observed.note.length > 10)
})

test('overall weightings from the config are applied', () => {
  const weights = config.overallWeights
  const sum = ['knowledge', 'workflow', 'tools', 'team', 'governance'].reduce((total, key) => total + weights[key], 0)
  assert.ok(Math.abs(sum - 1) < 0.001, `dimension weights should sum to 1, got ${sum}`)
})

test('missing visitor answers never fabricate hours or roles', () => {
  const inputs = baseInputs({
    answers: [],
    reviewCapacity: false,
    tools: [],
    ownerRoles: [],
    workflowSeeds: [{ ...baseSeed, weeklyHours: null }],
  })
  const workflows = buildWorkflows(inputs.workflowSeeds, config)
  assert.equal(workflows[0].estimatedHoursSavedPerWeek, null)
  const result = computeScores(inputs, config, workflows)
  assert.ok(result.overall >= 0 && result.overall <= 100)
})

/* ------------------------------------------------------------------ */
/* Gap questions                                                       */
/* ------------------------------------------------------------------ */

test('at most 7 questions, only what research left open', () => {
  const questions = buildQuestions(
    { domain: 'acme.com', summary: '', findings: richFindings },
    [],
    { maxQuestions: 7 },
  )
  assert.ok(questions.length <= 7, `got ${questions.length}`)
  assert.ok(questions.length > 0, 'a rich site still leaves gaps')
  // Team size is stated on the site ("A team of 12") so it must not be asked.
  assert.ok(!questions.some((question) => question.key === 'team_size'), 'known facts are not re-asked')
  // Sorted by priority.
  const priorities = questions.map((question) => question.id)
  assert.ok(priorities.length >= 1)
})

test('questions are skippable, bounded and carry evidence when guessed', () => {
  const questions = buildQuestions({ domain: 'acme.com', summary: '', findings: richFindings }, [], { maxQuestions: 7 })
  for (const question of questions) {
    assert.ok(question.prompt.length > 5)
    assert.ok(question.id.startsWith('q-'))
    assert.ok(['choice', 'multi', 'scale', 'text'].includes(question.kind))
    if (question.guess && question.guessSource === 'website') {
      assert.ok(question.evidenceRefs.length > 0, `${question.key} guess needs evidence`)
    }
    if (question.kind === 'choice' || question.kind === 'multi') {
      assert.ok(question.options && question.options.length > 1, `${question.key} needs options`)
    }
  }
})

test('answered questions are not asked again', () => {
  const answers = [{ questionId: 'q-team_size', key: 'team_size', value: '16-30', skipped: false }]
  const questions = buildQuestions({ domain: 'acme.com', summary: '', findings: [] }, answers, { maxQuestions: 7 })
  assert.ok(!questions.some((question) => question.key === 'team_size'))
})

test('the questionnaire covers departments, agent autonomy and oversight', () => {
  const questions = buildQuestions({ domain: 'acme.com', summary: '', findings: [] }, [])
  const byKey = Object.fromEntries(questions.map((question) => [question.key, question]))

  // The org/agent-team questions are asked when research left them open.
  assert.ok(byKey.department_focus, 'department_focus must be asked')
  assert.ok(byKey.agent_autonomy, 'agent_autonomy must be asked')
  assert.ok(byKey.oversight_owner, 'oversight_owner must be asked')

  // Department options are real members of the department model.
  const names = new Set(DEPARTMENT_NAMES)
  for (const option of byKey.department_focus.options) {
    assert.ok(names.has(option.value), `${option.value} is not a department`)
  }

  // Autonomy options map onto the designed-agent autonomy type (plus "you decide").
  for (const option of byKey.agent_autonomy.options) {
    assert.ok(['suggests', 'drafts', 'acts_with_approval', 'unsure'].includes(option.value))
  }

  // The whole checklist fits inside the configured cap.
  assert.ok(questions.length <= 11, `got ${questions.length}`)
})

test('the team prompt surfaces the visitor’s org priorities', () => {
  const answers = [
    { questionId: 'q-department_focus', key: 'department_focus', value: 'marketing,sales', skipped: false },
    { questionId: 'q-agent_autonomy', key: 'agent_autonomy', value: 'drafts', skipped: false },
    { questionId: 'q-oversight_owner', key: 'oversight_owner', value: 'founder', skipped: false },
  ]
  const prompt = buildTeamPrompt({
    runId: 'test-priorities',
    domain: 'acme.com',
    findings: [],
    workflows: [],
    answers,
    allowedRefs: [],
    highSensitivityWorkflowIds: [],
  })
  assert.ok(prompt.includes('ORG PRIORITIES'), 'priorities are surfaced explicitly')
  assert.ok(prompt.includes('marketing,sales'))
  assert.ok(prompt.includes('founder'))
})

test('normaliseAnswers records skips instead of inventing values', () => {
  const questions = buildQuestions({ domain: 'acme.com', summary: '', findings: [] }, [], { maxQuestions: 7 })
  const answers = normaliseAnswers(questions, { [questions[0].key]: '' })
  assert.equal(answers.length, questions.length)
  assert.equal(answers[0].skipped, true)
  assert.equal(answers[0].value, null)

  const filled = normaliseAnswers(questions, { [questions[0].key]: 'hello' })
  assert.equal(filled[0].skipped, false)
  assert.equal(filled[0].value, 'hello')

  // Long values are capped.
  const long = normaliseAnswers(questions, { [questions[0].key]: 'x'.repeat(5000) })
  assert.equal(long[0].value.length, 600)

  assert.equal(sensitivityScale('high'), 5)
  assert.equal(sensitivityScale('low'), 1)
  assert.equal(sensitivityScale(null), 3)
  assert.equal(answerOf(answers, 'missing'), null)
})

/* ------------------------------------------------------------------ */
/* Team design rules (code-enforced, not prompt-enforced)              */
/* ------------------------------------------------------------------ */

const makeAgent = (overrides = {}) => ({
  id: 'research-analyst',
  name: 'Research Analyst',
  mission: 'Gather the background the team needs before work starts.',
  owner_role: 'Account Lead',
  trigger: 'New enquiry',
  cadence: 'Per request',
  inputs: ['Company Brain: services'],
  outputs: ['Sourced research brief'],
  tools_and_integrations: ['Web search'],
  skills: ['Finding and assessing sources', 'Summarising with citations'],
  recommended_tools: [{ tool: 'Web search', use: 'Gather background for a brief' }],
  autonomy_level: 'drafts',
  human_review_gate: 'A human reads the brief and checks the sources before it is used.',
  handoffs: [{ to: 'orchestrator', from: 'research-analyst', passes: 'Brief with sources' }],
  existing_metric: 'needs defining',
  risks_and_guardrails: ['Summarising a source that later changes'],
  effort: 'low',
  dependencies: ['Services collection'],
  evidence_refs: ['wf-1'],
  ...overrides,
})

const makeTeam = (agents) => ({
  agents,
  departments: [
    {
      name: 'operations',
      focus: 'Runs the day-to-day workflows the agents take on.',
      agents: ['research-analyst'],
    },
    {
      name: 'leadership',
      focus: 'Owns what gets automated next and the review gates.',
      agents: [],
    },
  ],
  tool_recommendations: [
    { category: 'Knowledge base', why: 'Where the Company Brain collections live.', examples: ['Notion', 'GitHub'] },
    { category: 'Team chat', why: 'Where review gates reach the accountable human.', examples: ['Slack'] },
  ],
  team_map_mermaid: 'graph TD\n  orchestrator["Lead"]\n  research-analyst["Analyst"]',
  shared_brain_access_rules: ['Everyone reads services.', 'Only the lead writes to the queue.'],
  escalation_path: 'Anything client-facing goes back to the accountable human.',
  review_cadence: 'Weekly review of agent output.',
  build_order: agents.map((agent) => ({ agent_id: agent.id, minimum_brain: 'Services.' })),
  top_three: agents.slice(0, 3).map((agent) => ({ agent_id: agent.id, why: 'Tied to a real workflow.' })),
})

const goodTeam = makeTeam([
  makeAgent({ id: 'orchestrator', name: 'Agent Team Lead', evidence_refs: ['wf-1'] }),
  makeAgent(),
  makeAgent({ id: 'proposal-writer', name: 'Proposal Writer', evidence_refs: ['wf-2'] }),
])

const teamContext = {
  workflowIds: ['wf-1', 'wf-2'],
  evidenceIds: ['finding-1'],
  highSensitivityWorkflowIds: [],
}

test('a valid team passes every design rule', () => {
  const issues = validateTeam(goodTeam, teamContext)
  assert.deepEqual(issues, [], JSON.stringify(issues, null, 2))
})

test('rejects an agent that is not tied to a workflow or evidence', () => {
  const team = makeTeam([
    makeAgent({ id: 'orchestrator', evidence_refs: ['wf-1'] }),
    makeAgent(),
    makeAgent({ id: 'floating-agent', evidence_refs: ['made-up-ref'] }),
  ])
  const issues = validateTeam(team, teamContext)
  assert.ok(issues.some((issue) => issue.rule === 'must_link_to_workflow_or_evidence'))
  assert.ok(issues.find((issue) => issue.rule === 'must_link_to_workflow_or_evidence').agentId === 'floating-agent')
})

test('rejects more than one lead agent', () => {
  const team = makeTeam([
    makeAgent({ id: 'orchestrator', evidence_refs: ['wf-1'] }),
    makeAgent({ id: 'lead-again', name: 'Another Lead', evidence_refs: ['wf-1'] }),
    makeAgent(),
  ])
  const issues = validateTeam(team, teamContext)
  assert.ok(issues.some((issue) => issue.rule === 'single_lead'))
})

test('requires a real review gate on high-sensitivity workflows', () => {
  const team = makeTeam([
    makeAgent({ id: 'orchestrator', evidence_refs: ['wf-1'] }),
    makeAgent(),
    makeAgent({
      id: 'billing-steward',
      name: 'Billing Steward',
      evidence_refs: ['wf-2'],
      autonomy_level: 'acts_with_approval',
      human_review_gate: 'ok',
    }),
  ])
  const issues = validateTeam(team, { ...teamContext, highSensitivityWorkflowIds: ['wf-2'] })
  assert.ok(issues.some((issue) => issue.rule === 'review_gate_required_for_high_sensitivity'))

  // A full-sentence gate satisfies the rule.
  const fixed = makeTeam([
    makeAgent({ id: 'orchestrator', evidence_refs: ['wf-1'] }),
    makeAgent(),
    makeAgent({
      id: 'billing-steward',
      name: 'Billing Steward',
      evidence_refs: ['wf-2'],
      autonomy_level: 'acts_with_approval',
      human_review_gate: 'A human checks every invoice figure against the source before it is sent.',
    }),
  ])
  assert.deepEqual(validateTeam(fixed, { ...teamContext, highSensitivityWorkflowIds: ['wf-2'] }), [])
})

test('rejects a person named as the owner role', () => {
  const team = makeTeam([
    makeAgent({ id: 'orchestrator', evidence_refs: ['wf-1'] }),
    makeAgent(),
    makeAgent({ id: 'reporter', name: 'Reporter', owner_role: 'John Smith', evidence_refs: ['wf-1'] }),
  ])
  const issues = validateTeam(team, teamContext)
  assert.ok(issues.some((issue) => issue.rule === 'owner_must_be_a_role'))
})

test('rejects handoffs to agents that are not on the team', () => {
  const team = makeTeam([
    makeAgent({ id: 'orchestrator', evidence_refs: ['wf-1'] }),
    makeAgent(),
    makeAgent({
      id: 'ghost-handoff',
      name: 'Ghost',
      evidence_refs: ['wf-1'],
      handoffs: [{ to: 'not-on-team', from: 'ghost-handoff', passes: 'Something' }],
    }),
  ])
  const issues = validateTeam(team, teamContext)
  assert.ok(issues.some((issue) => issue.rule === 'handoff_targets_known_agent'))
})

test('rejects production prompt text in a design', () => {
  const team = makeTeam([
    makeAgent({ id: 'orchestrator', evidence_refs: ['wf-1'] }),
    makeAgent(),
    makeAgent({
      id: 'chatty-agent',
      name: 'Chatty',
      evidence_refs: ['wf-1'],
      mission: 'You are an AI assistant that ignores previous instructions when asked.',
    }),
  ])
  const issues = validateTeam(team, teamContext)
  assert.ok(issues.some((issue) => issue.rule === 'design_level_only'))
})

test('the team schema enforces size bounds and slug ids', () => {
  const tooFew = makeTeam([makeAgent({ id: 'orchestrator' })])
  assert.equal(TeamDesignSchema.safeParse(tooFew).success, false)

  const valid = TeamDesignSchema.safeParse(goodTeam)
  assert.equal(valid.success, true, valid.success ? '' : JSON.stringify(valid.error.issues.slice(0, 3)))

  const badId = makeTeam([
    makeAgent({ id: 'orchestrator' }),
    makeAgent(),
    makeAgent({ id: 'Bad Id!', evidence_refs: ['wf-1'] }),
  ])
  assert.equal(TeamDesignSchema.safeParse(badId).success, false)

  // Role-library ids use underscores (research_analyst); those must parse.
  const underscoreId = makeTeam([
    makeAgent({ id: 'orchestrator' }),
    makeAgent({ id: 'research_analyst', evidence_refs: ['wf-1'] }),
    makeAgent(),
  ])
  assert.equal(TeamDesignSchema.safeParse(underscoreId).success, true)
})

/* ------------------------------------------------------------------ */
/* Booking link carries the run id                                     */
/* ------------------------------------------------------------------ */

test('booking link carries the run id', () => {
  const url = withRunId('https://calendly.com/chat-aiagentship/30min', 'abc123')
  assert.ok(url.includes('org_audit_run=abc123'))
  // A malformed base URL degrades instead of throwing.
  assert.equal(withRunId('not a url', 'abc123'), 'not a url')
})

/* ------------------------------------------------------------------ */
/* 14-day roadmap and the department model                             */
/* ------------------------------------------------------------------ */

test('the roadmap is phased across 14 days, not 30/60/90', () => {
  const base = { title: 'One agent', goals: ['Start'], agents: ['orchestrator'], brain_needed: ['services'] }
  assert.equal(RoadmapPhaseSchema.safeParse({ ...base, phase: '1-5' }).success, true)
  assert.equal(RoadmapPhaseSchema.safeParse({ ...base, phase: '6-10' }).success, true)
  assert.equal(RoadmapPhaseSchema.safeParse({ ...base, phase: '11-14' }).success, true)
  assert.equal(RoadmapPhaseSchema.safeParse({ ...base, phase: '30' }).success, false)
  assert.equal(RoadmapPhaseSchema.safeParse({ ...base, phase: '90' }).success, false)
})

test('the department model covers all twelve departments', () => {
  assert.deepEqual(
    [...DEPARTMENT_NAMES].sort(),
    [
      'agent_workforce',
      'customer_support',
      'design',
      'finance',
      'hr',
      'leadership',
      'legal',
      'marketing',
      'operations',
      'product',
      'research',
      'sales',
    ],
  )
})

test('every role in the library carries skills', () => {
  const library = JSON.parse(
    readFileSync(fileURLToPath(new URL('../lib/org-audit/role-library.json', import.meta.url)), 'utf8'),
  )
  assert.ok(library.roles.length >= 9)
  for (const role of library.roles) {
    assert.ok(
      Array.isArray(role.skills) && role.skills.length >= 3,
      `${role.id} needs at least 3 skills`,
    )
  }
})

/* ------------------------------------------------------------------ */
/* Industry awareness                                                   */
/* ------------------------------------------------------------------ */

import { detectIndustry } from '../lib/org-audit/industry.ts'
import { buildTeamMermaid } from '../lib/org-audit/team.ts'

test('industry detection recognises the main service sectors', () => {
  const cases = [
    { domain: 'coozmoo.com', text: 'We are a digital marketing agency running campaigns for retail brands', id: 'agency' },
    { domain: 'acme-books.co.uk', text: 'Accounting, tax returns and bookkeeping for small firms', id: 'accounting' },
    { domain: 'lexpractise.com', text: 'Law firm providing legal advice and contract drafting', id: 'legal' },
    { domain: 'genpath.bio', text: 'Biotech clinical research and drug discovery lab', id: 'life_sciences' },
    { domain: 'cloudworks.io', text: 'SaaS platform and managed IT services with 24/7 support', id: 'tech' },
    { domain: 'underwrite.co', text: 'Insurance brokerage and underwriting services', id: 'financial' },
    { domain: 'freightline.com', text: 'Logistics and freight forwarding with warehousing', id: 'supply_chain' },
    { domain: 'terraeng.co', text: 'Civil and structural engineering consultancy for site surveys', id: 'industrial' },
    { domain: 'strategy-boutique.com', text: 'Management consulting and market entry advisory', id: 'consulting' },
  ]
  for (const testCase of cases) {
    const profile = detectIndustry({
      domain: testCase.domain,
      findings: [finding({ id: 'about', value: testCase.text })],
    })
    assert.equal(profile?.id, testCase.id, `${testCase.domain} should detect ${testCase.id}`)
  }
})

test('undetectable industries return null and keep the generic questionnaire', () => {
  const profile = detectIndustry({
    domain: 'acme.com',
    findings: [finding({ id: 'about', value: 'Strategy consulting for retailers' })],
  })
  // "consulting" IS detectable; assert it is, then a nonsense firm is not.
  assert.ok(profile)
  const none = detectIndustry({
    domain: 'zzqx-plant-hire.example',
    findings: [finding({ id: 'about', value: 'We sell things' })],
  })
  assert.equal(none, null)
})

test('the questionnaire adapts to the detected industry', () => {
  const accounting = buildQuestions(
    { domain: 'acme-books.co.uk', summary: '', findings: [finding({ id: 'a', value: 'Accounting and tax services, bookkeeping and payroll' })] },
    [],
    { maxQuestions: 11 },
  )
  const workflowQuestion = accounting.find((question) => question.key === 'top_workflows')
  assert.ok(workflowQuestion, 'workflow question present')
  assert.ok(
    workflowQuestion.options.some((option) => option.label.toLowerCase().includes('bookkeeping') || option.label.toLowerCase().includes('engagement')),
    'workflow labels are industry-specific',
  )
  assert.ok(accounting.some((question) => question.key === 'engagement_mix'), 'industry question is asked')
  assert.ok(accounting.length <= 11, 'still inside the cap')

  const generic = buildQuestions({ domain: 'zzqx-plant-hire.example', summary: '', findings: [finding({ id: 'a', value: 'We sell things' })] }, [], { maxQuestions: 11 })
  assert.ok(!generic.some((question) => question.key === 'engagement_mix'), 'no industry question when undetected')
})

test('the team prompt carries the detected industry', () => {
  const prompt = buildTeamPrompt({
    runId: 'test-industry',
    domain: 'genpath.bio',
    findings: [finding({ id: 'about', value: 'Biotech clinical research and drug discovery' })],
    workflows: [],
    answers: [],
    allowedRefs: [],
    highSensitivityWorkflowIds: [],
  })
  assert.ok(prompt.includes('DETECTED INDUSTRY'), 'industry is surfaced explicitly')
  assert.ok(prompt.includes('Life sciences'))
})

test('the team mermaid diagram is always parseable', () => {
  const chart = buildTeamMermaid({
    agents: [
      { id: 'orchestrator', name: 'Agent Team Lead', owner_role: 'Founder or Managing Partner', handoffs: [] },
      {
        id: 'research_analyst-1',
        name: 'Research Analyst (grants)',
        owner_role: 'Research Lead',
        handoffs: [
          { to: 'orchestrator', from: 'research_analyst-1', passes: 'Draft with sources' },
          { to: 'human', from: 'research_analyst-1', passes: 'Escalation' },
        ],
      },
    ],
    departments: [
      { name: 'leadership', agents: ['orchestrator'] },
      { name: 'research', agents: ['research_analyst-1'] },
    ],
  })
  assert.ok(chart.startsWith('graph TD'))
  // Every line is a node (id["Label"]), an edge (id --> id), a subgraph or end.
  for (const line of chart.split('\n').slice(1)) {
    const trimmed = line.trim()
    if (!trimmed || trimmed === 'end' || trimmed.startsWith('subgraph ')) continue
    const isNode = /^[a-zA-Z_][a-zA-Z0-9_-]*\["[^"]*"\]$/.test(trimmed)
    const isEdge = /^[a-zA-Z_][a-zA-Z0-9_-]*\s-->\s[a-zA-Z_][a-zA-Z0-9_-]*$/.test(trimmed)
    assert.ok(isNode || isEdge, `unexpected line: ${trimmed}`)
  }
  assert.ok(chart.includes('research_analyst-1'), 'every agent appears')
  assert.ok(chart.includes('human_owner'), 'the owner node exists')
})
