import { discoveryText } from '@/lib/discovery-response'
import { absoluteUrl } from '@/lib/site-discovery'
export function GET() {
  return discoveryText(`# AI Agentship Agent Auth (WorkOS auth.md)

This document tells an AI agent how to authenticate and authorize against AI Agentship's protected resources. Follow the sections in order: Discover, Pick a method, Register, Claim, Exchange, Use the access_token, Errors, Revocation.

## Discover

Protected Resource Metadata: ${absoluteUrl('/.well-known/oauth-protected-resource')}
Authorization Server Metadata: ${absoluteUrl('/.well-known/oauth-authorization-server')}
Resource: ${absoluteUrl('/')}
Authorization Servers: ${absoluteUrl('/')}

The protected-resource metadata names \`agent_auth\` with \`identity_endpoint\`, \`claim_endpoint\`, and \`events_endpoint\`. Use those to complete the agent auth flow.

## Pick a method

Supported identity types: \`anonymous\`, \`identity_assertion\`, \`service_auth\`.

- \`anonymous\`: no credentials required for read-only public pages and tools.
- \`identity_assertion\`: present a Web Bot Auth signature (Ed25519) from ${absoluteUrl('/.well-known/http-message-signatures-directory')}.
- \`service_auth\`: client credentials grant against the authorization server token endpoint.

## Register

Client registration endpoint: ${absoluteUrl('/auth/register')}
Scope: \`agent-front:write\`, \`agent-front:serve\`

## Claim

Identity endpoint: ${absoluteUrl('/auth/identity')}
Claim endpoint: ${absoluteUrl('/auth/claim')}
Events endpoint: ${absoluteUrl('/auth/events')}

For \`identity_assertion\`, the assertion type is \`urn:ietf:params:oauth:token-type:id-jag\`, carried inside \`identity_assertion.assertion_types_supported\`.

## Exchange

Token endpoint: ${absoluteUrl('/auth/token')}
Grant types: \`authorization_code\`, \`client_credentials\`, \`urn:ietf:params:oauth:grant-type:device_code\`

## Use the access_token

Send the access token in the Authorization header as a Bearer token to protected resource endpoints. If the request lacks valid credentials, the server returns HTTP 401 with:

WWW-Authenticate: Bearer resource_metadata="${absoluteUrl('/.well-known/oauth-protected-resource')}"

## Errors

- 401: missing or invalid credentials. WWW-Authenticate header carries resource_metadata.
- 403: valid token but insufficient scope for the requested action.
- 429: rate limited.

## Revocation

Call the token endpoint's revocation path (same origin as /auth/token) with the access token to revoke it.

## Public surfaces (no auth required)

- Read-only MCP tools over streamable HTTP at /api/mcp
- Machine-readable content: /llms.txt, /llms-full.txt, /company.md, /services.md, /pricing.md, /faq.md, /security.md, /contact.md
- Structured data: /schema.json. Content index: /ai-index.json. Agent guide: /agents.txt.

This site does not issue OAuth credentials to end users for browser login. Agent auth is for programmatic agent access only.
`, 'text/markdown')
}
