import { SITE_CTA_URL, SITE_PRO_URL, SITE_MAX_URL, SITE_CONSULTATION_URL, SITE_PACKAGES, SITE_MAX_SUPPORT } from './lib/site-content'
import { NextResponse } from 'next/server'
import type { NextRequest } from 'next/server'

const markdown = `# AI Agentship\n\n## Intelligent systems for firms that sell expertise\n\nWe build data analyst agents that run tasks and build research, reports, and dashboards around your company knowledge, data, and tools. Human review and evaluation guide agent improvement. Delivered as a Notion OS for AI agents and humans, plus custom builds.\n\n## What we build\n\n- Internal Intelligent Systems for your team\n- External Intelligent Systems for your clients\n- Embedded Intelligent Systems for your product\n- Company knowledge systems and connected research workflows\n- Supporting MCP integrations, AI harness engineering, permissions, and human review\n\n## Explore\n\n- About: /#about\n- Systems: /#systems\n- Services: /#services\n- Packages: /#pricing\n- Contact: /#contact\n- Get your free Intelligent Systems OS: ${SITE_CTA_URL}\n${SITE_PACKAGES.map(tier => `- Intelligent Systems ${tier.name}: ${tier.price} ${tier.cadence}. ${tier.description} ${tier.features.join("; ")}`).join("\n")}\n- Max support: ${SITE_MAX_SUPPORT}\n- Free Consultation with Forward Deployed Engineer: ${SITE_CONSULTATION_URL}\n- Pro offer: ${SITE_PRO_URL}\n- Max offer: ${SITE_MAX_URL}\n- Agent authentication and discovery notes: /auth.md\n`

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
