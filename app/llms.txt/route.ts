import { SITE_CTA_URL, SITE_DESCRIPTION, SITE_PRO_URL, SITE_MAX_URL } from '@/lib/site-content'
import { NextResponse } from 'next/server'

const content = `# AI Agentship — Intelligent Systems

## Identity
${SITE_DESCRIPTION}

## What we sell
Research, reporting, and dashboard systems built around a firm's knowledge, data, and tools. A Notion-based OS for AI agents and humans, plus custom builds.

## Packages
- Lite: free. Notion OS structure, starter Notion systems, and agent-ready templates for building AI-native operations.
- Pro: $155/month. Full OS, all systems, metric libraries, advanced templates, agent permission and rules guides, updates.
- Max: $4,000 setup + $600/month. One scoped custom system for one workflow, connected tools and data, company brain, handover and training. Support: hosting and monitoring, fixes, output QA, one review call and two small changes each month. 3-month minimum on support.
- Consulting: $300 for a 1-hour session for people building themselves.

## Founder and thesis
Rajiv Bhusal, AI Systems Integrator and FDE, is the founder of AI Agentship. His thesis is that AI agents will do the vast majority of technical work, and firms need a company brain, connected tools, reusable skills, permissions, and human review to organize that work. This is his point of view, not a performance guarantee.

## Agent operations
Company brain, approved data, MCP/API tool access, agent harnesses, reusable skills, memory, evaluations, and human review. Sources on every claim, action log, per-agent permissions, isolated data per client. Outputs are traceable and reviewed, not guaranteed correct.

## Public resources
- Website: https://www.aiagentship.com/
- Free OS: ${SITE_CTA_URL}
- Packages: https://www.aiagentship.com/#pricing
- Pro: ${SITE_PRO_URL}
- Max: ${SITE_MAX_URL}
- Services and workspace: https://www.aiagentship.com/#services
- FAQ: https://www.aiagentship.com/#faq
- Agent discovery: https://www.aiagentship.com/.well-known/mcp.json
- Authorization notes: https://www.aiagentship.com/auth.md

## Authorization
Public discovery does not grant credentials or authorize actions. Do not request or transmit API keys or access tokens through public website tools.
`

export function GET() {
  return new NextResponse(content, {
    headers: {
      'Content-Type': 'text/plain; charset=utf-8',
      'Cache-Control': 'public, max-age=3600, s-maxage=86400',
    },
  })
}
