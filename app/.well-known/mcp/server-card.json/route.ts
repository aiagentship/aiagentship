import { absoluteUrl } from '@/lib/site-discovery'
export function GET() {
  return Response.json(
    {
      $schema: 'https://static.modelcontextprotocol.io/schemas/v1/server-card.schema.json',
      name: 'com.aiagentship/mcp',
      description: 'AI Agentship read-only MCP tools for company overview, services, pricing, FAQ, contact, and audit availability.',
      version: '4.0.0',
      remotes: [{ url: absoluteUrl('/api/mcp') }],
    },
    { headers: { 'Content-Type': 'application/json', 'Cache-Control': 'public, max-age=3600' } },
  )
}
