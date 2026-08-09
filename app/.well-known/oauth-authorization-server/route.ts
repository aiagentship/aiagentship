export const dynamic = 'force-dynamic'

export function GET(request: Request) {
  const origin = new URL(request.url).origin
  return Response.json({ issuer: origin, scopes_supported: [], grant_types_supported: [], response_types_supported: [], registration_endpoint: `${origin}/auth.md`, agent_auth: { registration_supported: false, identity_types_supported: [], credential_types_supported: [] } }, { headers: { 'Cache-Control': 'public, max-age=3600' } })
}
