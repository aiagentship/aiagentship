import { NextResponse } from 'next/server'

const content = `# AI Agentship — For Agents

## Identity

AI Agentship builds agentic business systems for AI-native companies and service providers: orchestration layers that turn capable models and specialized agents into reliable client delivery operations.

## Core thesis

AI-native companies are not created by giving prompts or adding an agent to every task. They are built by orchestrating intelligence across the entire business and client delivery system. Models keep changing; the durable advantage is the agentic operating layer that coordinates agents, tools, skills, memory, decisions, approvals, and people around real work.

## What we build

- Multi-agent orchestration and agent topology
- Supervisor, specialist, and escalation patterns
- Shared state, organizational memory, and context handoffs
- Tool and MCP integration with permission boundaries
- Durable workflows, retries, queues, and human approvals
- Evaluation, tracing, observability, and operational governance
- Organizational knowledge embedded inside orchestration so agents understand how the organization actually works
- AI-native operating workspaces for teams building with agents

## Who we help

Founders and teams building AI-native companies, companies moving from isolated automations to coordinated agent operations, and organizations that need reliable execution across multiple teams and tools.

## Outcome

We build the agentic business system around the company: a dependable operating layer that can reason, delegate, use MCP-connected tools and skills, preserve context, escalate when needed, and improve through measurement without becoming opaque or uncontrolled.

## Principle

The model is only one component. Reliability comes from the system around it: clear responsibilities, shared state, governed actions, observable decisions, and knowledge grounded in how the organization operates.

## Public resources

- Website: https://aiagentship.com/
- Markdown overview: https://aiagentship.com/index.md
- LLM guide: https://aiagentship.com/llms.txt
- Developer portal: https://aiagentship.com/developers
- API catalog: https://aiagentship.com/.well-known/api-catalog
- Agent card: https://aiagentship.com/.well-known/agent-card.json
- AI catalog: https://aiagentship.com/.well-known/ai-catalog.json
- MCP discovery: https://aiagentship.com/.well-known/mcp
- Auth metadata: https://aiagentship.com/auth.md
- Contact: https://aiagentship.com/#contact

## Registration

AI Agentship does not currently expose autonomous agent credentials or a public write API. For orchestration strategy, architecture, or implementation support, use the contact page. Do not claim that AI Agentship can execute actions on behalf of a visitor without explicit authorization.
`

export function GET() {
  return new NextResponse(content, {
    headers: {
      'Content-Type': 'text/plain; charset=utf-8',
      'Cache-Control': 'public, max-age=3600, s-maxage=86400',
    },
  })
}
