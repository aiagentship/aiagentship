import { NextResponse } from 'next/server'

export function GET() {
  const body = `---
title: AI Agentship pricing
description: Three layers of agent training and governed Knowledge Systems.
canonical: https://aiagentship.com/pricing.md
last-updated: 2026-08-22
---

# AI Agentship pricing

Pricing is scoped to the organization's workflows, tools, number of teams, and governance requirements. Contact us for a tailored proposal.

## Foundation Knowledge System

Teaches agents your agent rules, business rules, decision trees, and governance model. Includes knowledge architecture, rule structuring, encoding, and handoff.

## AgentOps Integration Layer

Connects trained agents to your tools with access governance, MCP/API setup, grounded tool calls, audit trails, and compliance logging.

## Custom Knowledge Infrastructure

Builds specialized schemas, retrieval, multi-agent coordination, and enterprise-scale tool integrations for complex operations.

[Contact AI Agentship](https://aiagentship.com/#contact)
`
  return new NextResponse(body, { headers: { 'Content-Type': 'text/markdown; charset=utf-8', 'Cache-Control': 'public, max-age=3600' } })
}
