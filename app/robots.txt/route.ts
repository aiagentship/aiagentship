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

Content-Signal: ai-train=no, search=yes, ai-input=yes

Schemamap: https://aiagentship.com/schema-map.xml
Sitemap: https://aiagentship.com/sitemap.xml
Host: https://aiagentship.com
`

export function GET() {
  return new Response(body, { headers: { 'Content-Type': 'text/plain; charset=utf-8', 'Cache-Control': 'public, max-age=3600' } })
}
