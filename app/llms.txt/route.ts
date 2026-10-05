import { NextResponse } from 'next/server'

const content = `# AI Agentship  -  LLM Guide

## What AI Agentship does

AI Agentship designs and builds the harness around frontier models: context, tools, instructions, skills, orchestration, and feedback loops that let models perform at their actual ceiling inside a business.

## Core capabilities

- Harness architecture and model-agnostic operating layers
- Context, memory, and knowledge architecture
- Custom MCP tools, APIs, and skills
- Instructions, routing, orchestration, and action boundaries
- Feedback loops, evaluations, observability, and governance
- Harness audits and implementation roadmaps
- Upgrade-ready infrastructure for new frontier models

## Ask the website to

- Explain AI-Native Organization Design
- Describe how human-agent collaboration works
- Navigate to the operating model, systems, services, pricing, FAQ, or booking sections
- Open the embedded Calendly booking experience
- Return the booking URL: https://agent.jotform.com/019e120506a47a1491cf35b365634d500074/voice?embedMode=popup

## WebMCP discovery

- Manifest: https://www.aiagentship.com/.well-known/mcp.json
- Agent-readable guide: https://www.aiagentship.com/agents.txt
- WebMCP registration is available on the homepage for compatible browsers.

## Public website

- Homepage: https://www.aiagentship.com/
- Booking: https://agent.jotform.com/019e120506a47a1491cf35b365634d500074/voice?embedMode=popup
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
