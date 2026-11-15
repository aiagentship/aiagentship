// AI-Native Org Audit — domain types.
// Completely separate from lib/audit (the Agent-Ready website audit).

/** Where a fact came from. `inferred` is always surfaced as such to the visitor. */
export type EvidenceSourceType = 'website' | 'search' | 'user_answer' | 'inferred'
export type Confidence = 'high' | 'medium' | 'low'

/** Every claim about a company carries its own provenance. */
export type Evidence = {
  value: string
  source_url: string
  source_type: EvidenceSourceType
  confidence: Confidence
  /** Optional short label shown in the UI, e.g. "About page". */
  label?: string
}

/** A single observed or answered fact, keyed for cross-referencing. */
export type Fact = {
  id: string
  /** Stable field key, e.g. `company_name`, `team_size`, `top_workflow_1`. */
  key: string
  evidence: Evidence
}

export type RunStage =
  | 'created'
  | 'researching'
  | 'extracting'
  | 'ready'
  | 'questions_ready'
  | 'answered'
  | 'blueprinting'
  | 'complete'
  | 'failed'

export type RunStatus = {
  stage: RunStage
  /** Human-readable progress line shown live, e.g. "Reading your site". */
  message: string
  /** 0-100 for the progress bar. */
  progress: number
  /** Non-fatal problem worth showing the visitor. */
  warning?: string
}

/** A page the research step actually read. */
export type ResearchedPage = {
  url: string
  title: string
  /** Truncated markdown kept for the run (never the raw HTML). */
  text: string
  wordCount: number
  status: number
}

export type ResearchSuggestion = {
  url: string
  title: string
  /** Why the planner thought this page mattered. */
  reason: string
}

export type SearchSuggestion = {
  query: string
  /** Why this search was run. */
  reason: string
  results: { url: string; title: string; snippet: string }[]
}

/** Everything gathered before the visitor confirms it. */
export type ResearchBundle = {
  domain: string
  fetchedAt: string
  pages: ResearchedPage[]
  searches: SearchSuggestion[]
  /** URLs found in the sitemap but not fetched (kept for transparency). */
  sitemapUrls: string[]
  robotsDisallowed: string[]
  /** Set when a provider or network problem limited the run. */
  degraded?: string[]
}

/** The "What we found" screen: editable, removable, sourced. */
export type Finding = {
  id: string
  /** Group heading in the UI: Company, Offers, Audience, Size, Tools, Hiring. */
  group: FindingGroup
  label: string
  value: string
  evidence: Evidence
  /** Visitors may edit value or remove the finding entirely. */
  editable: boolean
}

export type FindingGroup =
  | 'company'
  | 'offers'
  | 'audience'
  | 'size'
  | 'tools'
  | 'hiring'

export type FindingSet = {
  domain: string
  findings: Finding[]
  /** Company-level summary sentence, always sourced. */
  summary: string
}

/* ------------------------------------------------------------------ */
/* Gap questions                                                       */
/* ------------------------------------------------------------------ */

export type QuestionKind = 'choice' | 'multi' | 'scale' | 'text'

export type QuestionOption = { value: string; label: string }

/** A single gap question. Every question is skippable. */
export type GapQuestion = {
  id: string
  /** Field key this answer fills, e.g. `team_size`. */
  key: string
  prompt: string
  help?: string
  kind: QuestionKind
  options?: QuestionOption[]
  /** Prefilled best guess from research; null when we have nothing. */
  guess: string | null
  guessSource: EvidenceSourceType | null
  /** scale questions */
  min?: number
  max?: number
  minLabel?: string
  maxLabel?: string
  /** Research evidence shown under the question so the guess is auditable. */
  evidenceRefs: string[]
}

export type Answer = {
  questionId: string
  key: string
  /** Skipped questions are recorded as skipped, never fabricated. */
  value: string | null
  skipped: boolean
}

/* ------------------------------------------------------------------ */
/* Scoring                                                             */
/* ------------------------------------------------------------------ */

export type ScoreKey =
  | 'knowledge'
  | 'workflow'
  | 'tools'
  | 'team'
  | 'governance'
  | 'overall'

export type ScoreBreakdown = {
  key: ScoreKey
  label: string
  /** 0-100 */
  score: number
  /** One-line plain-language explanation shown next to the bar. */
  explanation: string
  /** How much of the score rests on inferred (not observed) evidence. */
  inferredShare: number
}

export type Scores = {
  dimensions: ScoreBreakdown[]
  overall: number
  /** True when most supporting evidence came from the website rather than the visitor. */
  preliminary: true | false
  note: string
}

/** How much of a workflow an agent should take on. */
export type WorkflowClass =
  | 'agent_runs_it_with_review'
  | 'agent_assists_a_person'
  | 'keep_human_led'

export type Workflow = {
  id: string
  name: string
  /** Weekly hours the visitor reported (estimate). */
  weeklyHours: number | null
  /** 0-100, computed in code from the inputs below. */
  automationPotential: number
  classification: WorkflowClass
  /** Human-readable reason for the classification. */
  rationale: string
  inputs: {
    repeatability: number
    documentation: number
    weeklyHours: number
    dataSensitivity: number
    toolAccess: number
  }
  /** Estimated hours saved per week. Only from visitor-provided hours. */
  estimatedHoursSavedPerWeek: number | null
  hoursSavedFormula: string
  evidenceRefs: string[]
}

/* ------------------------------------------------------------------ */
/* Agent team                                                          */
/* ------------------------------------------------------------------ */

export type AutonomyLevel = 'suggests' | 'drafts' | 'acts_with_approval'

/** Departments a company can have. Agents stem from the ones that apply. */
export type DepartmentName =
  | 'research'
  | 'product'
  | 'design'
  | 'marketing'
  | 'sales'
  | 'finance'
  | 'customer_support'
  | 'hr'
  | 'agent_workforce'
  | 'legal'
  | 'operations'
  | 'leadership'

export type Department = {
  name: DepartmentName
  /** One line on what this department owns for this company. */
  focus: string
  /** Role library agent ids that stem from this department. May be empty. */
  agents: string[]
}

/** A tool suggested for one agent, with what it is used for. */
export type RecommendedTool = { tool: string; use: string }

/** A tool category for the organization as a whole, with example tools. */
export type ToolRecommendation = { category: string; why: string; examples: string[] }

export type DesignedAgent = {
  id: string
  name: string
  /** One sentence. */
  mission: string
  /** Accountable human role (not a person's name). */
  owner_role: string
  trigger: string
  cadence: string
  /** Named brain collections + data sources. */
  inputs: string[]
  outputs: string[]
  /** Generic integration names only, never vendor secrets. */
  tools_and_integrations: string[]
  /** Concrete capabilities this agent needs to do its job well. */
  skills: string[]
  /** Suggested tools for this agent: well-known names or generic categories. */
  recommended_tools: RecommendedTool[]
  autonomy_level: AutonomyLevel
  human_review_gate: string
  handoffs: { to: string; from: string; passes: string }[]
  /** A measure the company already tracks, else "needs defining". Never invented. */
  existing_metric: string
  risks_and_guardrails: string[]
  effort: 'low' | 'medium' | 'high'
  dependencies: string[]
  /** Workflow ids or evidence ids this agent is tied to. */
  evidence_refs: string[]
}

export type TeamDesign = {
  agents: DesignedAgent[]
  /** The departments that apply to this company; agents stem from them. */
  departments: Department[]
  /** Suggested tool categories for the organization as a whole. */
  tool_recommendations: ToolRecommendation[]
  /** Mermaid graph of agents, owners and handoffs. */
  team_map_mermaid: string
  shared_brain_access_rules: string[]
  escalation_path: string
  review_cadence: string
  build_order: { agent_id: string; minimum_brain: string }[]
  top_three: { agent_id: string; why: string }[]
}

/* ------------------------------------------------------------------ */
/* Company Brain                                                       */
/* ------------------------------------------------------------------ */

export type BrainCard = {
  id: string
  title: string
  /** Card body. Never invented — missing content is stated as missing. */
  content: string
  status: 'draft_from_public_info' | 'needs_input'
  evidenceRefs: string[]
  sources: { url: string; label?: string }[]
  confidence: Confidence
}

/* ------------------------------------------------------------------ */
/* Blueprint                                                           */
/* ------------------------------------------------------------------ */

export type RoadmapPhase = {
  /** Day ranges of the 14-day Foundation Build. */
  phase: '1-5' | '6-10' | '11-14'
  title: string
  goals: string[]
  agents: string[]
  brain_needed: string[]
}

/** One of the seven Company Brain collections and its current state. */
export type BrainMapEntry = {
  name: string
  exists: 'exists' | 'partial' | 'missing'
  detail: string
  only_company_can_supply: string
}

export type Blueprint = {
  runId: string
  domain: string
  generatedAt: string
  /** 5-7 plain-language sentences. */
  executiveSummary: string
  scores: Scores
  workflows: Workflow[]
  team: TeamDesign
  brainCards: BrainCard[]
  workflowBrainMap: BrainMapEntry[]
  roadmap: RoadmapPhase[]
  risksAndGuardrails: string[]
  whatWeNeedFromYou: string[]
  nextStep: { text: string; bookingUrl: string }
  /** Concrete automation recipes the firm can build. */
  automationRecipes: {
    name: string
    targets: string
    trigger: string
    steps: string[]
    connectors: string[]
    human_review: string
    estimated_hours_saved_per_week: string
  }[]
  /** Model that served the blueprint call, for the operator report. */
  model?: string
  costUsd?: number
  /** Set when the run could only be partially produced. */
  partial?: boolean
}

/* ------------------------------------------------------------------ */
/* Run                                                                 */
/* ------------------------------------------------------------------ */

export type OrgAuditRun = {
  id: string
  domain: string
  email: string
  consent: boolean
  createdAt: string
  updatedAt: string
  status: RunStatus
  research: ResearchBundle | null
  findings: FindingSet | null
  questions: GapQuestion[]
  answers: Answer[]
  blueprint: Blueprint | null
  /** Aggregate cost of this run in USD, from actual usage. */
  costUsd: number
  modelsUsed: { tier: string; model: string; calls: number; costUsd: number }[]
  /** Set when research or the model failed but a partial result was produced. */
  warnings: string[]
  emailSent: boolean
  confirmedAt: string | null
  /** Pre-audit calibration answers from the visitor (optional). */
  calibration?: {
    team_size?: string
    primary_bottleneck?: string
    tool_stack?: string[]
  }
}

/** Persisted cost ledger entry (per-run and daily caps read from these). */
export type CostEntry = {
  at: string
  runId: string
  tier: string
  model: string
  promptTokens: number
  completionTokens: number
  costUsd: number
}
