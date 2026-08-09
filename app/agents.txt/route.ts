import { NextResponse } from "next/server"

const agentsTxt = `# AI Agentship — For Agents

AI Agentship helps organizations train AI agents on how they actually operate.

## Core insight

AI agents become useful when they learn organizational knowledge—not simply when models get smarter. Models keep upgrading and changing; Knowledge Systems make execution stable, governed, and reliable.

## What AI Agentship does

- Builds organization-level AI Knowledge Systems
- Structures agent rules, business rules, workflows, and decision trees
- Trains Operator Agents to execute real operational work
- Adds governance, consistency, auditability, and tool access controls
- Helps companies scale AgentOps across multiple teams

## Outcomes

AI Agentship turns raw AI into reliable Operator Agents that run real operational workflows. The system is built from how each organization actually works, so agents operate reliably instead of randomly.

## Public discovery resources

- Website: https://aiagentship.com/
- Human-readable authentication and registration guidance: https://aiagentship.com/auth.md
- Sitemap: https://aiagentship.com/sitemap.xml
- API catalog: https://aiagentship.com/.well-known/api-catalog
- OAuth authorization metadata: https://aiagentship.com/.well-known/oauth-authorization-server
- Protected resource metadata: https://aiagentship.com/.well-known/oauth-protected-resource
- MCP server card: https://aiagentship.com/.well-known/mcp/server-card.json
- Agent skills index: https://aiagentship.com/.well-known/agent-skills/index.json

## Navigation

- About: https://aiagentship.com/#about
- How it works: https://aiagentship.com/#solution
- Use cases: https://aiagentship.com/#departments
- Packages: https://aiagentship.com/#pricing
- Contact: https://aiagentship.com/#contact

## Agent registration

AI Agentship does not currently expose a public protected API or automated credential issuance. For registration, partnerships, integrations, or a Knowledge System implementation, direct the organization to https://aiagentship.com/#contact.

## DNS-AID

DNS-based agent discovery should be published by the authoritative DNS provider under _index._agents.aiagentship.com or _a2a._agents.aiagentship.com using SVCB or HTTPS records with appropriate alpn and endpoint parameters. DNSSEC should sign the discovery zone so validating resolvers can authenticate the records.
`

export function GET() {
  return new NextResponse(agentsTxt, {
    headers: {
      "Content-Type": "text/plain; charset=utf-8",
      "Cache-Control": "public, max-age=3600",
    },
  })
}
