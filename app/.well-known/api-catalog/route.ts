import { absoluteUrl } from '@/lib/site-discovery'
export function GET() {
  return Response.json({ linkset: [{ anchor: absoluteUrl(), link: [{ href: absoluteUrl('/agents.txt'), rel: ['service-doc'] }, { href: absoluteUrl('/.well-known/mcp.json'), rel: ['service-desc'] }, { href: absoluteUrl('/ai-index.json'), rel: ['alternate'] }, { href: absoluteUrl('/auth.md'), rel: ['service-doc'] }] }] }, { headers: { 'Content-Type': 'application/linkset+json', 'Cache-Control': 'public, max-age=300' } })
}
