import { absoluteUrl } from '@/lib/site-discovery'
export function GET() {
  return Response.json(
    {
      linkset: [
        {
          anchor: absoluteUrl(),
          link: [
            { href: absoluteUrl('/agents.txt'), rel: ['service-doc'] },
            { href: absoluteUrl('/.well-known/mcp.json'), rel: ['service-desc'] },
            { href: absoluteUrl('/.well-known/mcp/server-card.json'), rel: ['service-desc'] },
            { href: absoluteUrl('/api/docs-mcp'), rel: ['service-desc'] },
            { href: absoluteUrl('/ai-index.json'), rel: ['alternate'] },
            { href: absoluteUrl('/auth.md'), rel: ['service-doc'] },
            { href: absoluteUrl('/openapi.json'), rel: ['service-desc'] },
          ],
          item: [
            { href: absoluteUrl('/openapi.json'), rel: ['service-desc'], title: 'AI Agentship API (OpenAPI)' },
            { href: absoluteUrl('/api/mcp'), rel: ['service-desc'], title: 'Agentship MCP' },
            { href: absoluteUrl('/api/docs-mcp'), rel: ['service-desc'], title: 'Agentship Docs MCP' },
            { href: absoluteUrl('/agents.txt'), rel: ['service-doc'], title: 'Agent access guide' },
          ],
        },
        {
          anchor: absoluteUrl('/api'),
          item: [
            {
              href: absoluteUrl('/openapi.json'),
              rel: ['service-desc'],
            },
            {
              href: absoluteUrl('/.well-known/mcp.json'),
              rel: ['service-desc'],
            },
            {
              href: absoluteUrl('/api/docs-mcp'),
              rel: ['service-desc'],
            },
            {
              href: absoluteUrl('/agents.txt'),
              rel: ['service-doc'],
            },
          ],
        },
      ],
    },
    {
      headers: {
        'Content-Type': 'application/linkset+json;profile="https://www.rfc-editor.org/info/rfc9727"',
        'Cache-Control': 'public, max-age=300',
      },
    },
  )
}
