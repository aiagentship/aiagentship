// Gap questions: the checklist of required fields, and how we decide which of
// them still need asking. Deterministic code, not an LLM.
//
// Rules: at most LIMITS.maxQuestions questions, only what research left open,
// mostly multiple choice or a scale, every question prefilled with the best
// guess when we have one, and everything skippable.

import { LIMITS } from './config.ts'
import { detectIndustry, BASE_WORKFLOW_LABELS, type IndustryProfile } from './industry.ts'
import type { Answer, EvidenceSourceType, Finding, FindingSet, GapQuestion, QuestionOption } from './types.ts'

export type QuestionDefinition = {
  key: string
  prompt: string
  help?: string
  kind: 'choice' | 'multi' | 'scale' | 'text'
  options?: QuestionOption[]
  min?: number
  max?: number
  minLabel?: string
  maxLabel?: string
  /** Lower runs earlier: ask the questions that move scores the most first. */
  priority: number
  /** Group of findings used to guess the answer. */
  guessFromGroups: string[]
  /** Regexes that, matched against findings, mean "already answered". */
  knownWhen?: RegExp[]
  /** Regexes that produce a prefilled guess from a finding value. */
  guessWhen?: RegExp[]
}

const TEAM_BANDS: QuestionOption[] = [
  { value: '1-5', label: '1 to 5 people' },
  { value: '6-15', label: '6 to 15 people' },
  { value: '16-30', label: '16 to 30 people' },
  { value: '31-50', label: '31 to 50 people' },
  { value: '51-150', label: '51 to 150 people' },
  { value: '150+', label: 'More than 150 people' },
]

const SENSITIVITY: QuestionOption[] = [
  { value: 'low', label: 'Low: mostly public or internal material' },
  { value: 'medium', label: 'Medium: client work and contact details' },
  { value: 'high', label: 'High: contracts, financials or regulated data' },
]

const AI_USE: QuestionOption[] = [
  { value: 'none', label: 'Nothing yet' },
  { value: 'informal', label: 'People use chat tools here and there' },
  { value: 'some', label: 'A few repeatable uses, nothing shared' },
  { value: 'structured', label: 'Shared tools and agreed ways of working' },
]

/** Departments a visitor can prioritise. Values match DEPARTMENT_NAMES in schemas.ts. */
const DEPARTMENT_FOCUS: QuestionOption[] = [
  { value: 'research', label: 'Research and discovery' },
  { value: 'product', label: 'Product and delivery' },
  { value: 'design', label: 'Design' },
  { value: 'marketing', label: 'Marketing and content' },
  { value: 'sales', label: 'Sales and proposals' },
  { value: 'operations', label: 'Operations and admin' },
  { value: 'customer_support', label: 'Customer support' },
  { value: 'finance', label: 'Finance and invoicing' },
  { value: 'hr', label: 'Hiring and HR' },
]

/** Autonomy levels match the DesignedAgent autonomy type, plus an "you decide". */
const AUTONOMY_LEVELS: QuestionOption[] = [
  { value: 'suggests', label: 'Suggests only: a human does the work' },
  { value: 'drafts', label: 'Drafts, then a human reviews before anything moves' },
  { value: 'acts_with_approval', label: 'Acts on routine work, a human approves the sensitive parts' },
  { value: 'unsure', label: 'Not sure yet, recommend the right mix' },
]

const OVERSIGHT_OWNER: QuestionOption[] = [
  { value: 'founder', label: 'The founder or owner' },
  { value: 'ops_lead', label: 'An operations or practice lead' },
  { value: 'dedicated_ops', label: 'A dedicated operations or PM person' },
  { value: 'team_lead', label: 'The lead of the affected team' },
  { value: 'unsure', label: 'Not sure yet' },
]

/**
 * The required-fields checklist. Edit this list to change what gets asked;
 * it needs no code change beyond adding an entry.
 */
export const QUESTION_CHECKLIST: QuestionDefinition[] = [
  {
    key: 'team_size',
    prompt: 'How many people work at your company?',
    help: 'Sizes the agent team and the departments around it realistically.',
    kind: 'choice',
    options: TEAM_BANDS,
    priority: 1,
    guessFromGroups: ['size'],
    knownWhen: [/team of \d|\d+ (people|employees|staff|specialists)|headcount/i],
    guessWhen: [/team of (\d{1,4})|(\d{1,4}) (?:people|employees|staff)/i],
  },
  {
    key: 'top_workflows',
    prompt: 'Which workflows should your agent team take on first?',
    help: 'Pick up to five. They become your workflow map and the jobs your first agents own.',
    kind: 'multi',
    options: [
      { value: 'proposals', label: 'Proposals and estimates' },
      { value: 'client_onboarding', label: 'Client onboarding' },
      { value: 'delivery', label: 'Delivering the work' },
      { value: 'reporting', label: 'Reporting and updates' },
      { value: 'inbound', label: 'Answering new enquiries' },
      { value: 'scheduling', label: 'Scheduling and coordination' },
      { value: 'admin', label: 'Admin and paperwork' },
      { value: 'marketing', label: 'Content and marketing' },
      { value: 'billing', label: 'Invoicing and follow-up' },
      { value: 'quality', label: 'Review and quality checks' },
    ],
    priority: 2,
    guessFromGroups: ['offers', 'company'],
    knownWhen: [/process|how we work|step 1|our approach/i],
  },
  {
    key: 'workflow_hours',
    prompt: 'Roughly how many hours a week does your team spend on those tasks in total?',
    kind: 'choice',
    options: [
      { value: '0-5', label: 'Under 5 hours' },
      { value: '5-15', label: '5 to 15 hours' },
      { value: '15-30', label: '15 to 30 hours' },
      { value: '30-60', label: '30 to 60 hours' },
      { value: '60+', label: 'More than 60 hours' },
    ],
    priority: 3,
    guessFromGroups: [],
    help: 'An estimate is fine. Hours saved figures come straight from this number.',
  },
  {
    key: 'tools',
    prompt: 'Which tools does your team live in day to day?',
    help: 'Pick the ones your agents will need. We suggest tools around what you already pay for.',
    kind: 'multi',
    options: [
      { value: 'email', label: 'Email' },
      { value: 'crm', label: 'A CRM' },
      { value: 'docs', label: 'Docs or a wiki' },
      { value: 'spreadsheet', label: 'Spreadsheets' },
      { value: 'project_mgmt', label: 'Project management' },
      { value: 'accounting', label: 'Accounting software' },
      { value: 'chat', label: 'Team chat' },
      { value: 'helpdesk', label: 'A help desk' },
      { value: 'drive', label: 'Cloud file storage' },
      { value: 'other', label: 'Something else' },
    ],
    priority: 4,
    guessFromGroups: ['tools'],
    knownWhen: [/.{10,}/],
  },
  {
    key: 'knowledge_home',
    prompt: 'Where does your company knowledge live today?',
    help: 'This is where your Company Brain starts.',
    kind: 'choice',
    options: [
      { value: 'in_heads', label: 'Mostly in people’s heads' },
      { value: 'docs', label: 'Shared documents or a wiki' },
      { value: 'drive', label: 'A shared drive with folders' },
      { value: 'mixture', label: 'A mixture, nothing central' },
      { value: 'structured', label: 'A structured system we maintain' },
    ],
    priority: 5,
    guessFromGroups: ['company'],
    knownWhen: [/wiki|knowledge base|shared drive|in people|documented/i],
    guessWhen: [/wiki|knowledge base|shared drive|documentation/i],
  },
  {
    key: 'data_sensitivity',
    prompt: 'How sensitive is the data your agents would touch?',
    help: 'This lowers automation scores where it should.',
    kind: 'choice',
    options: SENSITIVITY,
    priority: 6,
    guessFromGroups: [],
  },
  {
    key: 'ai_use',
    prompt: 'How is your team using AI today?',
    kind: 'choice',
    options: AI_USE,
    priority: 7,
    guessFromGroups: [],
  },
  {
    key: 'bottleneck',
    prompt: 'What is the single biggest bottleneck in the business right now?',
    help: 'One sentence is plenty. It decides which agent gets built first.',
    kind: 'text',
    priority: 8,
    guessFromGroups: [],
  },
  {
    key: 'department_focus',
    prompt: 'Which departments should your agent team help first?',
    help: 'Pick the ones that matter most. The department map is shaped by what the audit found, so this sets the order, not the contents.',
    kind: 'multi',
    options: DEPARTMENT_FOCUS,
    priority: 9,
    guessFromGroups: ['offers', 'company'],
    knownWhen: [/department/i],
  },
  {
    key: 'agent_autonomy',
    prompt: 'How much should an agent be allowed to do before a human steps in?',
    help: 'Sets the default autonomy of every agent in your design. Sensitive work always gets a review gate.',
    kind: 'choice',
    options: AUTONOMY_LEVELS,
    priority: 10,
    guessFromGroups: [],
  },
  {
    key: 'oversight_owner',
    prompt: 'Who will own the agent team week to week?',
    help: 'A job title, never a person’s name. It becomes the accountable owner on every agent.',
    kind: 'choice',
    options: OVERSIGHT_OWNER,
    priority: 11,
    guessFromGroups: [],
  },
]

/** Map a sensitivity answer to the 0-5 scale the scoring uses. */
export function sensitivityScale(value: string | null): number {
  if (value === 'high') return 5
  if (value === 'medium') return 3
  if (value === 'low') return 1
  return 3
}

/** Find a finding that best matches a definition's guess rules. */
function guessFromFindings(
  definition: QuestionDefinition,
  findings: Finding[],
): { value: string; source: EvidenceSourceType; refs: string[] } | null {
  const pool = definition.guessFromGroups.length
    ? findings.filter((finding) => definition.guessFromGroups.includes(finding.group))
    : findings
  if (!pool.length) return null

  for (const pattern of definition.guessWhen ?? []) {
    const hit = pool.find((finding) => pattern.test(finding.value))
    if (hit) {
      const match = pattern.exec(hit.value)
      const extracted = match && match.length > 1 ? [...match].slice(1).find(Boolean) : null
      return {
        value: (extracted ?? hit.value).trim(),
        source: hit.evidence.source_type === 'inferred' ? 'inferred' : 'website',
        refs: [hit.id],
      }
    }
  }
  return null
}

function isKnown(definition: QuestionDefinition, findings: Finding[], answers: Answer[]): boolean {
  const answered = answers.find((answer) => answer.key === definition.key && !answer.skipped && answer.value)
  if (answered) return true
  return (definition.knownWhen ?? []).some((pattern) =>
    findings.some((finding) => pattern.test(`${finding.label} ${finding.value}`)),
  )
}

/** Reword the workflow prompt so the industry tailoring is visible in step 3. */
function adjustWorkflowPrompt(prompt: string, industry: IndustryProfile): string {
  return `${prompt} Tailored for a ${industry.label.toLowerCase()}.`
}

/**
 * Choose which questions still need asking, prefilled where research allows.
 * Returns at most `maxQuestions`, ordered by priority.
 */
export function buildQuestions(
  findingSet: FindingSet | null,
  answers: Answer[],
  options: { maxQuestions?: number; checklist?: QuestionDefinition[] } = {},
): GapQuestion[] {
  const findings = findingSet?.findings ?? []
  const max = Math.min(options.maxQuestions ?? LIMITS.maxQuestions, LIMITS.maxQuestions)
  const industry = detectIndustry({ domain: findingSet?.domain ?? '', findings })

  // Industry tailoring: swap in the industry's workflow labels and add its one
  // extra question. Deterministic, evidence-driven, and skipped entirely when
  // an explicit checklist override is passed (tests, presets).
  const checklist: QuestionDefinition[] = [...(options.checklist ?? QUESTION_CHECKLIST)]
  if (industry) {
    if (industry.workflowLabels) {
      const index = checklist.findIndex((definition) => definition.key === 'top_workflows')
      if (index >= 0) {
        const base = checklist[index]
        checklist[index] = {
          ...base,
          prompt: adjustWorkflowPrompt(base.prompt, industry),
          options: (base.options ?? []).map((option) => ({
            ...option,
            label: industry.workflowLabels![option.value] ?? option.label,
          })),
        }
      }
    }
    if (industry.extraQuestion) checklist.push(industry.extraQuestion)
  }

  const pending = checklist
    .filter((definition) => !isKnown(definition, findings, answers))
    .sort((a, b) => a.priority - b.priority)

  return pending.slice(0, max).map((definition) => {
    const guess = guessFromFindings(definition, findings)
    return {
      id: `q-${definition.key}`,
      key: definition.key,
      prompt: definition.prompt,
      ...(definition.help ? { help: definition.help } : {}),
      kind: definition.kind,
      ...(definition.options ? { options: definition.options } : {}),
      guess: guess?.value ?? null,
      guessSource: guess?.source ?? null,
      ...(definition.kind === 'scale'
        ? {
            min: definition.min ?? 0,
            max: definition.max ?? 10,
            ...(definition.minLabel ? { minLabel: definition.minLabel } : {}),
            ...(definition.maxLabel ? { maxLabel: definition.maxLabel } : {}),
          }
        : {}),
      evidenceRefs: guess?.refs ?? [],
    }
  })
}

/** Normalise a submitted answer. Missing/skipped values are recorded, never invented. */
export function normaliseAnswers(
  questions: GapQuestion[],
  submitted: Record<string, unknown>,
): Answer[] {
  return questions.map((question) => {
    const raw = submitted[question.key]
    if (raw === undefined || raw === null || raw === '' || raw === '__skipped') {
      return { questionId: question.id, key: question.key, value: null, skipped: true }
    }
    const value = Array.isArray(raw) ? raw.filter(Boolean).join(',') : String(raw)
    const capped = value.slice(0, 600)
    return { questionId: question.id, key: question.key, value: capped, skipped: false }
  })
}

/** Read one answer back as a string. */
export function answerOf(answers: Answer[], key: string): string | null {
  const found = answers.find((answer) => answer.key === key)
  return found && !found.skipped ? found.value : null
}

/** Multi-select answers as an array. */
export function answerList(answers: Answer[], key: string): string[] {
  const value = answerOf(answers, key)
  return value ? value.split(',').filter(Boolean) : []
}
