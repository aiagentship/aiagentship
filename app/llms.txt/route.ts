import { SITE_CTA_URL, SITE_DESCRIPTION, SITE_PRO_URL, SITE_MAX_URL, SITE_CONSULTATION_URL, SITE_PACKAGES, SITE_MAX_SUPPORT } from '@/lib/site-content'
import { NextResponse } from 'next/server'

const content = `# AI Agentship — Intelligent Systems

## Identity
${SITE_DESCRIPTION}

## What we sell
AI implementation for founders and operators: a free Forward Deployed Operator Workspace, an expanded Forward Deployed Operator Pro, $500/month implementation support, and separately scoped custom builds. Intelligent systems combine company knowledge, tools, agent tasks, and human review for research, reports, dashboards, and operations.

## Packages
${SITE_PACKAGES.map(tier => `### ${tier.title}: ${tier.price}${tier.cadence ? ` ${tier.cadence}` : ''}${tier.badge ? ` (${tier.badge})` : ''}\nOutcome: ${tier.description}\n${tier.includes ? `${tier.includes}\n` : ''}${tier.features.map(feature => `- ${feature}`).join('\n')}`).join('\n\n')}

Custom implementation: ${SITE_MAX_SUPPORT}
- Workflow consultation: discuss one business workflow and its sources, tools, and review needs. Contact: ${SITE_CONSULTATION_URL}

## Founder and thesis
Rajiv Bhusal, AI Systems Integrator and FDE, is the founder of AI Agentship. His thesis is that AI agents will do the vast majority of technical work, and firms need a company brain, connected tools, reusable skills, permissions, and human review to organize that work. This is his point of view, not a performance guarantee.

## Task execution and improvement
Assign a task, run the agent, review the output, and improve the system. Record failures, refine context and reusable skills, and test changes on representative tasks. Improvement is measured through evaluation; repeated use does not guarantee improvement.

## Agent operations
Company brain, approved data, MCP/API tool access, agent harnesses, reusable skills, memory, evaluations, and human review. Sources on every claim, action log, per-agent permissions, isolated data per client. Outputs are traceable and reviewed, not guaranteed correct.

## Public resources
- Website: https://www.aiagentship.com/
- Free Forward Deployed Operator Workspace: ${SITE_CTA_URL}
- Packages: https://www.aiagentship.com/#pricing
- Forward Deployed Operator Pro: ${SITE_PRO_URL}
- Implementation support: ${SITE_MAX_URL}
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
