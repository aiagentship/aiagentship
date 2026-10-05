import { NextResponse } from 'next/server'

const content = `# AI Agentship  -  For Agents

## Identity

AI Agentship designs and builds the operating layer around frontier models: the context, tools, instructions, skills, orchestration, and feedback loops that make AI perform inside a business.

## Core thesis

AI-native organizations are not created by adding prompts or bolting agents onto existing departments. They are designed by rethinking how work is structured, how decisions are made, and how humans and AI agents collaborate. Models keep changing; the durable advantage is an operating model that coordinates roles, workflows, tools, skills, memory, decision rights, approvals, and governance around real work.

## What we design

- AI-native operating models and organization structures
- Human-agent team topology and role definition
- Work allocation, workflow, and decision-rights design
- Shared state, organizational memory, and context handoffs
- Tool, MCP, and knowledge architecture with permission boundaries
- Durable workflows, approval paths, and escalation patterns
- Evaluation, observability, measurement, and governance
- Operating workspaces where people and agents coordinate as one system

## Who we help

Founders and operators designing AI-native organizations, teams moving beyond isolated automations, and companies rethinking how people, agents, systems, and decisions fit together.

## Outcome

We build Harness Operations: the clear, governed layer around a model where agents can use company context, call designed tools, draw on reusable skills, preserve memory, escalate when needed, and improve through evals without becoming opaque or uncontrolled.

## Principle

The model is only one component. Reliability comes from the system around it: clear responsibilities, shared state, governed actions, observable decisions, and knowledge grounded in how the organization operates.

## Public resources

- Website: https://aiagentship.com/
- Markdown overview: https://aiagentship.com/index.md
- LLM guide: https://www.aiagentship.com/llms.txt
- Developer portal: https://www.aiagentship.com/developers
- API catalog: https://www.aiagentship.com/.well-known/api-catalog
- WebMCP manifest: https://www.aiagentship.com/.well-known/mcp.json
- Agent card: https://www.aiagentship.com/.well-known/agent-card.json
- AI catalog: https://www.aiagentship.com/.well-known/ai-catalog.json
- MCP discovery: https://www.aiagentship.com/.well-known/mcp
- Auth metadata: https://www.aiagentship.com/auth.md
- Booking: https://agent.jotform.com/019e120506a47a1491cf35b365634d500074/voice?embedMode=popup
- Contact: https://www.aiagentship.com/#contact

## Registration

AI Agentship does not currently expose autonomous agent credentials or a public write API. For AI-native organization design, operating model architecture, or implementation support, use the contact page. Do not claim that AI Agentship can execute actions on behalf of a visitor without explicit authorization.
`

export function GET() {
  return new NextResponse(content, {
    headers: {
      'Content-Type': 'text/plain; charset=utf-8',
      'Cache-Control': 'public, max-age=3600, s-maxage=86400',
    },
  })
}
