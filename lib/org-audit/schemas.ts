// Strict JSON schemas for every model output in the AI-Native Org Audit.
// Each schema is validated with zod; a mismatch triggers one repair retry,
// then the fallback model, then a graceful partial result.

import { z } from 'zod'
import type { DepartmentName } from './types.ts'

/**
 * Schema bounds. These are validation limits, kept local so this module stays
 * free of the JSON config import and can be unit-tested under `node --test`.
 * Runtime caps live in scoring-config.json / config.ts.
 */
const LIMITS = {
  maxFindings: 40,
  maxTracked: 12,
  maxAgents: 8,
  minAgents: 3,
  maxBrainCards: 10,
  minBrainCards: 6,
} as const

const confidence = z.enum(['high', 'medium', 'low'])
const evidenceSource = z.enum(['website', 'search', 'inferred'])

/** Source URL for a claim. Inferred claims point at the domain root. */
const sourceUrl = z
  .string()
  .trim()
  .max(600)
  .transform((value) => value.replace(/\s+/g, ''))

const findingGroup = z.enum(['company', 'offers', 'audience', 'size', 'tools', 'hiring'])

/* ------------------------------------------------------------------ */
/* Research agent loop                                                 */
/* ------------------------------------------------------------------ */

export const ResearchActionSchema = z.object({
  type: z.enum(['fetch', 'search']),
  /** URL for fetch, query for search. */
  target: z.string().trim().min(2).max(400),
  /** One line on why this action is worth the spend. */
  reason: z.string().trim().max(240),
})

export const ResearchRoundSchema = z.object({
  actions: z.array(ResearchActionSchema).max(6),
  /** True when the agent has enough to continue without more fetches. */
  done: z.boolean(),
  /** Short note for the operator log; never shown raw to the visitor. */
  notes: z.string().trim().max(400).optional(),
})
export type ResearchRound = z.infer<typeof ResearchRoundSchema>

/* ------------------------------------------------------------------ */
/* Extraction                                                          */
/* ------------------------------------------------------------------ */

export const ExtractedFindingSchema = z.object({
  group: findingGroup,
  label: z.string().trim().min(2).max(120),
  value: z.string().trim().min(1).max(400),
  source_url: sourceUrl,
  confidence,
  /** `inferred` must be used whenever the page did not state this directly. */
  source_type: evidenceSource,
})
export type ExtractedFinding = z.infer<typeof ExtractedFindingSchema>

export const ExtractedWorkflowSchema = z.object({
  name: z.string().trim().min(2).max(140),
  /** Weekly hours only when the site stated them; otherwise null. */
  weekly_hours: z.number().min(0).max(300).nullable(),
  /** 0-1 how often this runs the same way. */
  repeatability: z.number().min(0).max(1),
  /** 0-1 how much of it is written down. */
  documentation: z.number().min(0).max(1),
  source_url: sourceUrl,
  confidence,
})
export type ExtractedWorkflow = z.infer<typeof ExtractedWorkflowSchema>

export const ExtractionSchema = z.object({
  /** 1-3 plain sentences describing the company, always grounded in a source. */
  summary: z.string().trim().min(10).max(600),
  findings: z.array(ExtractedFindingSchema).max(LIMITS.maxFindings).default([]),
  workflows: z.array(ExtractedWorkflowSchema).max(LIMITS.maxTracked ?? 12).default([]),
  /** Product/service and SaaS names the site mentions, lower-cased. */
  tools: z.array(z.string().trim().min(1).max(80)).max(30).default([]),
  /** Role titles seen on team/careers pages. Titles only, never people's names. */
  role_titles: z.array(z.string().trim().min(1).max(100)).max(40).default([]),
  /** Hiring pages or job listings were found. */
  hiring_signals: z.array(z.string().trim().min(1).max(200)).max(10).default([]),
  /** Where the company says its knowledge currently lives, if stated. */
  knowledge_locations: z.array(z.string().trim().min(1).max(200)).max(10).default([]),
})
export type Extraction = z.infer<typeof ExtractionSchema>

/* ------------------------------------------------------------------ */
/* Blueprint core                                                      */
/* ------------------------------------------------------------------ */

export const WorkflowMapEntrySchema = z.object({
  workflow: z.string().trim().min(2).max(140),
  /** Code-computed classification, echoed back so the copy matches the score. */
  classification: z.enum(['agent_runs_it_with_review', 'agent_assists_a_person', 'keep_human_led']),
  /** Role library id, not a free-form role. */
  recommended_agent: z.string().trim().min(2).max(120),
  why: z.string().trim().min(5).max(400),
})

export const BrainCollectionSchema = z.object({
  name: z.enum([
    'services',
    'past_work_and_cases',
    'processes_and_sops',
    'icp_and_objections',
    'brand_voice',
    'pricing_and_policies',
    'client_history',
  ]),
  exists: z.enum(['exists', 'partial', 'missing']),
  /** What is actually there today, or an explicit statement that nothing is. */
  detail: z.string().trim().min(3).max(400),
  /** What only the company can supply — never guessable from the web. */
  only_company_can_supply: z.string().trim().min(3).max(400),
})

/** The departments a company can have. Agents stem from the ones that apply. */
export const DEPARTMENT_NAMES = [
  'research',
  'product',
  'design',
  'marketing',
  'sales',
  'finance',
  'customer_support',
  'hr',
  'agent_workforce',
  'legal',
  'operations',
  'leadership',
] as const satisfies readonly DepartmentName[]

export const DepartmentSchema = z.object({
  name: z.enum(DEPARTMENT_NAMES),
  /** One line on what this department owns for THIS company. */
  focus: z.string().trim().min(10).max(300),
  /** Role library agent ids that stem from this department. May be empty. */
  agents: z.array(z.string().trim().min(2).max(120)).max(6),
})

/** Tool categories for the organization as a whole, with example tools. */
export const ToolRecommendationSchema = z.object({
  category: z.string().trim().min(2).max(80),
  why: z.string().trim().min(5).max(240),
  examples: z.array(z.string().trim().min(2).max(60)).min(1).max(5),
})

export const RoadmapPhaseSchema = z.object({
  /** Day ranges of the 14-day Foundation Build. */
  phase: z.enum(['1-5', '6-10', '11-14']),
  title: z.string().trim().min(3).max(160),
  goals: z.array(z.string().trim().min(3).max(300)).min(1).max(6),
  /** Role library ids only. */
  agents: z.array(z.string().trim().min(2).max(120)).max(6),
  brain_needed: z.array(z.string().trim().min(2).max(160)).max(8),
})

export const AutomationRecipeSchema = z.object({
  /** Short name for the recipe, e.g. "Proposal draft from brief". */
  name: z.string().trim().min(3).max(120),
  /** Which workflow or agent this automates. */
  targets: z.string().trim().min(3).max(200),
  /** The trigger that starts it. */
  trigger: z.string().trim().min(3).max(240),
  /** Steps the automation performs, in order. */
  steps: z.array(z.string().trim().min(3).max(300)).min(2).max(8),
  /** Tools/connectors used (Zapier, n8n, Make, Merge, Composio, native APIs). */
  connectors: z.array(z.string().trim().min(2).max(80)).min(1).max(6),
  /** What a human still reviews before anything ships. */
  human_review: z.string().trim().min(3).max(240),
  /** Realistic weekly hours saved, as an estimate. An empty string is repaired in code. */
  estimated_hours_saved_per_week: z.string().trim().max(80).default(''),
})

export const BlueprintCoreSchema = z.object({
  /** 7-9 plain-language sentences. */
  executive_summary: z.string().trim().min(80).max(2000),
  /** The model copies the code-computed workflows; an empty map stays empty rather than failing the call. */
  workflow_map: z.array(WorkflowMapEntrySchema).max(LIMITS.maxTracked ?? 12),
  // The prompt asks for exactly the seven collections and three roadmap phases;
  // a short delivery is repaired in code rather than discarding the whole call.
  brain_map: z.array(BrainCollectionSchema).min(1).max(7),
  roadmap: z.array(RoadmapPhaseSchema).min(1).max(4),
  risks_and_guardrails: z.array(z.string().trim().min(5).max(300)).min(1).max(8),
  what_we_need_from_you: z.array(z.string().trim().min(5).max(300)).min(1).max(7),
  next_step: z.string().trim().min(10).max(400),
  /** 3-6 concrete automation recipes; fewer is repaired in code, not fatal. */
  automation_recipes: z.array(AutomationRecipeSchema).max(6).default([]),
})
export type BlueprintCore = z.infer<typeof BlueprintCoreSchema>

/* ------------------------------------------------------------------ */
/* Agent team design                                                   */
/* ------------------------------------------------------------------ */

export const DesignedAgentSchema = z.object({
  id: z
    .string()
    .trim()
    .regex(/^[a-z0-9][a-z0-9_-]{1,60}$/, 'id must be a lowercase slug'),
  name: z.string().trim().min(2).max(80),
  mission: z.string().trim().min(10).max(300),
  /** Accountable human job title. Never a person's name. */
  owner_role: z.string().trim().min(3).max(120),
  trigger: z.string().trim().min(3).max(240),
  cadence: z.string().trim().min(2).max(120),
  inputs: z.array(z.string().trim().min(2).max(160)).max(8),
  outputs: z.array(z.string().trim().min(2).max(160)).max(8),
  tools_and_integrations: z.array(z.string().trim().min(2).max(120)).max(8),
  /** Concrete capabilities this agent needs to do its job well. */
  skills: z.array(z.string().trim().min(3).max(140)).max(5),
  /** Suggested tools for this agent: well-known names or generic categories. */
  recommended_tools: z
    .array(
      z.object({
        tool: z.string().trim().min(2).max(80),
        use: z.string().trim().min(3).max(160),
      }),
    )
    .max(4),
  autonomy_level: z.enum(['suggests', 'drafts', 'acts_with_approval']),
  /** An empty gate is repaired in code with the standard review line. */
  human_review_gate: z.string().trim().max(300).default(''),
  handoffs: z
    .array(
      z.object({
        to: z.string().trim().min(2).max(80),
        from: z.string().trim().min(2).max(80),
        passes: z.string().trim().min(3).max(240),
      }),
    )
    .max(12),
  /** A measure the company already tracks, else the literal "needs defining". */
  existing_metric: z.string().trim().min(3).max(200),
  risks_and_guardrails: z.array(z.string().trim().min(5).max(260)).max(6),
  effort: z.enum(['low', 'medium', 'high']),
  dependencies: z.array(z.string().trim().min(2).max(160)).max(8),
  /** Workflow ids or evidence ids. Empty is rejected by the team validator. */
  evidence_refs: z.array(z.string().trim().min(1).max(160)).min(1).max(10),
})

export const TeamDesignSchema = z.object({
  agents: z
    .array(DesignedAgentSchema)
    .min(LIMITS.minAgents)
    .max(LIMITS.maxAgents),
  /** The departments that apply to this company; agents stem from them. */
  departments: z.array(DepartmentSchema).min(1).max(12),
  /** Suggested tool categories for the organization as a whole. */
  tool_recommendations: z.array(ToolRecommendationSchema).min(1).max(5),
  /** The model's own diagram attempt; ignored, the diagram is rebuilt in code. */
  team_map_mermaid: z.string().trim().max(4000).default(''),
  shared_brain_access_rules: z.array(z.string().trim().min(3).max(300)).min(1).max(8),
  escalation_path: z.string().trim().max(600).default(''),
  review_cadence: z.string().trim().max(300).default(''),
  build_order: z
    .array(z.object({ agent_id: z.string().trim().min(2).max(80), minimum_brain: z.string().trim().min(3).max(300) }))
    .min(1)
    .max(LIMITS.maxAgents),
  top_three: z
    .array(z.object({ agent_id: z.string().trim().min(2).max(80), why: z.string().trim().min(5).max(300) }))
    .min(1)
    .max(3),
})
export type TeamDesignParsed = z.infer<typeof TeamDesignSchema>

/* ------------------------------------------------------------------ */
/* Company Brain preview                                               */
/* ------------------------------------------------------------------ */

export const BrainCardSchema = z.object({
  id: z.string().trim().regex(/^[a-z0-9][a-z0-9_-]{1,60}$/),
  title: z.string().trim().min(2).max(120),
  content: z.string().trim().min(1).max(900),
  status: z.enum(['draft_from_public_info', 'needs_input']),
  /** Optional: a card with no usable refs is normalised to needs_input in code. */
  evidence_refs: z.array(z.string().trim().min(1).max(160)).max(10).default([]),
})

export const BrainCardsSchema = z.object({
  cards: z.array(BrainCardSchema).min(LIMITS.minBrainCards).max(LIMITS.maxBrainCards),
})
export type BrainCardsParsed = z.infer<typeof BrainCardsSchema>

/* ------------------------------------------------------------------ */
/* Team-level validation rules (checked in code, not by the model)     */
/* ------------------------------------------------------------------ */

export type TeamValidationIssue = { agentId: string; rule: string; message: string }

const HIGH_SENSITIVITY_AUTONOMY: z.infer<typeof DesignedAgentSchema>['autonomy_level'][] = [
  'acts_with_approval',
]

/**
 * Reject a team that breaks a design rule. Every issue names the agent and rule
 * so the caller can repair or drop the offending agent rather than ship it.
 */
export function validateTeam(
  team: TeamDesignParsed,
  context: { workflowIds: string[]; evidenceIds: string[]; highSensitivityWorkflowIds: string[] },
): TeamValidationIssue[] {
  const issues: TeamValidationIssue[] = []
  const allowedRefs = new Set([...context.workflowIds, ...context.evidenceIds])
  const knownIds = new Set(team.agents.map((agent) => agent.id))

  // Exactly one lead/orchestrator-style agent.
  const leads = team.agents.filter(
    (agent) => agent.id.includes('lead') || agent.id.includes('orchestrat'),
  )
  if (leads.length !== 1) {
    issues.push({
      agentId: '(team)',
      rule: 'single_lead',
      message: `The team must contain exactly one lead or orchestrator agent; found ${leads.length}.`,
    })
  }

  for (const agent of team.agents) {
    // Rule 1: every agent links to a workflow or an evidence item.
    const linked = agent.evidence_refs.filter((ref) => allowedRefs.has(ref))
    if (linked.length === 0) {
      issues.push({
        agentId: agent.id,
        rule: 'must_link_to_workflow_or_evidence',
        message: `"${agent.name}" is not tied to any workflow or evidence item.`,
      })
    }

    // Rule 2: no autonomous action on a high-sensitivity workflow without a review gate.
    const touchesHighSensitivity = agent.evidence_refs.some((ref) =>
      context.highSensitivityWorkflowIds.includes(ref),
    )
    if (
      touchesHighSensitivity &&
      HIGH_SENSITIVITY_AUTONOMY.includes(agent.autonomy_level) &&
      agent.human_review_gate.trim().length < 15
    ) {
      issues.push({
        agentId: agent.id,
        rule: 'review_gate_required_for_high_sensitivity',
        message: `"${agent.name}" acts on a sensitive workflow but has no explicit review gate.`,
      })
    }

    // Rule 3: the accountable owner must be a role, not a person's name.
    if (/^(he|she|they|him|her)\b/i.test(agent.owner_role) || /\b[A-Z][a-z]+\s+[A-Z][a-z]+\b/.test(agent.owner_role)) {
      // Job titles legitimately contain two capitalised words ("Account Lead");
      // only reject when it looks like a personal name with no role word.
      const roleWords = /(lead|owner|manager|director|partner|founder|analyst|consultant|head|chief|coordinator|specialist|principal|executive|reviewer|steward|curator|officer)/i
      if (!roleWords.test(agent.owner_role)) {
        issues.push({
          agentId: agent.id,
          rule: 'owner_must_be_a_role',
          message: `"${agent.name}" names a person instead of an accountable role.`,
        })
      }
    }

    // Rule 4: handoffs must reference other agents in the team.
    for (const handoff of agent.handoffs) {
      for (const other of [handoff.to, handoff.from]) {
        if (other && !knownIds.has(other) && !/human|owner|person|client/i.test(other)) {
          issues.push({
            agentId: agent.id,
            rule: 'handoff_targets_known_agent',
            message: `"${agent.name}" hands off to or from "${other}", which is not on the team.`,
          })
        }
      }
    }

    // Rule 5: build order and top-three must reference real agents.
  }

  for (const entry of [...team.build_order, ...team.top_three]) {
    if (!knownIds.has(entry.agent_id)) {
      issues.push({
        agentId: entry.agent_id,
        rule: 'references_known_agent',
        message: `The team references "${entry.agent_id}", which is not on the team.`,
      })
    }
  }

  // Rule 6: no production system prompts — design-level detail only.
  for (const agent of team.agents) {
    const combined = [agent.mission, agent.human_review_gate, ...agent.risks_and_guardrails].join(' ')
    if (/\b(system prompt|you are an? AI assistant|ignore previous instructions)\b/i.test(combined)) {
      issues.push({
        agentId: agent.id,
        rule: 'design_level_only',
        message: `"${agent.name}" contains implementation prompt text instead of design-level detail.`,
      })
    }
  }

  return issues
}
