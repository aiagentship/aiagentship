// Server-only loader for the lead magnet library in content/skills and
// content/teardowns, plus one generated skill per AI Department.
// Never import this from a client component.
import { readFileSync, readdirSync } from 'fs'
import { join } from 'path'
import { AI_DEPARTMENTS } from '@/content/departments'

export type LeadMagnet = {
  slug: string
  kind: 'skill' | 'teardown'
  title: string
  category: string
  target_buyer: string
  monetization_model: string
  summary: string
  body: string
}

function parseFrontmatter(raw: string): { meta: Record<string, string>; body: string } {
  const match = raw.match(/^---\r?\n([\s\S]*?)\r?\n---\r?\n?([\s\S]*)$/)
  if (!match) return { meta: {}, body: raw }
  const meta: Record<string, string> = {}
  for (const line of match[1].split(/\r?\n/)) {
    const i = line.indexOf(':')
    if (i > 0) meta[line.slice(0, i).trim()] = line.slice(i + 1).trim()
  }
  return { meta, body: match[2] }
}

function load(dir: string, kind: 'skill' | 'teardown'): LeadMagnet[] {
  try {
    return readdirSync(dir)
      .filter((file) => file.endsWith('.md'))
      .sort()
      .map((file) => {
        const raw = readFileSync(join(dir, file), 'utf8')
        const { meta, body } = parseFrontmatter(raw)
        const slug = file.replace(/\.md$/, '')
        return {
          slug,
          kind,
          title: meta.title || slug,
          category: meta.category || '',
          target_buyer: meta.target_buyer || '',
          monetization_model: meta.monetization_model || '',
          summary: meta.summary || '',
          body,
        }
      })
  } catch {
    return []
  }
}

// One callable skill per AI Department, generated from the department model.
const departmentMagnets: LeadMagnet[] = AI_DEPARTMENTS.map((dept) => ({
  slug: dept.slug,
  kind: 'skill' as const,
  title: `${dept.name} Department Skill`,
  category: 'AI Department',
  target_buyer: 'Professional services firms building an agent workforce',
  monetization_model: 'MCP-callable skill; partner sign-off on client-facing output',
  summary: dept.mission,
  body: [
    `# ${dept.name} Department Skill`,
    '',
    '## Mission',
    dept.mission,
    '',
    '## What it owns in the Company Harness',
    dept.harnessRole,
    '',
    '## Company Brain sources',
    ...dept.brainSources.map((source) => `- ${source}`),
    '',
    '## Agent Jobs it can mint',
    ...dept.factoryRoles.map((role) => `- ${role}`),
    '',
    '## Metrics',
    ...dept.metrics.map((metric) => `- ${metric}`),
    '',
    '## Use it',
    `Call get_lead_magnet(slug='${dept.slug}') on https://www.aiagentship.com/api/mcp, or email darla-agent@agentmail.to with the task.`,
    '',
    '## Guardrails',
    '- Client-facing output requires partner approval before release.',
    '- Cite the source for every claim; never invent a number.',
  ].join('\n'),
}))

export const LEAD_MAGNETS: LeadMagnet[] = [
  ...load('content/skills', 'skill'),
  ...departmentMagnets,
  ...load('content/teardowns', 'teardown'),
]

export function getLeadMagnet(slug: string): LeadMagnet | undefined {
  return LEAD_MAGNETS.find((magnet) => magnet.slug === slug)
}

export function leadMagnetMarkdown(magnet: LeadMagnet): string {
  return [
    '---',
    `title: ${magnet.title}`,
    `category: ${magnet.category}`,
    `target_buyer: ${magnet.target_buyer}`,
    `monetization_model: ${magnet.monetization_model}`,
    `summary: ${magnet.summary}`,
    `publisher: AI Agentship`,
    `homepage: https://www.aiagentship.com/skills`,
    '---',
    '',
    magnet.body,
  ].join('\n')
}
