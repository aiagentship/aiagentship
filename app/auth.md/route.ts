import { discoveryText } from '@/lib/discovery-response'
export function GET() {
  return discoveryText(`# AI Agentship public agent access

Public pages, content resources, and WebMCP tools require no account or credentials. Browser tools expose public offer information, search, section navigation, and approved CTA destinations. They do not operate your business tools or provide access to client data.

This site does not issue OAuth credentials or operate a remote HTTP MCP endpoint. The /.well-known/mcp.json file describes in-page browser tools, not a network MCP transport.

Purchases and subscriptions are completed on Whop; consultations are arranged through Calendly. A returned URL does not authorize a payment, subscription, form submission, or appointment. Confirm consequential actions with the user on the destination service.

No public website tool requires an API key, access token, password, email address, or other personal data. Do not submit credentials through tool inputs.

For current tools and content links, see /agents and /agents.txt.
`, 'text/markdown')
}
