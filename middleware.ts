import { NextResponse } from 'next/server'
import type { NextRequest } from 'next/server'

const markdown = `# AI Agentship\n\n## Harness Setup for Frontier Models\n\nAI Agentship designs and builds the operating layer around frontier models: context, tools, instructions, skills, orchestration, and feedback loops.\n\n## What we do\n\n- Audit existing model integrations and identify harness gaps\n- Design context, memory, instruction, and retrieval architecture\n- Connect custom MCP tools, APIs, and skills with clear action boundaries\n- Build orchestration, approvals, observability, and feedback loops\n- Prepare the business to upgrade models without rebuilding operations\n\n## Explore\n\n- About: /#about\n- How it works: /#how-it-works\n- Packages: /#pricing\n- Contact: /#contact\n- Agent authentication and discovery notes: /auth.md\n`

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
