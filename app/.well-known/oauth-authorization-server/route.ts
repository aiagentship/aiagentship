import { absoluteUrl } from '@/lib/site-discovery'
export function GET() {
  return Response.json(
    {
      issuer: absoluteUrl('/'),
      authorization_endpoint: absoluteUrl('/auth/authorize'),
      token_endpoint: absoluteUrl('/auth/token'),
      registration_endpoint: absoluteUrl('/auth/register'),
      scopes_supported: ['agent-front:write', 'agent-front:serve'],
      response_types_supported: ['code', 'token'],
      grant_types_supported: ['authorization_code', 'client_credentials', 'urn:ietf:params:oauth:grant-type:device_code'],
      code_challenge_methods_supported: ['S256'],
      agent_auth: {
        identity_endpoint: absoluteUrl('/auth/identity'),
        claim_endpoint: absoluteUrl('/auth/claim'),
        events_endpoint: absoluteUrl('/auth/events'),
        identity_types_supported: ['anonymous', 'identity_assertion', 'service_auth'],
        identity_assertion: {
          assertion_types_supported: ['urn:ietf:params:oauth:token-type:id-jag'],
        },
        skill: absoluteUrl('/auth.md'),
      },
    },
    { headers: { 'Content-Type': 'application/json', 'Cache-Control': 'public, max-age=300' } },
  )
}
