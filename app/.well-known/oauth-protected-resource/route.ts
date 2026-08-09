export const dynamic = 'force-dynamic'

export function GET(request: Request) {
  const origin = new URL(request.url).origin
  return Response.json({ resource: origin, authorization_servers: [origin], scopes_supported: [], bearer_methods_supported: ['header'], protected_resource_supported: false }, { headers: { 'Cache-Control': 'public, max-age=3600' } })
}
