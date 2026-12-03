// Exports for the results page: Markdown and framework-neutral JSON.
// Both are generated from the stored blueprint only; nothing is re-asked of a model.

import { labelForClass } from './scoring.ts'
import type { Blueprint, DesignedAgent, Scores, Workflow } from './types.ts'

const heading = (level: 1 | 2 | 3, text: string): string =>
  `${'#'.repeat(level)} ${text}\n`

const bullet = (items: string[]): string => items.map((item) => `- ${item}`).join('\n')

function scoreLine(label: string, score: number, explanation: string): string {
  return `- **${label}: ${score}/100**. ${explanation}`
}

function workflowLine(workflow: Workflow): string {
  const hours =
    workflow.estimatedHoursSavedPerWeek !== null
      ? `Estimated ${workflow.estimatedHoursSavedPerWeek} hours a week back (${workflow.hoursSavedFormula})`
      : 'Hours saved need your weekly hours to estimate'
  return [
    `### ${workflow.name}`,
    `- Classification: ${labelForClass(workflow.classification)}`,
    `- Automation potential: ${workflow.automationPotential}/100`,
    `- Why: ${workflow.rationale}`,
    `- ${hours}`,
  ].join('\n')
}

function agentSection(agent: DesignedAgent): string {
  return [
    `### ${agent.name}`,
    `- Mission: ${agent.mission}`,
    `- Accountable human: ${agent.owner_role}`,
    `- Trigger: ${agent.trigger}`,
    `- Cadence: ${agent.cadence}`,
    `- Inputs: ${agent.inputs.join('; ')}`,
    `- Outputs: ${agent.outputs.join('; ')}`,
    `- Tools: ${agent.tools_and_integrations.join('; ')}`,
    `- Skills: ${(agent.skills ?? []).join('; ')}`,
    `- Suggested tools: ${(agent.recommended_tools ?? []).map((entry) => `${entry.tool} (${entry.use})`).join('; ') || 'none named'}`,
    `- Autonomy: ${agent.autonomy_level}`,
    `- review gate: ${agent.human_review_gate}`,
    `- Handoffs: ${agent.handoffs.map((handoff) => `${handoff.from} → ${handoff.to}: ${handoff.passes}`).join('; ') || 'none'}`,
    `- Measure it uses: ${agent.existing_metric}`,
    `- Risks and guardrails: ${agent.risks_and_guardrails.join('; ')}`,
    `- Effort: ${agent.effort}`,
    `- Depends on: ${agent.dependencies.join('; ') || 'nothing'}`,
    `- Linked to: ${agent.evidence_refs.join(', ')}`,
  ].join('\n')
}

export function blueprintToMarkdown(blueprint: Blueprint, options: { emailConfirmed: boolean }): string {
  const { scores, team, brainCards } = blueprint
  const lines: string[] = []

  lines.push(heading(1, `AI-Native Org Blueprint: ${blueprint.domain}`))
  lines.push(`Generated ${new Date(blueprint.generatedAt).toLocaleDateString('en-GB')} · Run ${blueprint.runId}`)
  if (scores.preliminary) lines.push('')
  lines.push('')
  lines.push(`> ${scores.note}`)
  lines.push('')

  lines.push(heading(2, 'Executive summary'))
  lines.push(blueprint.executiveSummary)
  lines.push('')

  lines.push(heading(2, 'Readiness scores'))
  lines.push(`**Overall: ${scores.overall}/100**`)
  lines.push('')
  lines.push(scores.dimensions.map((dimension) => scoreLine(dimension.label, dimension.score, dimension.explanation)).join('\n'))
  lines.push('')

  lines.push(heading(2, 'Workflow map'))
  lines.push(blueprint.workflows.map(workflowLine).join('\n\n'))
  lines.push('')

  lines.push(heading(2, 'Company Brain map'))
  for (const entry of blueprint.workflowBrainMap ?? []) {
    lines.push(`### ${entry.name}`)
    lines.push(`- State: ${entry.exists}`)
    lines.push(`- What is there: ${entry.detail}`)
    lines.push(`- Only the company can supply: ${entry.only_company_can_supply}`)
    lines.push('')
  }

  lines.push(heading(2, 'Department map'))
  const departments = team.departments ?? []
  if (departments.length) {
    for (const department of departments) {
      lines.push(heading(3, department.name.replace(/_/g, ' ')))
      lines.push(`- Focus: ${department.focus}`)
      lines.push(
        `- Agents stemming from this department: ${
          department.agents.length ? department.agents.join(', ') : 'none yet'
        }`,
      )
      lines.push('')
    }
  } else {
    lines.push('Not produced for this run.')
    lines.push('')
  }

  lines.push(heading(2, 'Agent team design'))
  lines.push(team.agents.map(agentSection).join('\n\n'))
  lines.push('')
  lines.push(heading(3, 'Team map'))
  lines.push('```mermaid')
  lines.push(team.team_map_mermaid)
  lines.push('```')
  lines.push('')
  lines.push(heading(3, 'Shared brain access rules'))
  lines.push(bullet(team.shared_brain_access_rules))
  lines.push('')
  lines.push(heading(3, 'Escalation path'))
  lines.push(team.escalation_path)
  lines.push('')
  lines.push(heading(3, 'Review cadence'))
  lines.push(team.review_cadence)
  lines.push('')
  lines.push(heading(3, 'Build order'))
  lines.push(team.build_order.map((entry) => {
    const agent = team.agents.find((candidate) => candidate.id === entry.agent_id)
    return `- **${agent?.name ?? entry.agent_id}**: ${entry.minimum_brain}`
  }).join('\n'))
  lines.push('')
  lines.push(heading(3, 'Start with these three'))
  lines.push(team.top_three.map((entry) => {
    const agent = team.agents.find((candidate) => candidate.id === entry.agent_id)
    return `- **${agent?.name ?? entry.agent_id}**: ${entry.why}`
  }).join('\n'))
  lines.push('')

  const toolRecommendations = team.tool_recommendations ?? []
  if (toolRecommendations.length) {
    lines.push(heading(3, 'Suggested tools for the organization'))
    lines.push(
      toolRecommendations
        .map((entry) => `- **${entry.category}**: ${entry.why} (examples: ${entry.examples.join(', ')})`)
        .join('\n'),
    )
    lines.push('')
  }

  lines.push(heading(2, '14-day roadmap'))
  for (const phase of blueprint.roadmap) {
    lines.push(heading(3, `Days ${phase.phase}: ${phase.title}`))
    lines.push(bullet(phase.goals))
    lines.push('')
    if (phase.agents.length) lines.push(`Agents: ${phase.agents.join(', ')}`)
    if (phase.brain_needed.length) lines.push(`Brain needed first: ${phase.brain_needed.join(', ')}`)
    lines.push('')
  }

  lines.push(heading(2, 'Risks and guardrails'))
  lines.push(bullet(blueprint.risksAndGuardrails))
  lines.push('')

  lines.push(heading(2, 'What we need from you'))
  lines.push(bullet(blueprint.whatWeNeedFromYou))
  lines.push('')

  if (options.emailConfirmed) {
    lines.push(heading(2, 'Company Brain preview'))
    lines.push('> Draft from public information. Anything missing says so.')
    lines.push('')
    for (const card of brainCards) {
      lines.push(heading(3, card.title))
      lines.push(card.content)
      if (card.status === 'draft_from_public_info') {
        lines.push('')
        lines.push(`_Sources: ${card.sources.map((source) => source.url).join(', ') || 'n/a'} · Confidence: ${card.confidence}_`)
      }
      lines.push('')
    }
  }

  lines.push(heading(2, 'Next step'))
  lines.push(blueprint.nextStep.text)
  lines.push('')
  lines.push(`[Book 15-minute scoping call](${blueprint.nextStep.bookingUrl})`)
  lines.push('')
  lines.push('---')
  lines.push('')
  lines.push('This audit is guidance based on public information and your answers. It does not guarantee outcomes.')
  lines.push('')

  return lines.join('\n')
}

/** Framework-neutral JSON: stable shape, no framework types, safe to import anywhere. */
export function blueprintToJson(blueprint: Blueprint): unknown {
  const scores: Scores = blueprint.scores
  return {
    format: 'ai-native-org-blueprint',
    formatVersion: 1,
    runId: blueprint.runId,
    domain: blueprint.domain,
    generatedAt: blueprint.generatedAt,
    model: blueprint.model ?? null,
    costUsd: blueprint.costUsd ?? null,
    partial: Boolean(blueprint.partial),
    disclaimer:
      'This audit is guidance based on public information and the answers provided. It does not guarantee outcomes.',
    executiveSummary: blueprint.executiveSummary,
    scores: {
      overall: scores.overall,
      preliminary: scores.preliminary,
      note: scores.note,
      dimensions: scores.dimensions.map((dimension) => ({
        key: dimension.key,
        label: dimension.label,
        score: dimension.score,
        explanation: dimension.explanation,
        inferredShare: dimension.inferredShare,
      })),
    },
    workflows: blueprint.workflows.map((workflow) => ({
      id: workflow.id,
      name: workflow.name,
      classification: workflow.classification,
      automationPotential: workflow.automationPotential,
      weeklyHours: workflow.weeklyHours,
      estimatedHoursSavedPerWeek: workflow.estimatedHoursSavedPerWeek,
      hoursSavedFormula: workflow.hoursSavedFormula,
      rationale: workflow.rationale,
      evidenceRefs: workflow.evidenceRefs,
    })),
    brainMap: blueprint.workflowBrainMap ?? [],
    agentTeam: {
      agents: blueprint.team.agents,
      departments: blueprint.team.departments ?? [],
      toolRecommendations: blueprint.team.tool_recommendations ?? [],
      map: blueprint.team.team_map_mermaid,
      accessRules: blueprint.team.shared_brain_access_rules,
      escalationPath: blueprint.team.escalation_path,
      reviewCadence: blueprint.team.review_cadence,
      buildOrder: blueprint.team.build_order,
      topThree: blueprint.team.top_three,
    },
    roadmap: blueprint.roadmap,
    risksAndGuardrails: blueprint.risksAndGuardrails,
    whatWeNeedFromYou: blueprint.whatWeNeedFromYou,
    nextStep: blueprint.nextStep,
    brainPreview: blueprint.brainCards.map((card) => ({
      id: card.id,
      title: card.title,
      content: card.content,
      status: card.status,
      sources: card.sources,
      confidence: card.confidence,
    })),
  }
}
