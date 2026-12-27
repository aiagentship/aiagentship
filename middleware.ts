import { NextResponse, type NextRequest, type NextFetchEvent } from 'next/server'
import { handleAgentFront } from './agent-front'
import { markdownForPath, absoluteUrl } from './lib/site-discovery'

export function prefersMarkdown(accept: string) {
  const entries = accept.split(',').map(item => { const [type, ...params] = item.trim().split(';'); const q = params.find(value => value.trim().startsWith('q=')); return { type, q: q ? Number(q.trim().slice(2)) : 1 } })
  const quality = (type: string) => Math.max(0, ...entries.filter(entry => entry.type === type && Number.isFinite(entry.q)).map(entry => entry.q))
  return quality('text/markdown') > quality('text/html')
}

const BOT_UA = /(Claude-User|Perplexity-User|ChatGPT-User|ClaudeBot|anthropic-ai|PerplexityBot|GPTBot|OAI-SearchBot|CCBot|MistralAI-User|cohere-ai|YouBot|Meta-ExternalAgent|Amazonbot|DuckAssistBot|Applebot)/i

export function isBotUA(ua: string | null) {
  return Boolean(ua && BOT_UA.test(ua))
}

export async function middleware(request: NextRequest, event: NextFetchEvent) {
  const answer = await handleAgentFront(request, event)
  if (answer) return answer

  const path = request.nextUrl.pathname.replace(/\/$/, '') || '/'
  if (path === '/Agents.txt') return NextResponse.redirect(new URL('/agents.txt', request.url), 308)
  const body = markdownForPath(path)
  const accept = request.headers.get('accept') || ''
  const ua = request.headers.get('user-agent') || null
  const isExplicitMarkdown = path === '/index.md' || path.endsWith('.md')
  const wantsMarkdown = isExplicitMarkdown || prefersMarkdown(accept) || (isBotUA(ua) && (accept.includes('text/markdown') || accept === '*/*' || !accept))

  // Serve markdown for known paths when the agent wants it.
  if (body && wantsMarkdown) {
    return new NextResponse(body, { headers: { 'Content-Type': 'text/markdown; charset=utf-8', 'Cache-Control': 'private, no-store', 'X-Markdown-Tokens': String(Math.ceil(body.length / 4)), Link: `<${absoluteUrl(path === '/index.md' ? '/' : path.replace(/\.md$/, ''))}>; rel="canonical"` } })
  }

  // Let Next.js render the page, then intercept 404s for agent markdown.
  const response = NextResponse.next()
  if (response.status === 404 && wantsMarkdown) {
    const links = [
      { label: 'Homepage', href: absoluteUrl('/') },
      { label: 'llms.txt', href: absoluteUrl('/llms.txt') },
      { label: 'Sitemap', href: absoluteUrl('/sitemap.xml') },
      { label: 'Contact', href: absoluteUrl('/contact') },
      { label: 'Diagnostics', href: absoluteUrl('/diagnostics') },
    ]
    const md = `# Not Found

The requested page was not found on AI Agentship.

Visit ${absoluteUrl('/')} for the homepage, or ${absoluteUrl('/llms.txt')} for a machine-readable index of public pages. See ${absoluteUrl('/sitemap.xml')} for the full sitemap.

## Helpful links

${links.map((l) => `- [${l.label}](${l.href})`).join('\n')}

---
AI Agentship — AI-Native Operations for document-heavy firms.
`
    return new NextResponse(md, { status: 404, headers: { 'Content-Type': 'text/markdown; charset=utf-8', 'Cache-Control': 'public, max-age=300', 'Vary': 'Accept' } })
  }
  response.headers.append('Vary', 'Accept')
  for (const [p, rel, type] of [['/agents.txt', 'service-doc', 'text/plain'], ['/llms.txt', 'alternate', 'text/plain'], ['/ai-index.json', 'alternate', 'application/json'], ['/.well-known/mcp.json', 'service-desc', 'application/json'], ['/.well-known/api-catalog', 'api-catalog', 'application/linkset+json'], ['/sitemap.xml', 'sitemap', 'application/xml']]) response.headers.append('Link', `<${p}>; rel="${rel}"; type="${type}"`)
  return response
}

export const config = {
  matcher: [
    '/((?!_next/static|_next/image|favicon.ico|opengraph-image).*)',
    '/robots.txt',
    '/llms.txt',
    '/agents.md',
    '/openapi.json',
    '/ask',
    '/ask/',
    '/mcp',
    '/mcp/',
    '/.well-known/:path*',
  ],
}
