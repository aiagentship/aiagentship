import { absoluteUrl } from '@/lib/site-discovery'
export function GET() {
  return Response.json(
    {
      version: '1.0',
      catalog: {
        name: 'AI Agentship Agentic Resource Discovery',
        description: 'Agentic resources for AI Agentship: MCP servers, agent skills, A2A agent card, and public APIs.',
        homepage: absoluteUrl(),
        updated: '2026-12-26',
      },
      resources: {
        mcp_servers: [
          {
            name: 'com.aiagentship/mcp',
            url: absoluteUrl('/api/mcp'),
            transport: 'streamable-http',
            description: 'Read-only MCP tools for company overview, services, pricing, FAQ, contact, and audit availability.',
            card: absoluteUrl('/.well-known/mcp/server-card.json'),
            trustManifest: {
              identity: absoluteUrl('/#organization'),
              schema: 'https://ai-catalog.io/trust/v1',
              attestations: [
                { type: 'domain-verified', contributor: absoluteUrl(), evidence: 'DNS-controlled domain' },
              ],
            },
          },
          {
            name: 'com.aiagentship/docs-mcp',
            url: absoluteUrl('/api/docs-mcp'),
            transport: 'streamable-http',
            description: 'Documentation MCP server: search and read AI Agentship guides, articles, and reference content.',
            card: absoluteUrl('/api/docs-mcp'),
            trustManifest: {
              identity: absoluteUrl('/#organization'),
              schema: 'https://ai-catalog.io/trust/v1',
              attestations: [
                { type: 'domain-verified', contributor: absoluteUrl(), evidence: 'DNS-controlled domain' },
              ],
            },
          },
        ],
        agent_cards: [
          {
            name: 'AI Agentship Agent',
            url: absoluteUrl('/.well-known/agent-card.json'),
            description: 'A2A agent card describing AI Agentship agent capabilities.',
          },
        ],
        skills_index: absoluteUrl('/.well-known/agent-skills/index.json'),
        api_catalog: absoluteUrl('/.well-known/api-catalog'),
        llms_txt: absoluteUrl('/llms.txt'),
        agents_txt: absoluteUrl('/agents.txt'),
        auth_md: absoluteUrl('/auth.md'),
        oauth_protected_resource: absoluteUrl('/.well-known/oauth-protected-resource'),
        oauth_authorization_server: absoluteUrl('/.well-known/oauth-authorization-server'),
        web_bot_auth_directory: absoluteUrl('/.well-known/http-message-signatures-directory'),
      },
    },
    { headers: { 'Content-Type': 'application/json', 'Cache-Control': 'public, max-age=3600' } },
  )
}
