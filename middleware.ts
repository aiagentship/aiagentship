import { NextResponse } from 'next/server'
import type { NextRequest } from 'next/server'

const markdown = `# AI Agentship\n\n## Knowledge Systems for reliable AI agents\n\nAI agents become useful when they learn how organizations actually work. AI Agentship structures agent rules, business rules, workflows, and decision trees into Knowledge Systems that help agents execute real operational work reliably.\n\n## What we do\n\n- Train AI agents on organizational rules and workflows\n- Build governed Knowledge Systems between agents and tools\n- Scale AgentOps across teams with consistency and auditability\n- Turn raw AI into reliable Operator Agents\n\n## Explore\n\n- About: /#about\n- How it works: /#how-it-works\n- Packages: /#pricing\n- Contact: /#contact\n- Agent authentication and discovery notes: /auth.md\n`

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
