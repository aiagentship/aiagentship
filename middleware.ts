import { NextResponse } from 'next/server'
import type { NextRequest } from 'next/server'

const markdown = `# AI Agentship\n\n## AI-Native Organization Design\n\nAI Agentship designs organizations where humans and AI agents work as one operating system. We redesign roles, workflows, decision rights, tools, knowledge, collaboration, and governance so organizations can operate natively with AI.\n\n## What we do\n\n- Design AI-native operating models and team topologies\n- Define work allocation, workflows, decision rights, and approval paths\n- Connect tools, organizational knowledge, and MCP capabilities\n- Build governed human-agent collaboration systems\n\n## Explore\n\n- About: /#about\n- How it works: /#how-it-works\n- Packages: /#pricing\n- Contact: /#contact\n- Agent authentication and discovery notes: /auth.md\n`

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
