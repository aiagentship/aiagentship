import { absoluteUrl } from '@/lib/site-discovery'
export function GET() {
  return Response.json(
    {
      resource: absoluteUrl('/api'),
      authorization_servers: [absoluteUrl('/')],
      scopes_supported: ['agent-front:write', 'agent-front:serve'],
      bearer_methods_supported: ['header'],
      resource_documentation: absoluteUrl('/auth.md'),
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
