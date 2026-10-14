import { NextResponse } from 'next/server'
import type { NextRequest } from 'next/server'
import { markdownForPath, absoluteUrl } from './lib/site-discovery'

export function prefersMarkdown(accept: string) {
  const entries = accept.split(',').map(item => { const [type, ...params] = item.trim().split(';'); const q = params.find(value => value.trim().startsWith('q=')); return { type, q: q ? Number(q.trim().slice(2)) : 1 } })
  const quality = (type: string) => Math.max(0, ...entries.filter(entry => entry.type === type && Number.isFinite(entry.q)).map(entry => entry.q))
  return quality('text/markdown') > quality('text/html')
}
export function middleware(request: NextRequest) {
  const path = request.nextUrl.pathname.replace(/\/$/, '') || '/'
  if (path === '/Agents.txt') return NextResponse.redirect(new URL('/agents.txt', request.url), 308)
  const body = markdownForPath(path)
  const isExplicitMarkdown = path === '/index.md' || path.endsWith('.md')
  const markdown = body && (isExplicitMarkdown || prefersMarkdown(request.headers.get('accept') || ''))
  const response = markdown
    ? new NextResponse(body, { headers: { 'Content-Type': 'text/markdown; charset=utf-8', 'Cache-Control': 'private, no-store', 'X-Markdown-Tokens': String(Math.ceil(body.length / 4)), Link: `<${absoluteUrl(path === '/index.md' ? '/' : path.replace(/\.md$/, ''))}>; rel="canonical"` } })
    : NextResponse.next()
  response.headers.append('Vary', 'Accept')
  for (const [path, rel, type] of [['/agents.txt', 'service-doc', 'text/plain'], ['/llms.txt', 'alternate', 'text/plain'], ['/ai-index.json', 'alternate', 'application/json'], ['/.well-known/mcp.json', 'service-desc', 'application/json'], ['/.well-known/api-catalog', 'api-catalog', 'application/linkset+json'], ['/sitemap.xml', 'sitemap', 'application/xml']]) response.headers.append('Link', `<${path}>; rel="${rel}"; type="${type}"`)
  return response
}
export const config = { matcher: ['/((?!_next/static|_next/image|favicon.ico|opengraph-image).*)'] }
