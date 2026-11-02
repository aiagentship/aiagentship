import { absoluteUrl } from '@/lib/site-discovery'
import { discoveryText } from '@/lib/discovery-response'
export function GET() {
  return discoveryText(`User-agent: *
Allow: /
Disallow: /api/private/

# Forthcoming Bing AI-training preference; public pages remain open for search and grounding.
User-agent: __usage_ai-training
Disallow: /

# Public search and answer retrieval are welcome.
# Content-Signal communicates an advisory preference; it is not access control.
Content-Signal: search=yes, ai-input=yes, ai-train=no

Sitemap: ${absoluteUrl('/sitemap.xml')}

# Agent guide: ${absoluteUrl('/agents.txt')}
# LLM summary: ${absoluteUrl('/llms.txt')}
# Full content: ${absoluteUrl('/llms-full.txt')}
# WebMCP tools: ${absoluteUrl('/.well-known/mcp.json')}
`)
}
