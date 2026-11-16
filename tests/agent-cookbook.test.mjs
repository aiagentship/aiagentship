import { test } from 'node:test'
import assert from 'node:assert/strict'

import {
  RECIPES,
  DEPARTMENTS,
  INDUSTRIES,
  STACKS,
  getRecipe,
  searchRecipes,
  filterRecipes,
  departmentCounts,
  industryCounts,
  stackCounts,
  suggestRecipes,
  commonTools,
  findCoveringRecipe,
} from '../lib/agent-cookbook/recipes.ts'
import { COOKBOOK_SYSTEM_PROMPT, buildCookbookUserPrompt } from '../lib/agent-cookbook/prompt.ts'
import { GeneratedRecipeSchema } from '../lib/agent-cookbook/schema.ts'

/* ------------------------------------------------- dataset integrity */

test('the cookbook ships a substantial library', () => {
  assert.ok(RECIPES.length >= 16, `expected at least 16 recipes, got ${RECIPES.length}`)
})

test('recipe ids and slugs are unique and url-safe', () => {
  const ids = new Set(RECIPES.map((r) => r.id))
  const slugs = new Set(RECIPES.map((r) => r.slug))
  assert.equal(ids.size, RECIPES.length, 'duplicate recipe id')
  assert.equal(slugs.size, RECIPES.length, 'duplicate recipe slug')
  for (const r of RECIPES) {
    assert.match(r.slug, /^[a-z0-9]+(-[a-z0-9]+)*$/, `slug ${r.slug} is not kebab-case`)
  }
})

test('every recipe belongs to a known department and industry, and its stacks are all filterable', () => {
  for (const r of RECIPES) {
    assert.ok(DEPARTMENTS.includes(r.department), `${r.slug} has unknown department ${r.department}`)
    assert.ok(INDUSTRIES.includes(r.industry), `${r.slug} has unknown industry ${r.industry}`)
    assert.ok(r.stack.length >= 1, `${r.slug} has no stack tags`)
    for (const tag of r.stack) {
      assert.ok(STACKS.includes(tag), `${r.slug} uses stack tag "${tag}" missing from STACKS chips`)
    }
  }
})

test('every recipe carries the full recipe-card fields', () => {
  for (const r of RECIPES) {
    assert.ok(r.title.length >= 8, `${r.slug}: title too short`)
    assert.ok(r.summary.length >= 40, `${r.slug}: summary too short`)
    assert.ok(r.trigger.length >= 10, `${r.slug}: trigger missing`)
    assert.ok(r.tools.length >= 2, `${r.slug}: needs at least two tools`)
    assert.ok(r.timeToValue.startsWith('About '), `${r.slug}: time-to-value must read as an estimate`)
    assert.ok(['quick-win', 'weekend', 'project'].includes(r.difficulty), `${r.slug}: bad difficulty`)
    assert.ok(r.steps.length >= 3 && r.steps.length <= 7, `${r.slug}: step count out of range`)
    for (const step of r.steps) {
      assert.ok(step.agent && step.action && step.handoff, `${r.slug}: incomplete step`)
    }
    assert.ok(r.blueprint.architecture.length >= 60, `${r.slug}: blueprint architecture too thin`)
    assert.ok(r.blueprint.guardrails.length >= 2, `${r.slug}: needs guardrails`)
    assert.ok(r.blueprint.metrics.length >= 2, `${r.slug}: needs metrics`)
    assert.ok(r.blueprint.failureModes.length >= 2, `${r.slug}: needs failure modes`)
  }
})

test('every skill is a copy-ready SKILL.md', () => {
  for (const r of RECIPES) {
    assert.ok(r.skill.startsWith('---\n'), `${r.slug}: skill needs YAML frontmatter`)
    assert.ok(r.skill.includes('name: '), `${r.slug}: frontmatter needs a name`)
    assert.ok(r.skill.includes('## When to use'), `${r.slug}: skill needs a When to use section`)
    assert.ok(r.skill.includes('## Guardrails'), `${r.slug}: skill needs a Guardrails section`)
    assert.ok(!/TODO|fill in|placeholder/i.test(r.skill), `${r.slug}: skill has placeholder text`)
  }
})

test('every workflow string is valid JSON with the portable spec shape', () => {
  for (const r of RECIPES) {
    let parsed
    try {
      parsed = JSON.parse(r.workflow)
    } catch (err) {
      assert.fail(`${r.slug}: workflow is not valid JSON (${err.message})`)
    }
    assert.equal(typeof parsed.name, 'string', `${r.slug}: workflow needs a name`)
    assert.ok(parsed.trigger, `${r.slug}: workflow needs a trigger`)
    assert.ok(Array.isArray(parsed.steps) && parsed.steps.length >= 3, `${r.slug}: workflow needs steps`)
    for (const step of parsed.steps) {
      assert.ok(step.id && step.agent && step.action, `${r.slug}: incomplete workflow step`)
    }
    assert.ok(Array.isArray(parsed.guardrails) && parsed.guardrails.length >= 2, `${r.slug}: workflow needs guardrails`)
    assert.ok(Array.isArray(parsed.failure_modes) && parsed.failure_modes.length >= 2, `${r.slug}: workflow needs failure modes`)
  }
})

/* ------------------------------------------------------- copy rules */

function collectStrings(value, out = []) {
  if (typeof value === 'string') out.push(value)
  else if (Array.isArray(value)) for (const v of value) collectStrings(v, out)
  else if (value && typeof value === 'object') for (const v of Object.values(value)) collectStrings(v, out)
  return out
}

test('no recipe contains em or en dashes anywhere', () => {
  for (const r of RECIPES) {
    for (const s of collectStrings(r)) {
      assert.ok(!/[\u2014\u2013]/.test(s), `${r.slug}: dash found in: ${s.slice(0, 80)}`)
    }
  }
})

test('recipe prose uses typographic apostrophes', () => {
  for (const r of RECIPES) {
    for (const s of collectStrings(r)) {
      assert.ok(!/\w'\w/.test(s), `${r.slug}: straight apostrophe in: ${s.slice(0, 80)}`)
    }
  }
})

test('no recipe promises outcomes or invents statistics', () => {
  const banned = /\b(guarantee|guaranteed|guarantees|guaranteeing|will increase|will boost|will double|will cut|will save you)\b/i
  for (const r of RECIPES) {
    for (const s of collectStrings(r)) {
      assert.ok(!banned.test(s), `${r.slug}: outcome promise in: ${s.slice(0, 100)}`)
      assert.ok(!/\d+% (more|faster|better|increase)/i.test(s), `${r.slug}: invented statistic in: ${s.slice(0, 100)}`)
    }
  }
})

/* --------------------------------------------------- search + filter */

test('search finds recipes by workflow problem', () => {
  const hits = searchRecipes('automate clinical trial intake')
  assert.equal(hits.length, 1)
  assert.equal(hits[0].slug, 'clinical-trial-intake-automation')
})

test('search stems lightly so phrasings match', () => {
  assert.ok(searchRecipes('invoice').some((r) => r.slug === 'invoice-capture-and-gl-coding'))
  assert.ok(searchRecipes('invoices').some((r) => r.slug === 'invoice-capture-and-gl-coding'))
  assert.ok(searchRecipes('triaging tickets').some((r) => r.slug === 'tier-1-ticket-triage-draft-replies'))
})

test('search is an AND across tokens, not a broadening OR', () => {
  const all = searchRecipes('').length
  const narrowed = searchRecipes('invoice approval').length
  assert.ok(narrowed > 0, 'expected at least one invoice approval match')
  assert.ok(narrowed < all, 'additional tokens must narrow the result set')
})

test('every example chip in the UI returns at least one curated match', () => {
  const chips = [
    'Automate clinical trial intake',
    'Triage inbound leads from our website',
    'Turn webinars into a week of content',
    'Audit our SaaS spend every month',
  ]
  for (const chip of chips) {
    assert.ok(searchRecipes(chip).length > 0, `example chip found no match: ${chip}`)
  }
})

test('filters compose: department, stack and query together', () => {
  const sales = filterRecipes({ department: 'Sales' })
  assert.ok(sales.length > 0)
  assert.ok(sales.every((r) => r.department === 'Sales'))

  const n8n = filterRecipes({ stack: 'n8n' })
  assert.ok(n8n.length > 0)
  assert.ok(n8n.every((r) => r.stack.includes('n8n')))

  const both = filterRecipes({ department: 'Sales', stack: 'n8n' })
  assert.ok(both.length > 0)
  assert.ok(both.every((r) => r.department === 'Sales' && r.stack.includes('n8n')))

  const all = filterRecipes({ department: 'All', stack: 'All', query: '' })
  assert.equal(all.length, RECIPES.length)
})

test('filter chips count every recipe exactly once per department', () => {
  const counts = departmentCounts()
  const total = counts.reduce((sum, d) => sum + d.count, 0)
  assert.equal(total, RECIPES.length)
  assert.equal(counts.length, DEPARTMENTS.length)
})

test('every stack tag in use shows up in the stack chips', () => {
  const chips = stackCounts()
  assert.ok(chips.length >= 10)
  for (const r of RECIPES) {
    for (const tag of r.stack) {
      const chip = chips.find((c) => c.stack === tag)
      assert.ok(chip && chip.count > 0, `stack chip missing or zero for ${tag}`)
    }
  }
})

test('filters compose: department, industry, stack and query together', () => {
  const healthcare = filterRecipes({ industry: 'Healthcare' })
  assert.ok(healthcare.length > 0)
  assert.ok(healthcare.every((r) => r.industry === 'Healthcare'))

  const both = filterRecipes({ department: 'Operations', industry: 'Healthcare' })
  assert.ok(both.length > 0)
  assert.ok(both.every((r) => r.department === 'Operations' && r.industry === 'Healthcare'))

  const all = filterRecipes({ department: 'All', industry: 'All', stack: 'All', query: '' })
  assert.equal(all.length, RECIPES.length)
})

test('industry chips count every recipe exactly once', () => {
  const counts = industryCounts()
  const total = counts.reduce((sum, i) => sum + i.count, 0)
  assert.equal(total, RECIPES.length)
  for (const c of counts) assert.ok(c.count > 0)
})

test('suggestRecipes returns the closest matches when a search misses', () => {
  const hits = suggestRecipes('automate clinical trial intake for our research site', 3)
  assert.ok(hits.length > 0)
  assert.ok(hits.some((r) => r.slug === 'clinical-trial-intake-automation'))
  assert.equal(suggestRecipes('').length, 0)
})

test('commonTools returns real stack tags grounded in the recipe set', () => {
  const tools = commonTools(RECIPES, 3)
  assert.equal(tools.length, 3)
  for (const t of tools) assert.ok(STACKS.includes(t), `unknown tool ${t}`)
})
test('findCoveringRecipe detects an already-covered problem', () => {
  const hit = findCoveringRecipe('automate clinical trial intake')
  assert.equal(hit?.slug, 'clinical-trial-intake-automation')
  assert.equal(getRecipe('no-such-recipe'), undefined)
})

/* ------------------------------------------------------ AI generator */

test('the generator system prompt locks the output contract', () => {
  assert.match(COOKBOOK_SYSTEM_PROMPT, /No em dashes or en dashes/)
  assert.match(COOKBOOK_SYSTEM_PROMPT, /Reply with one JSON object only/)
  assert.match(COOKBOOK_SYSTEM_PROMPT, /SKILL\.md/)
  assert.match(COOKBOOK_SYSTEM_PROMPT, /Never invent statistics/)
  assert.match(COOKBOOK_SYSTEM_PROMPT, /human approval/)
  assert.match(COOKBOOK_SYSTEM_PROMPT, /valid JSON/)
})

test('the user prompt carries the workflow problem verbatim', () => {
  const prompt = buildCookbookUserPrompt({ problem: 'Automate clinical trial intake for our research site' })
  assert.ok(prompt.includes('Automate clinical trial intake for our research site'))
  assert.ok(prompt.includes('Department hint: none'))
  const withHint = buildCookbookUserPrompt({ problem: 'Triage inbound leads fast', departmentHint: 'Sales' })
  assert.ok(withHint.includes('Department hint: Sales'))
  const withIndustry = buildCookbookUserPrompt({ problem: 'Triage inbound leads fast', industryHint: 'Healthcare' })
  assert.ok(withIndustry.includes('Industry hint: Healthcare'))
})

test('the generated recipe schema accepts a full recipe and rejects an empty one', () => {
  const valid = {
    title: 'Automate contract renewal reminders',
    department: 'Legal',
    industry: 'General',
    bottleneck: 'Renewal chasing',
    summary: 'Track renewal dates across your contract register and remind the owner before anything lapses, with the key terms attached to each reminder.',
    trigger: 'A contract enters its renewal window 60 days before expiry.',
    tools: ['Postgres for the contract register', 'Gmail for reminder drafts', 'Slack for owner pings'],
    stack: ['Postgres', 'Gmail', 'Slack'],
    timeToValue: 'About 2 days',
    difficulty: 'quick-win',
    steps: [
      { agent: 'Watcher', action: 'Scan the register for contracts inside the renewal window.', handoff: 'Hands the due-soon list to the Reminder drafter.' },
      { agent: 'Reminder drafter', action: 'Draft a reminder per contract with the key terms attached.', handoff: 'Hands drafts to the Owner pinger.' },
      { agent: 'Owner pinger', action: 'Ping each owner in Slack with the draft and the deadline.', handoff: 'Owner acts or asks for a hold.' },
    ],
    skill: '---\nname: renewal-reminders\ndescription: Remind contract owners before renewals lapse.\n---\n\n# Renewal Reminders\n\n## When to use\n- A contract is inside its renewal window.\n\n## Inputs\n- Contract register with renewal dates and owners (required).\n\n## Process\n1. Scan for contracts inside the window.\n2. Draft the reminder with key terms.\n3. Ping the owner in Slack.\n\n## Outputs\n- Slack reminder with the draft attached.\n\n## Tools and integrations\n- Postgres, Gmail, Slack.\n\n## Guardrails\n- Drafts only for email; humans send.\n- Never change a contract date.\n\n## Examples\n- "Renewal in 45 days." -> reminder drafted and owner pinged.',
    workflow: '{\n  "name": "Renewal reminders",\n  "version": 1,\n  "trigger": { "type": "schedule", "cron": "0 8 * * 1" },\n  "steps": [\n    { "id": "scan", "agent": "Watcher", "uses": ["Postgres"], "action": "Find contracts inside the renewal window." },\n    { "id": "draft", "agent": "Reminder drafter", "uses": ["Claude API"], "needs": ["scan"], "action": "Draft reminders with key terms." },\n    { "id": "ping", "agent": "Owner pinger", "uses": ["Slack API"], "needs": ["draft"], "action": "Ping each owner with the draft." }\n  ],\n  "guardrails": ["never change a contract date"],\n  "failure_modes": ["register stale -> flag for cleanup"]\n}',
    blueprint: {
      architecture: 'A weekly schedule scans the contract register in Postgres for renewal windows, drafts one reminder per contract with the key terms pulled from the row, and pings the owner in Slack. Email reminders stay drafts until the owner approves.',
      guardrails: ['Never alter contract dates or send email without the owner.', 'Every reminder cites the register row it came from.'],
      metrics: ['Reminders sent before the window closes.', 'Renewals missed despite a reminder.'],
      failureModes: ['Register missing an owner: route to the legal ops queue instead of pinging nobody.', 'Duplicate windows: one reminder per contract per window, keyed on contract ID.'],
    },
  }
  const parsed = GeneratedRecipeSchema.safeParse(valid)
  assert.ok(parsed.success, `valid recipe rejected: ${parsed.success ? '' : JSON.stringify(parsed.error.issues.slice(0, 3))}`)
  assert.equal(GeneratedRecipeSchema.safeParse({}).success, false, 'empty object must be rejected')
  assert.equal(
    GeneratedRecipeSchema.safeParse({ ...valid, steps: [] }).success,
    false,
    'recipe without steps must be rejected',
  )
})
