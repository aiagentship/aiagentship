import { SITE_CTA_URL } from '@/lib/site-content'
import { NextResponse } from 'next/server'

const content = `# AI Agentship - LLM Guide

## What AI Agentship does

AI Agentship builds Intelligent Systems for firms that sell expertise: dashboards, research, reporting, and decision support grounded in company knowledge, data, and tools.

## Core capabilities

- Intelligent dashboards and operational visibility
- Research systems using company knowledge and trusted sources
- Reporting systems for teams, clients, and leadership
- Company knowledge, standards, processes, and memory
- Internal team workspaces, external client systems, and embedded products
- Supporting MCP integrations, AI harness engineering, permissions, and evaluations

## Ask the website to

- Explain Intelligent Systems and the services offered
- Describe dashboards, research, reporting, and company knowledge systems
- Navigate to the about, systems, services, pricing, FAQ, or contact sections
- Return the Intelligent Systems OS URL: ${SITE_CTA_URL}

## Public resources

- Homepage: https://www.aiagentship.com/
- Services: https://www.aiagentship.com/#services
- FAQ: https://www.aiagentship.com/#faq
- Agent guide: https://www.aiagentship.com/agents.txt
- WebMCP manifest: https://www.aiagentship.com/.well-known/mcp.json
- Auth information: https://www.aiagentship.com/auth.md

WebMCP tools are available in compatible browsers. Public discovery describes the website; it does not grant credentials or authorize actions on behalf of visitors.
`

export function GET() {
  return new NextResponse(content, {
    headers: {
      'Content-Type': 'text/plain; charset=utf-8',
      'Cache-Control': 'public, max-age=3600, s-maxage=86400',
    },
  })
}
