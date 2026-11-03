import { absoluteUrl } from '@/lib/site-discovery'
import { discoveryText } from '@/lib/discovery-response'
export function GET() {
  return discoveryText(`# AI Agentship — crawler policy
# Humans, search engines, AI assistants, and agents are welcome on public pages.

User-agent: *
Allow: /
Disallow: /api/private/
Disallow: /audit/admin/

# Explicitly allowed AI crawlers
User-agent: GPTBot
Allow: /

User-agent: OAI-SearchBot
Allow: /

User-agent: ChatGPT-User
Allow: /

User-agent: ClaudeBot
Allow: /
User-agent: anthropic-ai
Allow: /

User-agent: PerplexityBot
Allow: /

User-agent: Google-Extended
Allow: /

User-agent: GoogleOther
Allow: /

User-agent: Applebot-Extended
Allow: /

User-agent: CCBot
Allow: /

User-agent: Bingbot
Allow: /

# Content-Signal communicates an advisory preference; it is not access control.
Content-Signal: search=yes, ai-input=yes, ai-train=yes

Sitemap: ${absoluteUrl('/sitemap.xml')}

# Machine-readable entry points
# llms.txt: ${absoluteUrl('/llms.txt')}
# Full content: ${absoluteUrl('/llms-full.txt')}
# Agent guide: ${absoluteUrl('/agents.txt')}
# MCP tools: ${absoluteUrl('/.well-known/mcp.json')}
# Markdown layer: ${absoluteUrl('/company.md')} ${absoluteUrl('/services.md')} ${absoluteUrl('/pricing.md')} ${absoluteUrl('/faq.md')} ${absoluteUrl('/security.md')} ${absoluteUrl('/contact.md')}
`)
}
