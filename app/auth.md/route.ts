import { discoveryText } from '@/lib/discovery-response'
export function GET() {
  return discoveryText(`# AI Agentship public agent access

Public pages, content resources, and tools require no account or credentials.

## Available surfaces

- Read-only MCP tools over streamable HTTP at /api/mcp (also declared in /.well-known/mcp.json).
- Experimental WebMCP browser tools registered on document.modelContext where supported.
- Machine-readable content: /llms.txt, /llms-full.txt, /company.md, /services.md, /pricing.md, /faq.md, /security.md, /contact.md.
- Structured data: /schema.json. Content index: /ai-index.json. Agent guide: /agents.txt.

## Boundaries

Tools inspect public data or update page navigation only. They do not complete purchases, send messages, submit forms, or book appointments. Sensitive or transactional actions require explicit human approval, authentication, and scoped permissions — payment, email, and record modification are never completed without authenticated human approval.

This site does not issue OAuth credentials. No public website tool requires an API key, access token, password, email address, or other personal data. Do not submit credentials through tool inputs.

AI Agentship does not guarantee AI citations, rankings, traffic, leads, revenue, or purchases. WebMCP is experimental and is not a universal agent channel.

For current tools and content links, see /agents and /agents.txt.
`, 'text/markdown')
}
