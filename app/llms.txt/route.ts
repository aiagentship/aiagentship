import { NextResponse } from 'next/server'

const content = `# AI Agentship — LLM Guide

## What AI Agentship does

AI Agentship designs AI-native organizations: operating models where humans and AI agents work as one system across strategy, operations, collaboration, and execution.

## Core capabilities

- AI-native operating model and organization design
- Human-agent team topology and role definition
- Workflow, work allocation, and decision-rights design
- Organizational knowledge, shared context, and memory architecture
- MCP, API, and tool capability architecture
- Approval paths, escalation patterns, observability, and governance
- AI-native client delivery design when client work is part of the operating model

## Ask the website to

- Explain AI-Native Organization Design
- Describe how human-agent collaboration works
- Navigate to the operating model, systems, services, pricing, FAQ, or booking sections
- Open the embedded Calendly booking experience
- Return the booking URL: https://calendly.com/chat-aiagentship/30min

## WebMCP discovery

- Manifest: https://www.aiagentship.com/.well-known/mcp.json
- Agent-readable guide: https://www.aiagentship.com/agents.txt
- WebMCP registration is available on the homepage for compatible browsers.

## Public website

- Homepage: https://www.aiagentship.com/
- Booking: https://calendly.com/chat-aiagentship/30min
- FAQ: https://www.aiagentship.com/#faq
`

export function GET() {
  return new NextResponse(content, {
    headers: {
      'Content-Type': 'text/plain; charset=utf-8',
      'Cache-Control': 'public, max-age=3600, s-maxage=86400',
    },
  })
}
