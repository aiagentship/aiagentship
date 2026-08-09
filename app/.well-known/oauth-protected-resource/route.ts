export const dynamic = 'force-dynamic'

export function GET(request: Request) {
  const origin = new URL(request.url).origin
  return Response.json({ resource: origin, authorization_servers: [], scopes_supported: [], bearer_methods_supported: [], protected_resource_supported: false }, { headers: { 'Cache-Control': 'public, max-age=3600' } })
}
