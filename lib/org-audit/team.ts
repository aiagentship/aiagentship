// Agent team design.
//
// The model picks agents ONLY from role-library.json and adapts them to the
// company's real workflows; validateTeam() then enforces the design rules in
// code (every agent tied to a workflow or evidence, one lead, review gates on
// sensitive work, no production prompts).

import { generate, type GenerateResult } from './llm.ts'
import { TeamDesignSchema, validateTeam, type TeamDesignParsed, type TeamValidationIssue } from './schemas.ts'
import { TEAM_SYSTEM_PROMPT } from './prompts/team-system.ts'
import { LIMITS } from './config.ts'
import { detectIndustry } from './industry.ts'
import roleLibrary from './role-library.json' with { type: 'json' }
import type { Answer, Finding, Workflow, DesignedAgent, TeamDesign } from './types.ts'

export type RoleEntry = {
  id: string
  title: string
  missionTemplate: string
  ownerRole: string
  typicalTrigger: string
  typicalCadence: string
  inputs: string[]
  outputs: string[]
  tools: string[]
  /** Concrete capabilities the agent needs; never tool names. */
  skills: string[]
  autonomyDefault: string
  reviewGate: string
  effort: 'low' | 'medium' | 'high'
  bestForWorkflowTags: string[]
  existingMetric: string
  risks: string[]
}

export type RoleLibrary = { version: number; roles: RoleEntry[]; $format?: string }

/** The role library the engine runs against (edit role-library.json to change it). */
export function loadRoleLibrary(): RoleLibrary {
  return roleLibrary as RoleLibrary
}

export type TeamContext = {
  runId: string
  domain: string
  findings: Finding[]
  workflows: Workflow[]
  answers: Answer[]
  /** Evidence + workflow ids the model may reference. */
  allowedRefs: string[]
  /** Workflow ids whose data sensitivity is high (4-5 on the 0-5 scale). */
  highSensitivityWorkflowIds: string[]
  /** Optional pre-audit calibration answers (team size, bottleneck, tool stack). */
  calibration?: { team_size?: string; primary_bottleneck?: string; tool_stack?: string[] }
}

function summariseFindings(findings: Finding[], limit = 8): string {
  return findings
    .slice(0, limit)
    .map((finding) => `- [${finding.id}] (${finding.group}) ${finding.label}: ${finding.value}`)
    .join('\n')
}

function summariseWorkflows(workflows: Workflow[]): string {
  if (!workflows.length) return '(none)'
  return workflows
    .map(
      (workflow) =>
        `- [${workflow.id}] ${workflow.name} — ${workflow.classification}, ${workflow.automationPotential}/100, ${workflow.weeklyHours ?? '?'} hrs/week`,
    )
    .join('\n')
}

function summariseAnswers(answers: Answer[]): string {
  const answered = answers.filter((answer) => !answer.skipped && answer.value)
  if (!answered.length) return '(no answers provided)'
  return answered.map((answer) => `- ${answer.key}: ${answer.value}`).join('\n')
}

/**
 * The org-shaping gap answers (departments, autonomy, oversight owner),
 * surfaced explicitly so the design respects them instead of burying them in
 * the raw answer list. Returns [] when none were answered.
 */
function orgPriorities(answers: Answer[]): string[] {
  const pick = (key: string): string | null =>
    answers.find((entry) => entry.key === key && !entry.skipped && entry.value)?.value ?? null
  const departments = pick('department_focus')
  const autonomy = pick('agent_autonomy')
  const owner = pick('oversight_owner')
  if (!departments && !autonomy && !owner) return []
  return [
    'ORG PRIORITIES (respect these in the design):',
    ...(departments
      ? [`- Departments to help first (the visitor chose these, so they apply): ${departments}. Include each in the department map, plus any others the analysis adds. Every agent belongs under exactly one.`]
      : []),
    ...(autonomy
      ? [`- Autonomy the visitor wants: ${autonomy}. Use it as the default autonomy_level (if unsure, choose per role), always lowered for sensitive work.`]
      : []),
    ...(owner
      ? [`- Accountable owner: ${owner}. Use this job title as owner_role where it fits; never a person’s name.`]
      : []),
    '',
  ]
}

/**
 * The detected industry, surfaced explicitly so the design speaks the
 * industry's language instead of defaulting to a generic services firm.
 */
function industryLines(ctx: TeamContext): string[] {
  const industry = detectIndustry({ domain: ctx.domain, findings: ctx.findings })
  if (!industry) return []
  return [
    `DETECTED INDUSTRY: ${industry.label}. ${industry.hint}`,
    'Agent names, missions, skills, tools and departments must read as if written by someone who works in this industry.',
    '',
  ]
}

export function buildTeamPrompt(ctx: TeamContext, library: RoleLibrary = loadRoleLibrary()): string {
  // inputs/outputs are deliberately left out: they are generic per role, and
  // every token of prompt counts against Groq's 8k-per-minute window and eats
  // into the completion budget the team JSON needs.
  const roles = library.roles.map((role) => ({
    id: role.id,
    title: role.title,
    missionTemplate: role.missionTemplate,
    ownerRole: role.ownerRole,
    tools: role.tools,
    skills: role.skills,
  }))

  return [
    `Company: ${ctx.domain}`,
    ...industryLines(ctx),
    `Agents to design: 3 to 4 for most companies (never more than 6), including exactly one lead.`,
    '',
    'ROLE LIBRARY (choose only from these ids):',
    // Compact JSON: the pretty-printed form roughly doubles the token cost of
    // the library, and this prompt shares an 8k-token-per-minute window.
    JSON.stringify(roles),
    '',
    'WORKFLOWS:',
    summariseWorkflows(ctx.workflows),
    '',
    'FINDINGS (id = evidence ref):',
    summariseFindings(ctx.findings),
    '',
    'VISITOR ANSWERS:',
    summariseAnswers(ctx.answers),
    '',
    ...orgPriorities(ctx.answers),
    ...(ctx.calibration && Object.values(ctx.calibration).some((value) => value)
      ? [
          'PRE-AUDIT CALIBRATION (use these to tailor the design):',
          `- Team size: ${ctx.calibration.team_size ?? 'not specified'}`,
          `- Primary bottleneck: ${ctx.calibration.primary_bottleneck ?? 'not specified'}`,
          `- Tool stack the visitor already uses: ${(ctx.calibration.tool_stack ?? []).join(', ') || 'not specified'}`,
          'Prefer tools from the visitor’s stated stack in recommended_tools and tool_recommendations. '
          + 'Make the department and agent that match the primary bottleneck the first build step.',
          '',
        ]
      : []),
    `ALLOWED evidence_refs (only these may be referenced): ${ctx.allowedRefs.join(', ') || '(none)'}`,
    ctx.highSensitivityWorkflowIds.length
      ? `HIGH-SENSITIVITY workflows: ${ctx.highSensitivityWorkflowIds.join(', ')}. Agents tied to these need a real review gate and autonomy "suggests" or "drafts".`
      : '',
    '',
    'Reply with one JSON object only.',
  ]
    .filter(Boolean)
    .join('\n')
}

export type TeamResult = {
  team: TeamDesign
  model: string
  costUsd: number
  issues: TeamValidationIssue[]
  /** Agents dropped because they could not be repaired. */
  droppedAgents: string[]
}

/**
 * Generate the team design, then enforce the design rules in code.
 * Invalid agents are dropped (never shipped) and the result degrades to
 * whatever remains, down to a minimal fallback team.
 */
export async function runTeamDesign(ctx: TeamContext): Promise<TeamResult | null> {
  const library = loadRoleLibrary()
  const allowedRoles = new Set(library.roles.map((role) => role.id))

  let result: GenerateResult<TeamDesignParsed>
  try {
    result = await generate({
      tier: 'blueprint',
      system: TEAM_SYSTEM_PROMPT,
      user: buildTeamPrompt(ctx, library),
      schema: TeamDesignSchema,
      runId: ctx.runId,
      label: 'team-design',
      temperature: 0.3,
      maxTokens: 3_500,
      reasoningEffort: 'low',
    })
  } catch (error) {
    // Log the failure reason server-side (never the prompt or the answer).
    console.error(
      '[org-audit] team design failed:',
      error instanceof Error ? `${error.name}:${(error as { code?: string }).code ?? ''} ${error.message}` : String(error),
    )
    return null
  }

  let team = result.data
  let issues = validateTeam(team, {
    workflowIds: ctx.workflows.map((workflow) => workflow.id),
    evidenceIds: ctx.findings.map((finding) => finding.id),
    highSensitivityWorkflowIds: ctx.highSensitivityWorkflowIds,
  })

  const dropped: string[] = []

  // Repair pass in code: drop agents that break a hard rule, then re-validate.
  if (issues.length) {
    const offenders = new Set(
      issues.filter((issue) => issue.agentId !== '(team)').map((issue) => issue.agentId),
    )
    if (offenders.size && team.agents.length - offenders.size >= LIMITS.minAgents) {
      team = {
        ...team,
        agents: team.agents.filter((agent) => !offenders.has(agent.id)),
        build_order: team.build_order.filter((entry) => !offenders.has(entry.agent_id)),
        top_three: team.top_three.filter((entry) => !offenders.has(entry.agent_id)),
      }
      dropped.push(...offenders)
      issues = validateTeam(team, {
        workflowIds: ctx.workflows.map((workflow) => workflow.id),
        evidenceIds: ctx.findings.map((finding) => finding.id),
        highSensitivityWorkflowIds: ctx.highSensitivityWorkflowIds,
      })
    }
  }

  // Agents must come from the role library: strip any invented role.
  const outsideLibrary = team.agents.filter((agent) => {
    const base = agent.id.split('-')[0]
    return !allowedRoles.has(base) && !allowedRoles.has(agent.id)
  })
  if (outsideLibrary.length && team.agents.length - outsideLibrary.length >= LIMITS.minAgents) {
    for (const agent of outsideLibrary) dropped.push(agent.id)
    team = {
      ...team,
      agents: team.agents.filter((agent) => !outsideLibrary.some((bad) => bad.id === agent.id)),
      build_order: team.build_order.filter(
        (entry) => !outsideLibrary.some((bad) => bad.id === entry.agent_id),
      ),
      top_three: team.top_three.filter(
        (entry) => !outsideLibrary.some((bad) => bad.id === entry.agent_id),
      ),
    }
  }

  if (!team.agents.length) return null

  const normalised: TeamDesign = {
    agents: team.agents.map(normaliseAgent),
    departments: (team.departments ?? []).slice(0, 12),
    tool_recommendations: (team.tool_recommendations ?? []).slice(0, 5),
    team_map_mermaid: buildTeamMermaid(team),
    shared_brain_access_rules: team.shared_brain_access_rules,
    escalation_path:
      team.escalation_path.trim() ||
      'Any output that leaves the company, or any figure a client would see, goes back to the accountable human before it is sent.',
    review_cadence: team.review_cadence.trim() || 'A short weekly review of agent output, plus a live check on anything client-facing.',
    build_order: team.build_order,
    top_three: team.top_three,
  }

  return {
    team: normalised,
    model: result.model,
    costUsd: result.costUsd,
    issues,
    droppedAgents: [...new Set(dropped)],
  }
}

/** Fill defaults and cap array sizes so one wild field cannot break the page. */
function normaliseAgent(agent: DesignedAgent): DesignedAgent {
  return {
    ...agent,
    inputs: agent.inputs.slice(0, 8),
    outputs: agent.outputs.slice(0, 8),
    tools_and_integrations: agent.tools_and_integrations.slice(0, 8),
    skills: (agent.skills ?? []).slice(0, 5),
    recommended_tools: (agent.recommended_tools ?? []).slice(0, 4),
    human_review_gate: agent.human_review_gate.trim() || 'A human reviews the output before it is used or sent.',
    handoffs: agent.handoffs.slice(0, 12),
    risks_and_guardrails: agent.risks_and_guardrails.slice(0, 6),
    dependencies: agent.dependencies.slice(0, 8),
    evidence_refs: agent.evidence_refs.slice(0, 10),
    existing_metric: agent.existing_metric.trim() || 'needs defining',
  }
}

/**
 * Build the team diagram deterministically from the team data instead of
 * trusting the model's Mermaid. The model's version caused parse errors
 * (quoted labels as node tokens, stray punctuation), so every node and edge
 * here is emitted by code: safe ids, quoted labels, no edge labels.
 */
type MermaidTeam = {
  agents: Pick<DesignedAgent, 'id' | 'name' | 'owner_role' | 'handoffs'>[]
  departments: { name: string; agents: string[] }[]
}

export function buildTeamMermaid(team: MermaidTeam): string {
  const agents = team.agents ?? []
  if (!agents.length) return ''

  // Safe Mermaid node ids: letters, digits, underscore and hyphen only.
  const safeId = (raw: string): string => {
    const cleaned = String(raw ?? '').replace(/[^a-zA-Z0-9_-]/g, '_')
    return cleaned && /^[a-zA-Z_]/.test(cleaned) ? cleaned : `n_${cleaned}`
  }
  const label = (raw: string): string =>
    String(raw ?? '').replace(/["<>]/g, '').replace(/\s+/g, ' ').trim().slice(0, 60)

  const idMap = new Map<string, string>()
  for (const agent of agents) {
    idMap.set(agent.id, safeId(agent.id))
  }
  const resolve = (raw: string): string | null => {
    if (idMap.has(raw)) return idMap.get(raw)!
    return null
  }

  const lead = agents.find((agent) => /orchestrator|lead/i.test(agent.id)) ?? agents[0]
  const ownerId = 'human_owner'
  const lines: string[] = [
    'graph TD',
    `  ${ownerId}["Accountable owner: ${label(lead.owner_role)}"]`,
  ]

  // Departments become subgraphs; agents the model left unassigned render outside.
  const assigned = new Set<string>()
  const departments = (team.departments ?? []).filter((department) =>
    (department.agents ?? []).some((agentId) => idMap.has(agentId)),
  )
  departments.forEach((department, index) => {
    lines.push(`  subgraph dept_${index}["${label(department.name)}"]`)
    for (const agentId of department.agents) {
      if (!idMap.has(agentId) || assigned.has(agentId)) continue
      const agent = agents.find((entry) => entry.id === agentId)!
      lines.push(`    ${idMap.get(agentId)}["${label(agent.name)}"]`)
      assigned.add(agentId)
    }
    lines.push('  end')
  })
  for (const agent of agents) {
    if (assigned.has(agent.id)) continue
    lines.push(`  ${idMap.get(agent.id)}["${label(agent.name)}"]`)
  }

  // Edges: the owner drives the lead; handoffs between agents, or back to the
  // owner when the handoff target is a human. Deduplicated, capped.
  const seen = new Set<string>([`${ownerId}|${idMap.get(lead.id)}`])
  const edge = (from: string, to: string): void => {
    const key = `${from}|${to}`
    if (seen.has(key) || from === to) return
    seen.add(key)
    lines.push(`  ${from} --> ${to}`)
  }
  edge(ownerId, idMap.get(lead.id)!)
  for (const agent of agents) {
    for (const handoff of agent.handoffs ?? []) {
      const from = resolve(handoff.from) ?? idMap.get(agent.id)!
      const to = resolve(handoff.to) ?? ownerId
      edge(from, to)
    }
  }

  return lines.join('\n')
}
