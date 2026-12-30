import { llmsSummary } from '@/lib/site-discovery'
import { discoveryText } from '@/lib/discovery-response'
import { LEAD_MAGNETS } from '@/lib/lead-magnets'

export function GET() {
  const magnets = LEAD_MAGNETS.length
    ? '\n## Lead magnet library\n\nFree SKILL.md playbooks and vertical teardowns. Raw Markdown at /api/skills/<slug>.md, or call get_lead_magnet(slug) on the MCP server at /api/mcp.\n\n' +
      LEAD_MAGNETS.map((m) => `- ${m.slug}: ${m.title}`).join('\n') +
      '\n'
    : ''
  return discoveryText(llmsSummary() + magnets, 'text/plain')
}