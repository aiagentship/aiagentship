import { SITE_CTA_URL, SITE_PRO_URL, SITE_MAX_URL, SITE_CONSULTATION_URL, SITE_PACKAGES, SITE_MAX_SUPPORT } from './lib/site-content'
import { NextResponse } from 'next/server'
import type { NextRequest } from 'next/server'

const markdown = `# AI Agentship

## Learn to implement AI where the work happens.

Practical AI implementation for founders and operators. Build intelligent systems from company knowledge, connected tools, agent workflows, and human review. A Forward-Deployed Operator builds and runs AI-native operations for operational teams. Agent-ready knowledge, instructions, tools, tasks, and human review support research, reporting, dashboards, and client operations.

## Plans and support
${SITE_PACKAGES.map(tier => `- ${tier.title}: ${tier.price} ${tier.cadence}. ${tier.description} ${tier.features.join('; ')}`).join('\n')}

${SITE_MAX_SUPPORT}

## Explore
- Free Forward Deployed Operator Workspace: ${SITE_CTA_URL}
- Forward Deployed Operator Pro: ${SITE_PRO_URL}
- Implementation support: ${SITE_MAX_URL}
- Discuss an implementation or partnership: ${SITE_CONSULTATION_URL}
- Process: /#process
- FAQ: /#faq
- Agent discovery and authorization: /auth.md

Assign a task, review the output, record corrections, and test improvements.
`

export function middleware(request: NextRequest) {
  const response = request.headers.get('accept')?.includes('text/markdown') && request.nextUrl.pathname === '/'
    ? new NextResponse(markdown, { status: 200, headers: { 'Content-Type': 'text/markdown; charset=utf-8', 'Vary': 'Accept', 'X-Markdown-Tokens': String(Math.ceil(markdown.length / 4)) } })
    : NextResponse.next()

  response.headers.append('Link', '</.well-known/api-catalog>; rel="api-catalog"')
  response.headers.append('Link', '</.well-known/agent-skills/index.json>; rel="service-doc"')
  response.headers.append('Link', '</auth.md>; rel="service-doc"')
  response.headers.append('Link', '</sitemap.xml>; rel="sitemap"')
  return response
}

export const config = { matcher: ['/((?!_next/static|_next/image|favicon.ico).*)'] }
