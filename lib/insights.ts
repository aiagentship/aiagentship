import fs from 'node:fs'
import path from 'node:path'

export type Insight = {
  slug: string
  title: string
  description: string
  date: string
  updated: string
  category: string
  tags: string[]
  author: string
  readingTime: number
  body: string
}

const INSIGHTS_DIR = path.join(process.cwd(), 'content', 'insights')

function parseFrontmatter(raw: string): { meta: Record<string, string>; body: string } {
  const match = raw.match(/^---\n([\s\S]*?)\n---\n?([\s\S]*)$/)
  if (!match) return { meta: {}, body: raw.trim() }
  const meta: Record<string, string> = {}
  for (const line of match[1].split('\n')) {
    const entry = line.match(/^([A-Za-z_]+):\s*(.*)$/)
    if (entry) meta[entry[1]] = entry[2].trim().replace(/^["']|["']$/g, '')
  }
  return { meta, body: match[2].trim() }
}

function readInsight(fileName: string): Insight {
  const raw = fs.readFileSync(path.join(INSIGHTS_DIR, fileName), 'utf8')
  const { meta, body } = parseFrontmatter(raw)
  const slug = meta.slug || fileName.replace(/\.md$/, '')
  const tags = meta.tags ? meta.tags.replace(/^\[|\]$/g, '').split(',').map((tag) => tag.trim()).filter(Boolean) : []
  const words = body.split(/\s+/).filter(Boolean).length
  return {
    slug,
    title: meta.title || slug,
    description: meta.description || '',
    date: meta.date || '',
    updated: meta.updated || meta.date || '',
    category: meta.category || 'Insights',
    tags,
    author: meta.author || 'AI Agentship',
    readingTime: Math.max(1, Math.round(words / 220)),
    body,
  }
}

/** Every published insight, newest first. Files are the source of truth. */
export function getAllInsights(): Insight[] {
  if (!fs.existsSync(INSIGHTS_DIR)) return []
  return fs
    .readdirSync(INSIGHTS_DIR)
    .filter((file) => file.endsWith('.md') && file.toLowerCase() !== 'readme.md')
    .map(readInsight)
    .filter((insight) => insight.title && insight.date)
    .sort((a, b) => b.date.localeCompare(a.date))
}

export function getInsight(slug: string): Insight | undefined {
  return getAllInsights().find((insight) => insight.slug === slug)
}

export function insightCategories(): string[] {
  return [...new Set(getAllInsights().map((insight) => insight.category))].sort()
}
