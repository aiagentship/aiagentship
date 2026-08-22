export const dynamic = 'force-dynamic'

export function GET(request: Request) {
  const origin = new URL(request.url).origin
  return Response.json({ linkset: [{ anchor: `${origin}/`, link: [{ href: `${origin}/auth.md`, rel: ['service-doc'] }, { href: `${origin}/`, rel: ['status'] }] }] }, { headers: { 'Content-Type': 'application/linkset+json', 'Cache-Control': 'public, max-age=3600' } })
}
