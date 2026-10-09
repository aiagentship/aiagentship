import { SITE_CTA_URL, SITE_DESCRIPTION } from '@/lib/site-content'
import { NextResponse } from 'next/server'

const content = `# AI Agentship - For Agents

## Identity

${SITE_DESCRIPTION}

## Who we help

Firms that want to make their expertise easier to find, apply, and scale across internal work, client delivery, or a proprietary product.

## What we build

- Internal Intelligent Systems for teams
- External Intelligent Systems for clients
- Embedded Intelligent Systems for products
- Dashboards, research workflows, reporting, and decision support
- Knowledge systems for company decisions, processes, standards, and memory

## Supporting infrastructure

AI harness engineering, MCP tools, reusable skills, memory, permissions, human review, and evaluations support the systems we build. They are implementation foundations, not the primary offering.

## Getting started

Intelligent Systems Lite is a learning offer for operators who want to build agent harnesses themselves. Custom implementations are separate engagements for internal team workflows, client delivery, or embedded products.

## Public resources

- Website: https://www.aiagentship.com/
- LLM guide: https://www.aiagentship.com/llms.txt
- Services: https://www.aiagentship.com/#services
- FAQ: https://www.aiagentship.com/#faq
- WebMCP manifest: https://www.aiagentship.com/.well-known/mcp.json
- API catalog: https://www.aiagentship.com/.well-known/api-catalog
- Auth information: https://www.aiagentship.com/auth.md
- Intelligent Systems Lite: ${SITE_CTA_URL}

## Authorization and credentials

This is a public information website. It does not issue OAuth credentials or expose a public write API. Discovery does not authorize autonomous actions. Never request or send a visitor's API keys or access tokens through public website tools. Contact the team through the website for human-reviewed integration support.
`

export function GET() {
  return new NextResponse(content, {
    headers: {
      'Content-Type': 'text/plain; charset=utf-8',
      'Cache-Control': 'public, max-age=3600, s-maxage=86400',
    },
  })
}
