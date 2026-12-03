// Blueprint assembly.
//
// Three schema-validated model calls (core narrative, team design, brain
// preview) plus code-computed scores. Scores never touch the model: they are
// computed in scoring.ts and handed TO the writer for explanation only.

import { generate, type GenerateResult } from './llm.ts'
import { BlueprintCoreSchema, type BlueprintCore } from './schemas.ts'
import { BLUEPRINT_SYSTEM_PROMPT } from './prompts/blueprint-system.ts'
import { runTeamDesign, buildTeamMermaid, type TeamContext, type TeamResult } from './team.ts'
import { runBrainPreview, type BrainContext } from './brain.ts'
import { buildWorkflows, computeScores, type ScoringConfig, type ScoreInputs, type WorkflowSeed } from './scoring.ts'
import { LINKS, LIMITS, SCORING, LLM_PROVIDER } from './config.ts'
import { detectIndustry } from './industry.ts'
import type {
  Answer,
  Blueprint,
  BrainMapEntry,
  DesignedAgent,
  FindingSet,
  ResearchBundle,
  RoadmapPhase,
  Workflow,
} from './types.ts'

export type BlueprintInput = {
  runId: string
  domain: string
  research: ResearchBundle
  findingSet: FindingSet
  answers: Answer[]
  workflowSeeds: WorkflowSeed[]
  scoreInputs: ScoreInputs
  /** Optional pre-audit calibration answers from the visitor. */
  calibration?: { team_size?: string; primary_bottleneck?: string; tool_stack?: string[] }
  /** Set when the run could only be partially produced. */
  partial?: boolean
  warnings?: string[]
}

export type BlueprintOutcome = {
  blueprint: Blueprint
  modelsUsed: { tier: string; model: string; calls: number; costUsd: number }[]
}

function buildCorePrompt(input: BlueprintInput, workflows: Workflow[], scores: ReturnType<typeof computeScores>): string {
  const answered = input.answers.filter((answer) => !answer.skipped && answer.value)
  const roleIds = [
    'orchestrator',
    'research_analyst',
    'proposal_writer',
    'onboarding_coordinator',
    'reporting_analyst',
    'knowledge_curator',
    'inbox_triage',
    'quality_reviewer',
    'crm_steward',
    'grant_researcher',
    'regulatory_coordinator',
    'case_law_analyst',
    'data_room_analyst',
    'field_ops_coordinator',
    'product_ops_analyst',
  ]
  const answerValue = (key: string): string | null => answered.find((answer) => answer.key === key)?.value ?? null
  const hasCalibration = Boolean(input.calibration && Object.values(input.calibration).some((value) => value))
  // Org-shaping answers the new questionnaire collects. They reach the model
  // raw via VISITOR ANSWERS; these lines make the model act on them.
  const departmentFocus = answerValue('department_focus')
  const autonomy = answerValue('agent_autonomy')
  const oversightOwner = answerValue('oversight_owner')
  // Tailoring that used to come from pre-audit calibration; now derived from
  // the gap answers so the guidance survives without the removed calibrate step.
  const bottleneck = answerValue('bottleneck')
  const teamSize = answerValue('team_size')
  const tools = answerValue('tools')

  return [
    `Company: ${input.domain}`,
    ...industryLines(input),
    '',
    'READINESS SCORES (already computed in code; explain them, never recalculate):',
    `- Overall: ${scores.overall}/100${scores.preliminary ? ' (preliminary: mostly website evidence)' : ''}`,
    ...scores.dimensions.map((dimension) => `  - ${dimension.label}: ${dimension.score}/100 — ${dimension.explanation}`),
    '',
    'WORKFLOWS (classification is final; copy it exactly):',
    workflows
      .map(
        (workflow) =>
          `- [${workflow.id}] ${workflow.name} — classification: ${workflow.classification}, potential ${workflow.automationPotential}/100, ${workflow.weeklyHours ?? '?'} hrs/week. ${workflow.rationale}`,
      )
      .join('\n'),
    '',
    'FINDINGS:',
    input.findingSet.findings.length
      ? input.findingSet.findings
          .slice(0, 40)
          .map(
            (finding) =>
              `- [${finding.id}] (${finding.group}) ${finding.label}: ${finding.value} (${finding.evidence.source_type}, ${finding.evidence.source_url})`,
          )
          .join('\n')
      : '(none)',
    '',
    'VISITOR ANSWERS:',
    answered.length ? answered.map((answer) => `- ${answer.key}: ${answer.value}`).join('\n') : '(none)',
    '',
    ...(input.calibration && Object.values(input.calibration).some((value) => value)
      ? [
          'PRE-AUDIT CALIBRATION (use these to tailor the blueprint):',
          `- Team size: ${input.calibration.team_size ?? 'not specified'}`,
          `- Primary bottleneck: ${input.calibration.primary_bottleneck ?? 'not specified'}`,
          `- Tool stack: ${(input.calibration.tool_stack ?? []).join(', ') || 'not specified'}`,
          'Make the agent whose charter matches the primary bottleneck Agent #1 (the first build step). Scale weekly-hour '
          + 'estimates by team size (smaller teams run fewer hours, larger teams more). Wire the named tools into the 14-day '
          + 'roadmap and the starter agent.skill.md preview where relevant.',
          '',
        ]
      : []),
    ...(departmentFocus || autonomy || oversightOwner
      ? [
          'ORG PRIORITIES (from the visitor’s answers; respect them in the roadmap and the team):',
          ...(departmentFocus ? [`- Departments to help first, in this order: ${departmentFocus}.`] : []),
          ...(autonomy ? [`- Autonomy the visitor wants: ${autonomy}. Apply it as the design’s default autonomy level.`] : []),
          ...(oversightOwner ? [`- Accountable owner for the agents: ${oversightOwner} (a job title, never a person’s name).`] : []),
          '',
        ]
      : []),
    ...(!hasCalibration && (bottleneck || teamSize || tools)
      ? [
          'TAILORING (derived from the visitor’s answers):',
          ...(bottleneck
            ? [`- Make the agent whose charter matches this bottleneck Agent #1, the first build step: ${bottleneck}`]
            : []),
          ...(teamSize ? ['- Scale weekly-hour estimates by team size: smaller teams run fewer hours, larger teams more.'] : []),
          ...(tools ? [`- Wire these named tools into the 14-day roadmap where relevant: ${tools}`] : []),
          '',
        ]
      : []),
    `ALLOWED agent ids (role library): ${roleIds.join(', ')}`,
    'Reply with one JSON object only.',
  ].join('\n')
}

/**
 * The detected industry, surfaced explicitly so the narrative speaks the
 * industry's language instead of defaulting to a generic services firm.
 */
function industryLines(input: BlueprintInput): string[] {
  const industry = detectIndustry({ domain: input.domain, findings: input.findingSet.findings })
  if (!industry) return []
  return [
    `DETECTED INDUSTRY: ${industry.label}. ${industry.hint}`,
    'Every section must read as if written for this industry, not for a generic services firm.',
  ]
}

function toRoadmap(core: BlueprintCore): RoadmapPhase[] {
  return core.roadmap.map((phase) => ({
    phase: phase.phase,
    title: phase.title,
    goals: phase.goals,
    agents: phase.agents,
    brain_needed: phase.brain_needed,
  }))
}

function toBrainMap(core: BlueprintCore): BrainMapEntry[] {
  return core.brain_map.map((entry) => ({
    name: entry.name,
    exists: entry.exists,
    detail: entry.detail,
    only_company_can_supply: entry.only_company_can_supply,
  }))
}

/** High-sensitivity workflow ids, from the visitor's data-sensitivity answer. */
function highSensitivityIds(workflows: Workflow[], answers: Answer[]): string[] {
  const answer = answers.find((entry) => entry.key === 'data_sensitivity' && !entry.skipped)
  const high = answer?.value === 'high'
  return high ? workflows.map((workflow) => workflow.id) : []
}

/**
 * Produce the full blueprint. Degrades in stages:
 *   core fails -> minimal narrative from scores alone
 *   team fails -> a minimal built-in team from the role library
 *   brain fails -> honest "needs input" cards
 */
export async function buildBlueprint(input: BlueprintInput): Promise<BlueprintOutcome> {
  const config: ScoringConfig = SCORING
  const workflows = buildWorkflows(input.workflowSeeds, config)
  const scores = computeScores(input.scoreInputs, config, workflows)

  const modelsUsed: BlueprintOutcome['modelsUsed'] = []
  const track = (tier: string, model: string, costUsd: number, calls = 1) => {
    const existing = modelsUsed.find((entry) => entry.model === model && entry.tier === tier)
    if (existing) {
      existing.calls += calls
      existing.costUsd = Math.round((existing.costUsd + costUsd) * 1e6) / 1e6
    } else {
      modelsUsed.push({ tier, model, calls, costUsd })
    }
  }

  /* ---- 1. Core narrative ------------------------------------------------ */
  let core: BlueprintCore | null = null
  let partial = Boolean(input.partial)
  try {
    const result: GenerateResult<BlueprintCore> = await generate({
      tier: 'blueprint',
      system: BLUEPRINT_SYSTEM_PROMPT,
      user: buildCorePrompt(input, workflows, scores),
      schema: BlueprintCoreSchema,
      runId: input.runId,
      label: 'blueprint-core',
      temperature: 0.4,
      maxTokens: 3_000,
    })
    core = result.data
    track('blueprint', result.model, result.costUsd)
  } catch (error) {
    // Log the failure reason server-side (never the prompt or the answer).
    console.error(
      '[org-audit] blueprint core failed:',
      error instanceof Error ? `${error.name}:${(error as { code?: string }).code ?? ''} ${error.message}` : String(error),
    )
    partial = true
    core = fallbackCore(input, workflows, scores.overall)
  }

  /* ---- 2. Agent team + brain preview, in parallel ----------------------- */
  // Pace the calls. Groq shares an 8k-per-minute window across the blueprint
  // calls, and a burst trips a 429 that pushes us onto the weaker fallback
  // model; a pause after the core call lets the window drain. Other providers
  // (NVIDIA NIM, Ollama) have no such window.
  //
  // Team and brain are independent of each other and of the core narrative,
  // so they run concurrently with a short stagger: two prompts landing in the
  // same minute would otherwise trip the shared window.
  const paceMs = LLM_PROVIDER === 'groq' ? 8_000 : 0
  if (paceMs) await new Promise((resolve) => setTimeout(resolve, paceMs))

  const teamContext: TeamContext = {
    runId: input.runId,
    domain: input.domain,
    findings: input.findingSet.findings,
    workflows,
    answers: input.answers,
    allowedRefs: [
      ...workflows.map((workflow) => workflow.id),
      ...input.findingSet.findings.map((finding) => finding.id),
    ],
    highSensitivityWorkflowIds: highSensitivityIds(workflows, input.answers),
    calibration: input.calibration,
  }

  const brainContext: BrainContext = {
    runId: input.runId,
    domain: input.domain,
    findings: input.findingSet.findings,
    answers: input.answers,
    allowedRefs: input.findingSet.findings.map((finding) => finding.id),
  }

  const [teamOutcome, brainOutcome] = await Promise.all([
    runTeamDesign(teamContext),
    (async () => {
      // Stagger the second call so the two prompts do not hit the shared
      // Groq tokens-per-minute window at the same instant.
      const staggerMs = LLM_PROVIDER === 'groq' ? 3_000 : 0
      if (staggerMs) await new Promise((resolve) => setTimeout(resolve, staggerMs))
      return runBrainPreview(brainContext)
    })(),
  ])

  let teamResult = teamOutcome
  if (teamResult) track('blueprint', teamResult.model, teamResult.costUsd)
  if (!teamResult) {
    partial = true
    teamResult = fallbackTeam(input, workflows)
    track('fallback', 'built-in', 0)
  }

  const brainResult = brainOutcome
  if (brainResult) track('blueprint', brainResult.model, brainResult.costUsd)
  if (!brainResult) partial = true

  /* ---- 4. Assemble ------------------------------------------------------ */
  const bookingUrl = withRunId(LINKS.bookingUrl, input.runId)

  const blueprint: Blueprint = {
    runId: input.runId,
    domain: input.domain,
    generatedAt: new Date().toISOString(),
    executiveSummary: core.executive_summary,
    scores,
    workflows,
    team: teamResult!.team,
    brainCards: brainResult?.cards ?? [],
    workflowBrainMap: toBrainMap(core),
    roadmap: toRoadmap(core),
    risksAndGuardrails: core.risks_and_guardrails,
    whatWeNeedFromYou: core.what_we_need_from_you,
    nextStep: { text: core.next_step, bookingUrl },
    automationRecipes: (core.automation_recipes ?? []).map((recipe) => ({
      ...recipe,
      estimated_hours_saved_per_week: recipe.estimated_hours_saved_per_week.trim() || 'Needs estimating with the team',
    })),
    model: modelsUsed.find((entry) => entry.tier === 'blueprint')?.model,
    costUsd: Math.round(modelsUsed.reduce((sum, entry) => sum + entry.costUsd, 0) * 1e6) / 1e6,
    ...(partial ? { partial: true } : {}),
  }

  return { blueprint, modelsUsed }
}

/** Append the run id to a booking link so the call can be tied back to the run. */
export function withRunId(bookingUrl: string, runId: string): string {
  try {
    const url = new URL(bookingUrl)
    url.searchParams.set('org_audit_run', runId)
    return url.toString()
  } catch {
    return bookingUrl
  }
}

/** Minimal narrative when the model is unavailable: honest, score-grounded. */
function fallbackCore(
  input: BlueprintInput,
  workflows: Workflow[],
  overall: number,
): BlueprintCore {
  const strongest = [...workflows].sort((a, b) => b.automationPotential - a.automationPotential)[0]
  return {
    executive_summary: [
      `${input.domain} runs a service business with ${workflows.length} repeatable workflows identified from its public footprint.`,
      `Overall readiness for an agent workforce is ${overall} out of 100, which is a starting point rather than a verdict.`,
      strongest
        ? `${strongest.name} is the clearest first candidate: it is repeatable enough for an agent to carry with a person checking the output.`
        : 'The clearest first candidate will come from the workflows you confirm below.',
      'The Company Brain needs to exist before any agent does real work, starting with services and processes.',
      'A small team of three agents is a realistic first build for a company this size.',
      'We could not reach the model for a fuller write-up, so this summary is generated from the computed scores alone.',
    ].join(' '),
    workflow_map: workflows.map((workflow) => ({
      workflow: workflow.name,
      classification: workflow.classification,
      recommended_agent: 'orchestrator',
      why: workflow.rationale,
    })),
    brain_map: [
      { name: 'services', exists: 'partial', detail: 'Drafted from your public site.', only_company_can_supply: 'Exact scope, deliverables and what is in or out of a typical engagement.' },
      { name: 'past_work_and_cases', exists: 'partial', detail: 'Case studies found on the site, if any.', only_company_can_supply: 'The detail behind each case: numbers, context and what changed.' },
      { name: 'processes_and_sops', exists: 'missing', detail: 'Not found on the public site.', only_company_can_supply: 'How the work actually runs, step by step.' },
      { name: 'icp_and_objections', exists: 'partial', detail: 'Audience language found on the site.', only_company_can_supply: 'The real objections you hear on sales calls.' },
      { name: 'brand_voice', exists: 'missing', detail: 'Not found. Needs input from the company.', only_company_can_supply: 'How you want to sound in writing.' },
      { name: 'pricing_and_policies', exists: 'partial', detail: 'Published pricing, if any.', only_company_can_supply: 'Discount rules, payment terms and policy exceptions.' },
      { name: 'client_history', exists: 'missing', detail: 'Not found. Needs input from the company.', only_company_can_supply: 'Who the client is, what they bought and where things stand.' },
    ],
    roadmap: [
      { phase: '1-5', title: 'One agent, minimum brain', goals: ['Publish services and processes into one place', 'Start the first agent on a single repeatable workflow'], agents: ['orchestrator'], brain_needed: ['services', 'processes_and_sops'] },
      { phase: '6-10', title: 'Second agent and shared access', goals: ['Add a specialist agent', 'Agree what each agent may read and write'], agents: ['research_analyst'], brain_needed: ['past_work_and_cases', 'icp_and_objections'] },
      { phase: '11-14', title: 'Review cadence and handoff', goals: ['Add a third agent', 'Set the weekly review the team actually keeps', 'Hand the system over with a written maintenance routine'], agents: ['quality_reviewer'], brain_needed: ['brand_voice', 'pricing_and_policies'] },
    ],
    risks_and_guardrails: [
      'An agent quoting an out-of-date price: keep pricing in one reviewed place and require a human on anything client-facing.',
      'Knowledge drifting: a weekly review flags stale entries before they are used.',
    ],
    what_we_need_from_you: [
      'Your services, scope and pricing as they really are today.',
      'One written process for each workflow you want an agent to take on.',
    ],
    next_step: 'Book 15-minute scoping call and we will walk through building this as an AI-Native Org Build.',
    automation_recipes: [
      {
        name: 'Proposal draft from brief',
        targets: 'Slow proposal turnaround',
        trigger: 'New qualified lead or RFP received',
        steps: ['Pull past similar proposals from the brain', 'Draft a proposal using the firm template', 'Route to a human for pricing and final review'],
        connectors: ['Zapier', 'Google Docs', 'CRM'],
        human_review: 'A human checks pricing, scope and tone before anything is sent.',
        estimated_hours_saved_per_week: '3-6 hours',
      },
    ],
  }
}

/**
 * Minimal team when team generation fails: three agents straight from the
 * library, tied to real workflows, so the visitor still gets a usable design.
 */
function fallbackTeam(
  input: BlueprintInput,
  workflows: Workflow[],
): TeamResult {
  const first = workflows[0]
  const second = workflows[1]
  const lead: DesignedAgent = {
    id: 'orchestrator',
    name: 'Agent Team Lead',
    mission: `Coordinate the agent team for ${input.domain} and keep every review gate in place.`,
    owner_role: 'Founder or Managing Partner',
    trigger: 'Start of day and whenever an agent finishes a job',
    cadence: 'Daily',
    inputs: ['Company Brain: processes', 'Company Brain: services', 'Work queue'],
    outputs: ['Prioritised work queue', 'Escalations to the owner'],
    tools_and_integrations: ['Task queue', 'Team chat', 'Shared documents'],
    skills: [
      'Routing work to the right specialist agent',
      'Summarising the queue and open escalations for the owner',
      'Spotting stalled reviews and nudging the accountable human',
    ],
    recommended_tools: [
      { tool: 'Task queue', use: 'Track queued jobs, owners and due dates' },
      { tool: 'Team chat', use: 'Reach the accountable human for approvals' },
    ],
    autonomy_level: 'suggests',
    human_review_gate: 'The owner approves anything that leaves the company or touches a client.',
    handoffs: first
      ? [{ to: first.id, from: 'orchestrator', passes: 'A queued job with its context and due date' }]
      : [],
    existing_metric: 'needs defining',
    risks_and_guardrails: ['Routing work to the wrong specialist', 'Holding approvals too long'],
    effort: 'medium',
    dependencies: ['A written process for each workflow'],
    evidence_refs: first ? [first.id] : workflows.map((workflow) => workflow.id),
  }

  const specialist = (id: string, name: string, mission: string, workflow?: Workflow): DesignedAgent => ({
    id,
    name,
    mission,
    owner_role: 'Account Lead',
    trigger: workflow ? `New work in: ${workflow.name}` : 'New enquiry',
    cadence: 'Per request',
    inputs: ['Company Brain: services', 'Company Brain: past work and cases'],
    outputs: ['Draft work for review'],
    tools_and_integrations: ['Document editor', 'Shared documents'],
    skills: ['Sourcing and summarising background material', 'Attaching sources to every claim'],
    recommended_tools: [
      { tool: 'Document editor', use: 'Draft work for review' },
      { tool: 'Shared documents', use: 'Read the Company Brain collections' },
    ],
    autonomy_level: 'drafts',
    human_review_gate: 'A human reads the output and checks it before it is used.',
    handoffs: [{ to: 'orchestrator', from: id, passes: 'Draft output with its sources' }],
    existing_metric: 'needs defining',
    risks_and_guardrails: ['Working from a source that has changed'],
    effort: 'low',
    dependencies: ['Services and process collections in the Company Brain'],
    evidence_refs: workflow ? [workflow.id] : workflows.map((entry) => entry.id),
  })

  const agents: DesignedAgent[] = [
    lead,
    specialist('research-analyst', 'Research Analyst', `Gather and summarise the background ${input.domain} needs before work starts, with sources attached.`, first),
    specialist('quality-reviewer', 'Quality Reviewer', `Check drafted work against ${input.domain}'s standards before a person sees it.`, second),
  ].filter((agent) => agent.evidence_refs.length > 0)

  const departments = [
    {
      name: 'leadership' as const,
      focus: 'Owns what gets automated next, the review gates, and anything that leaves the company.',
      agents: ['orchestrator'],
    },
    {
      name: 'operations' as const,
      focus: 'Runs the day-to-day workflows the first agents take on.',
      agents: [],
    },
    {
      name: 'agent_workforce' as const,
      focus: 'Houses the agents themselves: their jobs, limits and weekly review.',
      agents: agents.filter((agent) => agent.id !== 'orchestrator').map((agent) => agent.id),
    },
  ]
  const toolRecommendations = [
    {
      category: 'Knowledge base',
      why: 'Where the Company Brain collections live so every agent reads the same facts.',
      examples: ['Notion', 'GitHub', 'Google Docs'],
    },
    {
      category: 'Task and queue tracking',
      why: 'Gives the lead agent a work queue and the owner a place to see it.',
      examples: ['ClickUp', 'Asana', 'Linear'],
    },
    {
      category: 'Team chat',
      why: 'Where review gates and escalations reach the accountable human.',
      examples: ['Slack', 'Microsoft Teams'],
    },
  ]
  const mermaidTeam = { agents, departments, team_map_mermaid: '' }

  return {
    team: {
      agents,
      departments,
      tool_recommendations: toolRecommendations,
      team_map_mermaid: buildTeamMermaid(mermaidTeam),
      shared_brain_access_rules: [
        'Every agent may read the services and processes collections.',
        'Only the lead agent writes to the work queue; a human approves every change to a stored fact.',
      ],
      escalation_path: 'Any output that leaves the company, or any figure a client would see, goes back to the accountable human before it is sent.',
      review_cadence: 'A short weekly review of agent output, plus a check on anything client-facing as it happens.',
      build_order: agents.map((agent) => ({
        agent_id: agent.id,
        minimum_brain: 'Services and one written process for the workflow it takes on.',
      })),
      top_three: agents.slice(0, 3).map((agent) => ({
        agent_id: agent.id,
        why: 'Chosen because it is tied to a real workflow and needs the least new knowledge to start.',
      })),
    },
    model: 'built-in',
    costUsd: 0,
    issues: [],
    droppedAgents: [],
  }
}
