import { SITE_CTA_URL } from './lib/site-content'
import { NextResponse } from 'next/server'
import type { NextRequest } from 'next/server'

const markdown = `# AI Agentship\n\n## Your Expertise. Built to Scale.\n\nAI Agentship builds Intelligent Systems for expertise-led firms, connecting company knowledge to repeatable research, reporting, and decision workflows.\n\n## What we build\n\n- Internal Intelligent Systems for your team\n- External Intelligent Systems for your clients\n- Embedded Intelligent Systems for your product\n- Company knowledge systems and connected research workflows\n- Supporting MCP integrations, AI harness engineering, permissions, and human review\n\n## Explore\n\n- About: /#about\n- Systems: /#systems\n- Services: /#services\n- Packages: /#pricing\n- Contact: /#contact\n- Intelligent Systems Lite (learning offer; custom implementations are separate): ${SITE_CTA_URL}\n- Agent authentication and discovery notes: /auth.md\n`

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
