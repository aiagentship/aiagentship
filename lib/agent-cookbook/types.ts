// Data model for the Agent Cookbook: curated agent recipes plus the taxonomy
// used for filtering. Kept separate from the recipe data so the two data files
// and the lookup helpers can share one definition.

export type RecipeStep = {
  /** The agent (or human role) acting in this step. */
  agent: string
  /** What it actually does, one concrete action. */
  action: string
  /** Where the work goes next and in what form. */
  handoff: string
}

export type RecipeBlueprint = {
  /** How the pieces fit together: triggers, data stores, model calls, review gates. */
  architecture: string
  /** Hard rules the system must never break. */
  guardrails: string[]
  /** Numbers worth watching once it runs (not claimed outcomes). */
  metrics: string[]
  /** What breaks first and what to do about it. */
  failureModes: string[]
}

export type RecipeDifficulty = 'quick-win' | 'weekend' | 'project'

export type CookbookRecipe = {
  id: string
  slug: string
  title: string
  department: RecipeDepartment
  /** Industry the recipe is written for (cross-industry recipes use 'General'). */
  industry: RecipeIndustry
  /** The bottleneck this recipe clears, shown as the card's kicker. */
  bottleneck: string
  summary: string
  /** Tech stack tags, filtered in the directory. */
  stack: string[]
  /** What kicks the workflow off. */
  trigger: string
  /** Required tools and APIs. */
  tools: string[]
  /** Typical time-to-value estimate, never a promise. */
  timeToValue: string
  difficulty: RecipeDifficulty
  /** Visual handoff flow on the recipe page. */
  steps: RecipeStep[]
  /** Copy-paste-ready SKILL.md. */
  skill: string
  /** Portable JSON workflow spec (maps to n8n / Make / Zapier style tools). */
  workflow: string
  /** Deeper build notes, unlocked with an email. */
  blueprint: RecipeBlueprint
}

export const DEPARTMENTS = [
  'Sales',
  'Marketing',
  'Support',
  'Operations',
  'Finance',
  'Engineering',
  'People',
  'Legal',
] as const

export type RecipeDepartment = (typeof DEPARTMENTS)[number]

// Industries a recipe is written for. 'General' means the workflow is
// industry-agnostic; healthcare recipes live under the Operations department
// with Healthcare as their industry, since healthcare is not a department.
export const INDUSTRIES = [
  'General',
  'B2B SaaS',
  'Agencies',
  'Professional services',
  'E-commerce',
  'Healthcare',
  'Financial services',
] as const

export type RecipeIndustry = (typeof INDUSTRIES)[number]

/** Every stack tag used across the cookbook (kept sorted for filter chips). */
export const STACKS = [
  'Claude API',
  'Claude Code',
  'FHIR API',
  'Gmail',
  'Google Calendar',
  'GitHub',
  'Helpdesk API',
  'HubSpot',
  'Linear',
  'MCP',
  'n8n',
  'Postgres',
  'Sentry',
  'Slack',
  'Stripe',
] as const

export const DIFFICULTY_LABELS: Record<RecipeDifficulty, string> = {
  'quick-win': 'Quick win',
  weekend: 'Weekend build',
  project: 'Project',
}
