export const dynamic = 'force-static'

const body = `# AI Agentship crawler policy
User-agent: *
Allow: /
Disallow: /api/private/

User-agent: GPTBot
Allow: /
Disallow: /api/private/

User-agent: OAI-SearchBot
Allow: /

User-agent: Claude-Web
Allow: /

User-agent: Google-Extended
Allow: /

Content-Signal: ai-train=no, search=yes, ai-input=no

Sitemap: https://www.aiagentship.com/sitemap.xml
Host: https://www.aiagentship.com

# Agent-readable resources
# LLM guide: https://www.aiagentship.com/llms.txt
# Agent guide: https://www.aiagentship.com/agents.txt
# WebMCP manifest: https://www.aiagentship.com/.well-known/mcp.json
`

export function GET() {
  return new Response(body, { headers: { 'Content-Type': 'text/plain; charset=utf-8', 'Cache-Control': 'public, max-age=3600' } })
}
