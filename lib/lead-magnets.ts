// Server-only loader for the lead magnet library in content/skills and
// content/teardowns. Never import this from a client component.
import { readFileSync, readdirSync } from 'fs'
import { join } from 'path'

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

export const LEAD_MAGNETS: LeadMagnet[] = [
  ...load('content/skills', 'skill'),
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
