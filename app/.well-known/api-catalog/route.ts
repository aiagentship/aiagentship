export const dynamic = 'force-dynamic'

export function GET(request: Request) {
  const origin = new URL(request.url).origin
  return Response.json({ linkset: [{ anchor: `${origin}/`, link: [{ href: `${origin}/developers`, rel: ['service-doc'] }, { href: `${origin}/openapi.json`, rel: ['describedby'], type: 'application/vnd.oai.openapi+json;version=3.1' }, { href: `${origin}/.well-known/agent-card.json`, rel: ['related'] }, { href: `${origin}/`, rel: ['status'] }] }] }, { headers: { 'Content-Type': 'application/linkset+json', 'Cache-Control': 'public, max-age=3600' } })
}
