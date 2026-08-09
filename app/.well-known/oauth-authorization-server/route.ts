export const dynamic = 'force-dynamic'

export function GET(request: Request) {
  const origin = new URL(request.url).origin
  return Response.json({ issuer: origin, scopes_supported: [], grant_types_supported: [], response_types_supported: [], agent_auth: { skill: 'https://isitagentready.com/.well-known/agent-skills/auth-md/SKILL.md', register_uri: `${origin}/auth.md`, registration_supported: false, methods_supported: ['human_reviewed_contact'], identity_types_supported: [], credential_types_supported: [] } }, { headers: { 'Cache-Control': 'public, max-age=3600' } })
}
