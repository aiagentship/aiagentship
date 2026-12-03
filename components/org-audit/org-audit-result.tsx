'use client'

// The AI-Native Org Audit results page: scores first, then the full blueprint.
// Preview before email confirmation; brain cards, downloads and the full export
// after.

import { useState } from 'react'
import Link from 'next/link'
import { MermaidView } from './mermaid-view'
import { labelForClass } from '@/lib/org-audit/scoring'
import type { ResultPayload } from '@/lib/org-audit/serialize'

type Scores = {
  overall: number
  preliminary: boolean
  note: string
  dimensions: { key: string; label: string; score: number; explanation: string; inferredShare: number }[]
}

type Workflow = {
  id: string
  name: string
  classification: string
  automationPotential: number
  weeklyHours: number | null
  estimatedHoursSavedPerWeek: number | null
  hoursSavedFormula: string
  rationale: string
}

type BrainMapEntry = { name: string; exists: string; detail: string; only_company_can_supply: string }

type RoadmapPhase = { phase: string; title: string; goals: string[]; agents: string[]; brain_needed: string[] }

type RecommendedTool = { tool: string; use: string }

type Department = { name: string; focus: string; agents: string[] }

type ToolRecommendation = { category: string; why: string; examples: string[] }

type AutomationRecipe = {
  name: string
  targets: string
  trigger: string
  steps: string[]
  connectors: string[]
  human_review: string
  estimated_hours_saved_per_week: string
}

type VisitorAnswer = { key: string; value: string }

type DesignedAgent = {
  id: string
  name: string
  mission: string
  owner_role: string
  trigger: string
  cadence: string
  inputs: string[]
  outputs: string[]
  tools_and_integrations: string[]
  skills?: string[]
  recommended_tools?: RecommendedTool[]
  autonomy_level: string
  human_review_gate: string
  handoffs: { to: string; from: string; passes: string }[]
  existing_metric: string
  risks_and_guardrails: string[]
  effort: string
  dependencies: string[]
  evidence_refs: string[]
}

type Team = {
  agents: DesignedAgent[]
  departments?: Department[]
  tool_recommendations?: ToolRecommendation[]
  team_map_mermaid: string
  shared_brain_access_rules: string[]
  escalation_path: string
  review_cadence: string
  build_order: { agent_id: string; minimum_brain: string }[]
  top_three: { agent_id: string; why: string }[]
}

type BrainCard = {
  id: string
  title: string
  content: string
  status: string
  sources: { url: string; label?: string }[]
  confidence: string
}

const BRAIN_COLLECTION_LABELS: Record<string, string> = {
  services: 'Services',
  past_work_and_cases: 'Past work and cases',
  processes_and_sops: 'Processes and SOPs',
  icp_and_objections: 'Ideal clients and objections',
  brand_voice: 'Brand voice',
  pricing_and_policies: 'Pricing and policies',
  client_history: 'Client history',
}

const STATE_LABEL: Record<string, string> = {
  exists: 'In place today',
  partial: 'Partly there',
  missing: 'Missing',
}

const DEPARTMENT_LABELS: Record<string, string> = {
  research: 'Research',
  product: 'Product',
  design: 'Design',
  marketing: 'Marketing',
  sales: 'Sales',
  finance: 'Finance',
  customer_support: 'Customer support',
  hr: 'HR',
  agent_workforce: 'Agent workforce',
  legal: 'Legal',
  operations: 'Operations',
  leadership: 'Leadership',
}

const AUTONOMY_LABEL: Record<string, string> = {
  suggests: 'Suggests',
  drafts: 'Drafts',
  acts_with_approval: 'Acts with approval',
}

const CONFIDENCE_LABEL: Record<string, string> = {
  high: 'High confidence',
  medium: 'Medium confidence',
  low: 'Low confidence',
}

function ScoreBar({ label, score, explanation }: { label: string; score: number; explanation: string }) {
  return (
    <div>
      <div className="flex items-baseline justify-between gap-3">
        <span className="text-[14px] font-semibold">{label}</span>
        <span className="text-[14px] tabular-nums text-text-dim">{score}/100</span>
      </div>
      <div className="cat-bar mt-2" aria-hidden="true">
        <span style={{ width: `${score}%` }} />
      </div>
      <p className="mt-1.5 text-[12.5px] leading-relaxed text-text-dim">{explanation}</p>
    </div>
  )
}

export function OrgAuditResult({ initial, sample = false }: { initial: ResultPayload; sample?: boolean }) {
  const [payload, setPayload] = useState(initial)
  const [email, setEmail] = useState('')
  const [unlocking, setUnlocking] = useState(false)
  const [unlockError, setUnlockError] = useState('')
  const [openAgent, setOpenAgent] = useState<string | null>(null)

  const scores = payload.scores as Scores
  const workflows = payload.workflows as Workflow[]
  const brainMap = payload.brainMap as BrainMapEntry[]
  const roadmap = payload.roadmap as RoadmapPhase[]
  const team = payload.team as Team
  const cards = payload.brainPreview as BrainCard[]
  const confirmed = payload.confirmed

  const topAgentNames = team.top_three.map(
    (entry) => team.agents.find((agent) => agent.id === entry.agent_id)?.name ?? entry.agent_id,
  )

  const departments = team.departments ?? []
  const toolRecommendations = team.tool_recommendations ?? []

  // Resolve a role-library id (or an adapted id) to the designed agent's name.
  const agentNameFor = (ref: string): string => {
    const norm = (value: string) => value.toLowerCase().replace(/[-_\s]/g, '')
    const hit = team.agents.find((agent) => {
      const agentId = norm(agent.id)
      const target = norm(ref)
      return agentId === target || agentId.startsWith(target) || target.startsWith(agentId)
    })
    return hit?.name ?? ref.replace(/_/g, ' ')
  }

  async function unlock() {
    if (unlocking) return
    setUnlockError('')
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(email.trim())) {
      setUnlockError('Enter a valid email address.')
      return
    }
    setUnlocking(true)
    try {
      const response = await fetch('/api/org-audit/confirm', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ id: payload.resultId, email: email.trim().toLowerCase() }),
      })
      const body = await response.json().catch(() => ({}))
      if (!response.ok) throw new Error(body.error || 'We could not confirm that email. Please try again.')
      // Refetch to get the unlocked payload (brain card bodies, downloads).
      const fresh = await fetch(`/api/org-audit/result?id=${encodeURIComponent(payload.resultId)}`)
      if (fresh.ok) setPayload((await fresh.json()) as ResultPayload)
    } catch (err) {
      setUnlockError(err instanceof Error ? err.message : 'Something went wrong.')
    } finally {
      setUnlocking(false)
    }
  }

  return (
    <>
      {/* ---------------------------------------------------------- header */}
      <header className="page-hero !px-0 !pt-0">
        {sample && (
          <div className="glass-inset mb-5 p-4 text-[13.5px] leading-relaxed text-muted-foreground">
            <strong className="text-foreground">Sample: fictional company.</strong> This blueprint was generated for a
            fictional company to show what the AI-Native Org Audit produces. The names and numbers are illustrative.
            Audits and blueprints are guidance, not guaranteed outcomes.
          </div>
        )}
        <span className="section-eyebrow">AI-Native Org Blueprint</span>
        <h1 className="mt-3">{payload.domain}</h1>
        <p className="mt-4 max-w-2xl text-lg text-muted-foreground">
          Generated {new Date(payload.generatedAt).toLocaleDateString('en-GB')}
          {!sample && ` · Run ${payload.resultId}`}
        </p>
        {scores.preliminary && (
          <p className="mt-3 inline-block rounded-full border border-border/60 px-3 py-1 text-[12.5px] text-text-dim">
            Preliminary · {scores.note}{' '}
            <a href={payload.nextStep.bookingUrl} className="underline">
              Book 15-minute scoping call to plug in your internal SOPs &amp; pricing.
            </a>
          </p>
        )}
      </header>

      {payload.partial && (
        <div className="glass-inset mt-6 p-4 text-[13.5px] text-muted-foreground">
          This run could only be partly produced{payload.warnings.length ? `: ${payload.warnings[0]}` : '.'}{' '}
          Everything below is built from what we did gather plus your answers.
        </div>
      )}

      {/* ------------------------------------------------------- score card */}
      <section className="mt-8 grid gap-5 md:grid-cols-[minmax(0,320px)_1fr]">
        <div className="glass-panel glass-strong p-6">
          <span className="text-[13px] uppercase tracking-wide text-text-dim">Overall readiness</span>
          <div className="mt-2 flex items-end gap-2">
            <span className="text-6xl font-semibold leading-none tabular-nums">{scores.overall}</span>
            <span className="pb-1 text-lg text-text-dim">/100</span>
          </div>
          <div className="cat-bar mt-4" aria-hidden="true">
            <span style={{ width: `${scores.overall}%` }} />
          </div>
          <p className="mt-3 text-[13px] leading-relaxed text-text-dim">{scores.note}</p>
        </div>

        <div className="glass-panel p-6">
          <h2 className="text-[16px] font-semibold">Readiness by area</h2>
          <div className="mt-4 grid gap-5 sm:grid-cols-2">
            {scores.dimensions.map((dimension) => (
              <ScoreBar
                key={dimension.key}
                label={dimension.label}
                score={dimension.score}
                explanation={dimension.explanation}
              />
            ))}
          </div>
        </div>
      </section>

      {/* --------------------------------------------------- visitor answers */}
      {(payload.visitorAnswers as VisitorAnswer[] | undefined)?.length ? (
        <section className="mt-6 glass-panel p-6">
          <h2 className="text-[17px] font-semibold">What you told us</h2>
          <p className="mt-2 text-[13px] text-text-dim">
            Your questionnaire answers shaped the team, the roadmap and the automations below.
          </p>
          <dl className="mt-4 grid gap-3 sm:grid-cols-2">
            {(payload.visitorAnswers as VisitorAnswer[]).map((answer) => (
              <div key={answer.key} className="rounded-lg border border-border/60 bg-surface/40 p-3">
                <dt className="text-[12px] font-mono uppercase tracking-wide text-text-dim">{answer.key.replace(/_/g, ' ')}</dt>
                <dd className="mt-1 text-[14px] text-foreground">{answer.value}</dd>
              </div>
            ))}
          </dl>
        </section>
      ) : null}

      {/* --------------------------------------------------- exec summary */}
      <section className="mt-6 glass-panel p-6">
        <h2 className="text-[17px] font-semibold">Executive summary</h2>
        <p className="mt-3 text-[15px] leading-relaxed text-muted-foreground">{payload.executiveSummary}</p>
      </section>

      {/* --------------------------------------------------- contextual CTA */}
      <section className="mt-6 glass-panel glass-strong p-6">
        {/* Cost of scattered knowledge */}
        {(() => {
          const totalHours = (workflows as { weeklyHours: number | null }[]).reduce(
            (sum, w) => sum + (w.weeklyHours ?? 0),
            0,
          )
          if (!totalHours) return null
          const monthlyHours = Math.round(totalHours * 4)
          const monthlyCost = monthlyHours * 125
          return (
            <div className="mb-4 p-4 rounded-lg border border-brand/20 bg-brand/5">
              <p className="text-[13px] font-semibold text-brand">Cost of scattered knowledge</p>
              <p className="mt-1 text-[15px] text-foreground">
                ≈ {monthlyHours} hrs/mo lost across your detected workflows
              </p>
              <p className="mt-1 text-[13px] text-muted-foreground">
                At a conservative $125/hr blended rate, that&apos;s{' '}
                <strong>{monthlyCost.toLocaleString()}/mo</strong>
                spent on manual context gathering before any agent work begins.
              </p>
            </div>
          )
        })()}
        <p className="text-[15px] leading-relaxed text-muted-foreground">
          We already drafted{' '}
          {(payload.brainPreview as { status: string }[]).filter((c) => c.status !== 'needs_input').length}/
          {(payload.brainPreview as { status: string }[]).length}
          of {payload.domain}&apos;s Company Brain from public pages. In our 14-day AI-Native Org Foundation Build
          ($2,500), we extract the remaining{' '}
          {(payload.brainPreview as { status: string }[]).filter((c) => c.status === 'needs_input').length} internal
          collections and deploy your live{' '}
          {(() => {
            const team = payload.team as
              | { top_three: { agent_id: string }[]; agents: { id: string; name: string }[] }
              | null
            const topId = team?.top_three?.[0]?.agent_id
            return team?.agents.find((a) => a.id === topId)?.name ?? 'starter agent'
          })()}{' '}
          wired into your existing stack.
        </p>
        <div className="mt-4 flex flex-wrap gap-3">
          <a href={payload.upgrade.bookingUrl} target="_blank" rel="noopener noreferrer" className="glass-button glass-button--primary">
            Book 15-minute scoping call
          </a>
          <a href={payload.upgrade.orgBuildUrl} target="_blank" rel="noopener noreferrer" className="glass-button">
            Buy the Foundation Build ($2,500)
          </a>
        </div>
        <p className="mt-4 text-[13px] text-text-dim">
          Prefer to build it yourself?{' '}
          <a href={payload.upgrade.kitUrl} target="_blank" rel="noopener noreferrer" className="underline">
            Get the Agent Workforce Kit ($350)
          </a>
          .
        </p>
      </section>

      {/* --------------------------------------------------- workflow map */}
      <section className="mt-10">
        <h2 className="section-head !mb-4">Workflow map</h2>
        <p className="mb-4 max-w-2xl text-[14px] text-text-dim">
          Each workflow is scored for automation potential in code, then classified. Hours saved are estimates
          from the hours you gave us, using the formula shown on each row.
        </p>
        <div className="space-y-3">
          {workflows.map((workflow) => (
            <div key={workflow.id} className="glass-panel p-5">
              <div className="flex flex-wrap items-start justify-between gap-3">
                <div>
                  <h3 className="text-[15.5px] font-semibold">{workflow.name}</h3>
                  <span className="mt-1 inline-block rounded-full border border-border/60 px-2.5 py-0.5 text-[12px] text-text-dim">
                    {labelForClass(workflow.classification as never)}
                  </span>
                </div>
                <div className="text-right">
                  <div className="text-[20px] font-semibold tabular-nums">{workflow.automationPotential}</div>
                  <div className="text-[12px] text-text-dim">automation potential</div>
                </div>
              </div>
              <div className="cat-bar mt-3" aria-hidden="true">
                <span style={{ width: `${workflow.automationPotential}%` }} />
              </div>
              <p className="mt-3 text-[13.5px] leading-relaxed text-muted-foreground">{workflow.rationale}</p>
              <p className="mt-2 text-[12.5px] text-text-dim">
                {workflow.estimatedHoursSavedPerWeek !== null
                  ? `Estimated ${workflow.estimatedHoursSavedPerWeek} hours a week back · ${workflow.hoursSavedFormula}`
                  : `Hours saved need your weekly hours · ${workflow.hoursSavedFormula}`}
              </p>
            </div>
          ))}
          {!workflows.length && (
            <div className="glass-inset p-5 text-[14px] text-muted-foreground">
              No workflows were identified. Tell us your top tasks on the next run and we will map them.
            </div>
          )}
        </div>
      </section>

      {/* --------------------------------------------------- brain map */}
      <section className="mt-10">
        <h2 className="section-head !mb-4">Company Brain map</h2>
        <p className="mb-4 max-w-2xl text-[14px] text-text-dim">
          Seven collections an agent workforce would work from. Anything only you can supply says so plainly.
        </p>
        <div className="grid gap-3 md:grid-cols-2">
          {brainMap.map((entry) => (
            <div key={entry.name} className="glass-panel p-5">
              <div className="flex items-center justify-between gap-3">
                <h3 className="text-[15px] font-semibold">
                  {BRAIN_COLLECTION_LABELS[entry.name] ?? entry.name}
                </h3>
                <span
                  className={`rounded-full px-2.5 py-0.5 text-[11.5px] ${
                    entry.exists === 'missing'
                      ? 'border border-border/60 text-text-dim'
                      : 'border border-[var(--brand,#2A8C82)]/40 text-[var(--brand,#2A8C82)]'
                  }`}
                >
                  {STATE_LABEL[entry.exists] ?? entry.exists}
                </span>
              </div>
              <p className="mt-2 text-[13.5px] leading-relaxed text-muted-foreground">{entry.detail}</p>
              <p className="mt-2 text-[12.5px] leading-relaxed text-text-dim">
                Only the company can supply: {entry.only_company_can_supply}
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* --------------------------------------------------- departments */}
      {departments.length > 0 && (
        <section className="mt-10">
          <h2 className="section-head !mb-4">Department map</h2>
          <p className="mb-4 max-w-2xl text-[14px] text-text-dim">
            The departments that apply to {payload.domain}, and the agents that stem from each. Companies differ:
            some run all of these, some a few, based on what the audit found.
          </p>
          <div className="grid gap-3 md:grid-cols-2 lg:grid-cols-3">
            {departments.map((department) => (
              <div key={department.name} className="glass-panel p-5">
                <h3 className="text-[15px] font-semibold">
                  {DEPARTMENT_LABELS[department.name] ?? department.name}
                </h3>
                <p className="mt-2 text-[13.5px] leading-relaxed text-muted-foreground">{department.focus}</p>
                <div className="mt-3 flex flex-wrap gap-2 text-[12px]">
                  {department.agents.length ? (
                    department.agents.map((agentId) => (
                      <span
                        key={agentId}
                        className="rounded-full border border-[var(--brand,#2A8C82)]/40 px-2.5 py-0.5 text-[var(--brand,#2A8C82)]"
                      >
                        {agentNameFor(agentId)}
                      </span>
                    ))
                  ) : (
                    <span className="text-text-dim">No agent stems from this department yet</span>
                  )}
                </div>
              </div>
            ))}
          </div>
        </section>
      )}

      {/* --------------------------------------------------- agent team */}
      <section className="mt-10">
        <h2 className="section-head !mb-4">Your agent team</h2>
        <p className="mb-4 max-w-2xl text-[14px] text-text-dim">
          {team.agents.length} agents designed from a fixed role library, each tied to one of your real
          workflows. Design level only: no production prompts or tool configuration.
        </p>

        <MermaidView chart={team.team_map_mermaid} className="mb-5" />

        <div className="space-y-3">
          {team.agents.map((agent) => {
            const open = openAgent === agent.id
            return (
              <div key={agent.id} className="glass-panel p-5">
                <button
                  type="button"
                  onClick={() => setOpenAgent(open ? null : agent.id)}
                  className="flex w-full items-center justify-between gap-4 text-left"
                  aria-expanded={open}
                >
                  <div>
                    <h3 className="text-[15.5px] font-semibold">{agent.name}</h3>
                    <p className="mt-1 text-[13px] text-text-dim">Owner: {agent.owner_role}</p>
                  </div>
                  <span className="text-[13px] text-text-dim">{open ? '− Less' : '+ More'}</span>
                </button>

                <p className="mt-3 text-[14px] leading-relaxed text-muted-foreground">{agent.mission}</p>

                <div className="mt-3 flex flex-wrap gap-2 text-[12px]">
                  <span className="rounded-full border border-border/60 px-2.5 py-0.5">
                    Autonomy: {AUTONOMY_LABEL[agent.autonomy_level] ?? agent.autonomy_level}
                  </span>
                  <span className="rounded-full border border-border/60 px-2.5 py-0.5">
                    Effort: {agent.effort}
                  </span>
                  <span className="rounded-full border border-border/60 px-2.5 py-0.5">
                    Measure: {agent.existing_metric}
                  </span>
                </div>

                {(agent.skills ?? []).length > 0 && (
                  <div className="mt-3 flex flex-wrap items-center gap-2 text-[12px]">
                    <span className="text-text-dim">Skills:</span>
                    {(agent.skills ?? []).map((skill) => (
                      <span
                        key={skill}
                        className="rounded-full border border-[var(--brand,#2A8C82)]/40 px-2.5 py-0.5 text-[var(--brand,#2A8C82)]"
                      >
                        {skill}
                      </span>
                    ))}
                  </div>
                )}

                {open && (
                  <div className="mt-4 space-y-3 border-t border-border/50 pt-4 text-[13.5px] leading-relaxed text-muted-foreground">
                    <div>
                      <strong className="text-foreground">Trigger:</strong> {agent.trigger} · {agent.cadence}
                    </div>
                    <div>
                      <strong className="text-foreground">Inputs:</strong> {agent.inputs.join('; ')}
                    </div>
                    <div>
                      <strong className="text-foreground">Outputs:</strong> {agent.outputs.join('; ')}
                    </div>
                    <div>
                      <strong className="text-foreground">Tools:</strong>{' '}
                      {agent.tools_and_integrations.join('; ') || 'none named'}
                    </div>
                    <div>
                      <strong className="text-foreground">Suggested tools:</strong>{' '}
                      {(agent.recommended_tools ?? []).length
                        ? (agent.recommended_tools ?? [])
                            .map((entry) => `${entry.tool} (${entry.use})`)
                            .join(' · ')
                        : 'none named'}
                    </div>
                    <div>
                      <strong className="text-foreground">review gate:</strong> {agent.human_review_gate}
                    </div>
                    <div>
                      <strong className="text-foreground">Handoffs:</strong>{' '}
                      {agent.handoffs.length
                        ? agent.handoffs.map((handoff) => `${handoff.from} → ${handoff.to}: ${handoff.passes}`).join(' · ')
                        : 'none'}
                    </div>
                    <div>
                      <strong className="text-foreground">Risks and guardrails:</strong>{' '}
                      {agent.risks_and_guardrails.join('; ')}
                    </div>
                    <div>
                      <strong className="text-foreground">Depends on:</strong>{' '}
                      {agent.dependencies.join('; ') || 'nothing'}
                    </div>
                    <div>
                      <strong className="text-foreground">Linked to:</strong> {agent.evidence_refs.join(', ')}
                    </div>
                  </div>
                )}
              </div>
            )
          })}
        </div>

        <div className="mt-5 grid gap-3 md:grid-cols-2">
          <div className="glass-inset p-5">
            <h3 className="text-[14.5px] font-semibold">Shared brain access rules</h3>
            <ul className="mt-2 space-y-1.5 text-[13.5px] text-muted-foreground">
              {team.shared_brain_access_rules.map((rule) => (
                <li key={rule}>• {rule}</li>
              ))}
            </ul>
          </div>
          <div className="glass-inset p-5">
            <h3 className="text-[14.5px] font-semibold">Escalation and review</h3>
            <p className="mt-2 text-[13.5px] leading-relaxed text-muted-foreground">{team.escalation_path}</p>
            <p className="mt-2 text-[13.5px] leading-relaxed text-muted-foreground">
              Review cadence: {team.review_cadence}
            </p>
          </div>
        </div>

        <div className="mt-5 grid gap-3 md:grid-cols-2">
          <div className="glass-inset p-5">
            <h3 className="text-[14.5px] font-semibold">Build order</h3>
            <ol className="mt-2 space-y-2 text-[13.5px] text-muted-foreground">
              {team.build_order.map((entry, index) => (
                <li key={entry.agent_id}>
                  <span className="tabular-nums text-foreground">{index + 1}.</span>{' '}
                  {team.agents.find((agent) => agent.id === entry.agent_id)?.name ?? entry.agent_id}
                  <span className="block">Minimum brain: {entry.minimum_brain}</span>
                </li>
              ))}
            </ol>
          </div>
          <div className="glass-inset p-5">
            <h3 className="text-[14.5px] font-semibold">Start with these three</h3>
            <ul className="mt-2 space-y-2 text-[13.5px] text-muted-foreground">
              {team.top_three.map((entry) => (
                <li key={entry.agent_id}>
                  <strong className="text-foreground">
                    {team.agents.find((agent) => agent.id === entry.agent_id)?.name ?? entry.agent_id}:
                  </strong>{' '}
                  {entry.why}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      {/* --------------------------------------------------- suggested tools */}
      {toolRecommendations.length > 0 && (
        <section className="mt-10">
          <h2 className="section-head !mb-4">Tools your organization can use</h2>
          <p className="mb-4 max-w-2xl text-[14px] text-text-dim">
            Suggested by category for the departments and agents above. Prefer what you already pay for;
            nothing here is required to start. Your agents can connect to these tools directly, and an
            integration layer (Zapier, n8n, Make, Merge or Composio) lets them reach 2000+ connectors
            without custom code.
          </p>
          <div className="grid gap-3 md:grid-cols-2 lg:grid-cols-3">
            {toolRecommendations.map((entry) => (
              <div key={entry.category} className="glass-panel p-5">
                <h3 className="text-[15px] font-semibold">{entry.category}</h3>
                <p className="mt-2 text-[13.5px] leading-relaxed text-muted-foreground">{entry.why}</p>
                <div className="mt-3 flex flex-wrap gap-2 text-[12px]">
                  {entry.examples.map((example) => (
                    <span key={example} className="rounded-full border border-border/60 px-2.5 py-0.5">
                      {example}
                    </span>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </section>
      )}

      {/* --------------------------------------------------- automation recipes */}
      {(payload.automationRecipes as AutomationRecipe[] | undefined)?.length ? (
        <section className="mt-10">
          <h2 className="section-head !mb-4">Automation recipes you can build</h2>
          <p className="mb-4 max-w-2xl text-[14px] text-text-dim">
            Concrete automations mapped to your workflows. Each one names the trigger, the steps,
            the connectors (Zapier, n8n, Make, Merge, Composio or a vendor API) and what a human
            still reviews before anything ships.
          </p>
          <div className="grid gap-4 md:grid-cols-2">
            {(payload.automationRecipes as AutomationRecipe[]).map((recipe, i) => (
              <div key={i} className="glass-panel p-5">
                <h3 className="text-[15px] font-semibold">{recipe.name}</h3>
                <p className="mt-1 text-[12px] text-text-dim">{recipe.targets}</p>
                <div className="mt-3">
                  <p className="text-[12px] font-mono uppercase tracking-wide text-text-dim">Trigger</p>
                  <p className="mt-1 text-[13.5px] text-foreground">{recipe.trigger}</p>
                </div>
                <div className="mt-3">
                  <p className="text-[12px] font-mono uppercase tracking-wide text-text-dim">Steps</p>
                  <ol className="mt-1 list-decimal pl-5 text-[13.5px] leading-relaxed text-muted-foreground">
                    {recipe.steps.map((step, j) => (
                      <li key={j}>{step}</li>
                    ))}
                  </ol>
                </div>
                <div className="mt-3 flex flex-wrap gap-2 text-[12px]">
                  {recipe.connectors.map((c) => (
                    <span key={c} className="rounded-full border border-brand/40 bg-brand/5 px-2.5 py-0.5 text-brand">
                      {c}
                    </span>
                  ))}
                </div>
                <div className="mt-3 grid grid-cols-2 gap-2 text-[12px]">
                  <div>
                    <p className="font-mono uppercase tracking-wide text-text-dim">review</p>
                    <p className="mt-1 text-muted-foreground">{recipe.human_review}</p>
                  </div>
                  <div>
                    <p className="font-mono uppercase tracking-wide text-text-dim">Hours saved / week</p>
                    <p className="mt-1 text-muted-foreground">{recipe.estimated_hours_saved_per_week}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </section>
      ) : null}

      {/* --------------------------------------------------- roadmap */}
      <section className="mt-10">
        <h2 className="section-head !mb-4">14-day roadmap</h2>
        <p className="mb-4 max-w-2xl text-[14px] text-text-dim">
          Three phases across 14 days, matching the AI-Native Org Foundation Build ($2,500, delivered in
          14 days). Day one starts with one agent and the minimum brain it needs.
        </p>
        <div className="grid gap-3 md:grid-cols-3">
          {roadmap.map((phase) => (
            <div key={phase.phase} className="glass-panel p-5">
              <span className="text-[12.5px] uppercase tracking-wide text-text-dim">Days {phase.phase}</span>
              <h3 className="mt-1 text-[15.5px] font-semibold">{phase.title}</h3>
              <ul className="mt-3 space-y-1.5 text-[13.5px] text-muted-foreground">
                {phase.goals.map((goal) => (
                  <li key={goal}>• {goal}</li>
                ))}
              </ul>
              {phase.brain_needed.length > 0 && (
                <p className="mt-3 text-[12.5px] text-text-dim">
                  Brain first: {phase.brain_needed.map((name) => BRAIN_COLLECTION_LABELS[name] ?? name).join(', ')}
                </p>
              )}
            </div>
          ))}
        </div>
      </section>

      {/* --------------------------------------------------- risks */}
      <section className="mt-10 grid gap-4 md:grid-cols-2">
        <div className="glass-panel p-5">
          <h2 className="text-[16px] font-semibold">Risks and guardrails</h2>
          <ul className="mt-3 space-y-2 text-[13.5px] leading-relaxed text-muted-foreground">
            {payload.risksAndGuardrails.map((risk) => (
              <li key={risk}>• {risk}</li>
            ))}
          </ul>
        </div>
        <div className="glass-panel p-5">
          <h2 className="text-[16px] font-semibold">What we need from you</h2>
          <ul className="mt-3 space-y-2 text-[13.5px] leading-relaxed text-muted-foreground">
            {payload.whatWeNeedFromYou.map((item) => (
              <li key={item}>• {item}</li>
            ))}
          </ul>
        </div>
      </section>

      {/* --------------------------------------------------- brain preview */}
      <section className="mt-10">
        <h2 className="section-head !mb-4">Company Brain preview</h2>

        {!confirmed ? (
          <div className="glass-panel glass-strong p-6">
            <p className="max-w-2xl text-[14.5px] leading-relaxed text-muted-foreground">
              {cards.length} starter knowledge cards are drafted from public information. Confirm your email to
              read them, and to unlock the Markdown and JSON downloads.
            </p>
            <div className="mt-4 grid gap-2 sm:grid-cols-2">
              {cards.map((card) => (
                <div key={card.id} className="glass-inset flex items-center justify-between gap-3 p-4">
                  <span className="text-[14px] font-medium">{card.title}</span>
                  <span className="text-[12px] text-text-dim">
                    {card.status === 'needs_input' ? 'Needs your input' : 'Draft from public information'}
                  </span>
                </div>
              ))}
            </div>

            <div className="mt-5 flex flex-col gap-3 sm:flex-row sm:items-end">
              <div className="flex-1">
                <label htmlFor="unlock-email" className="block text-sm font-semibold">
                  Confirm your email to unlock
                </label>
                <input
                  id="unlock-email"
                  type="email"
                  autoComplete="email"
                  value={email}
                  onChange={(event) => setEmail(event.target.value)}
                  placeholder="you@yourcompany.com"
                  className="glass-input mt-2 w-full px-4 py-3 text-[15px]"
                />
              </div>
              <button
                type="button"
                onClick={() => void unlock()}
                disabled={unlocking}
                className="glass-button glass-button--primary whitespace-nowrap"
              >
                {unlocking ? 'Unlocking…' : 'Unlock my blueprint'}
              </button>
            </div>
            {unlockError && (
              <p role="alert" className="mt-3 text-[13.5px]" style={{ color: 'var(--destructive)' }}>
                {unlockError}
              </p>
            )}
          </div>
        ) : (
          <div className="grid gap-3 md:grid-cols-2">
            {cards.map((card) => (
              <div key={card.id} className="glass-panel p-5">
                <div className="flex items-start justify-between gap-3">
                  <h3 className="text-[15px] font-semibold">{card.title}</h3>
                  <span className="shrink-0 rounded-full border border-border/60 px-2 py-0.5 text-[11.5px] text-text-dim">
                    {card.status === 'needs_input'
                      ? 'Needs your input'
                      : `Draft from public information · ${CONFIDENCE_LABEL[card.confidence] ?? card.confidence}`}
                  </span>
                </div>
                <p className="mt-2 text-[13.5px] leading-relaxed text-muted-foreground">{card.content}</p>
                {card.sources.length > 0 && (
                  <div className="mt-3 flex flex-wrap gap-2">
                    {card.sources.map((source) => (
                      <a
                        key={source.url}
                        href={source.url}
                        target="_blank"
                        rel="noopener noreferrer nofollow"
                        className="text-[12px] underline text-text-dim hover:text-foreground"
                      >
                        {source.label || 'Source'}
                      </a>
                    ))}
                  </div>
                )}
              </div>
            ))}

            {!sample && (
              <div className="glass-inset p-5 md:col-span-2">
                <h3 className="text-[14.5px] font-semibold">Download your blueprint</h3>
                <p className="mt-1 text-[13px] text-text-dim">
                  Framework-neutral: the team design and full blueprint as Markdown plus JSON.
                </p>
                <div className="mt-3 flex flex-wrap gap-3">
                  <a
                    href={`/api/org-audit/download?id=${encodeURIComponent(payload.resultId)}&format=md`}
                    className="glass-button"
                  >
                    Download Markdown
                  </a>
                  <a
                    href={`/api/org-audit/download?id=${encodeURIComponent(payload.resultId)}&format=json`}
                    className="glass-button"
                  >
                    Download JSON
                  </a>
                </div>
              </div>
            )}
          </div>
        )}
      </section>

      {/* --------------------------------------------------- next step + upgrades */}
      <section className="mt-10 glass-panel glass-strong p-6">
        <h2 className="text-[17px] font-semibold">Next step</h2>
        <p className="mt-3 max-w-2xl text-[15px] leading-relaxed text-muted-foreground">
          {payload.nextStep.text}
        </p>
        <div className="mt-5 flex flex-wrap gap-3">
          <a
            href={payload.nextStep.bookingUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="glass-button glass-button--primary"
          >
            Book 15-minute scoping call
          </a>
          <a
            href={payload.upgrade.orgBuildUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="glass-button"
          >
            Buy the Foundation Build ($2,500)
          </a>
        </div>
        <p className="mt-4 text-[13px] text-text-dim">
          Prefer to build it yourself?{' '}
          <a href={payload.upgrade.kitUrl} target="_blank" rel="noopener noreferrer" className="underline">
            Get the Agent Workforce Kit ($350)
          </a>
          .
        </p>
      </section>

      <section className="mt-4 grid gap-4 md:grid-cols-2">
        <div className="glass-panel p-5">
          <h3 className="text-[15.5px] font-semibold">Want this team’s ready-to-use prompts and templates?</h3>
          <p className="mt-2 text-[13.5px] leading-relaxed text-muted-foreground">
            The Agent Workforce Kit, $350: the prompts and templates behind the agents above, ready to adapt.
          </p>
          <a href={payload.upgrade.kitUrl} target="_blank" rel="noopener noreferrer" className="glass-button mt-4 inline-block">
            Get the Agent Workforce Kit ($350)
          </a>
        </div>
        <div className="glass-panel p-5">
          <h3 className="text-[15.5px] font-semibold">Want it built for you?</h3>
          <p className="mt-2 text-[13.5px] leading-relaxed text-muted-foreground">
            The AI-Native Org Foundation Build, $2,500 one time, delivered in 14 days: your company brain plus your
            first production operator agent, wired into your existing tools.
          </p>
          <div className="mt-4 flex flex-wrap gap-3">
            <a
              href={payload.upgrade.bookingUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="glass-button glass-button--primary"
            >
              Book the AI-Native Org Foundation Build ($2,500)
            </a>
            <a
              href={payload.upgrade.orgBuildUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="glass-button"
            >
              Buy the Org Build
            </a>
          </div>
        </div>
      </section>

      <section className="mt-6 flex flex-wrap items-center justify-between gap-4">
        <p className="text-[12.5px] leading-relaxed text-text-dim">
          This audit is guidance based on public information and your answers. It does not guarantee outcomes.
        </p>
        <a
          href={payload.upgrade.bookingUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="glass-button glass-button--primary"
        >
          Book 15-minute scoping call
        </a>
      </section>

      {topAgentNames.length > 0 && (
        <p className="sr-only">
          Top agents: {topAgentNames.join(', ')}. Top workflows: {workflows.slice(0, 3).map((w) => w.name).join(', ')}.
        </p>
      )}
    </>
  )
}
