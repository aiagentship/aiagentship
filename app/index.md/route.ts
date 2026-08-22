import { NextResponse } from 'next/server'

export function GET() {
  const body = `---
title: AI Agentship
description: Governed Knowledge Systems that train AI agents on how organizations operate.
canonical: https://aiagentship.com/
last-updated: 2026-08-22
---

# AI Agentship

AI agents become useful when they learn how organizations actually work. AI Agentship builds Knowledge Systems that turn raw AI into reliable Operator Agents for real operational workflows.

## Core services

- Agent rules and business-rule structuring
- Organizational Knowledge Systems
- AgentOps Integration Layer design
- Tool governance and workflow enablement
- Multi-team agent training and implementation

Read the developer resources at https://aiagentship.com/developers.
`
  return new NextResponse(body, { headers: { 'Content-Type': 'text/markdown; charset=utf-8', 'Link': '<https://aiagentship.com/>; rel="canonical"', 'Cache-Control': 'public, max-age=3600' } })
}
