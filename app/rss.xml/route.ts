import { ARTICLES } from '@/lib/articles/registry'
import { getAllInsights } from '@/lib/insights'
import { BRAND, absoluteUrl } from '@/lib/offer'

export const runtime = 'nodejs'

const escapeXml = (value: string) =>
  value.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;').replace(/'/g, '&apos;')

const stripInline = (text: string) => text.replace(/\*\*([^*]+)\*\*/g, '$1').replace(/`([^`]+)`/g, '$1')

export async function GET() {
  const items = ARTICLES.map((article) => {
    const url = absoluteUrl(`/guides/${article.slug}`)
    return `    <item>
      <title>${escapeXml(article.title)}</title>
      <link>${url}</link>
      <guid isPermaLink="true">${url}</guid>
      <pubDate>${new Date(`${article.published}T09:00:00Z`).toUTCString()}</pubDate>
      <category>${escapeXml(article.category)}</category>
      <description>${escapeXml(stripInline(article.answer))}</description>
    </item>`
  }).join('\n')

  const insightItems = getAllInsights().map((post) => {
    const url = absoluteUrl(`/workflows/insights/${post.slug}`)
    return `    <item>
      <title>${escapeXml(post.title)}</title>
      <link>${url}</link>
      <guid isPermaLink="true">${url}</guid>
      <pubDate>${new Date(`${post.date}T09:00:00Z`).toUTCString()}</pubDate>
      <category>${escapeXml(post.category)}</category>
      <description>${escapeXml(post.description)}</description>
    </item>`
  }).join('\n')

  const allItems = `${items}\n${insightItems}`

  const xml = `<?xml version="1.0" encoding="UTF-8"?>
<rss version="2.0" xmlns:atom="http://www.w3.org/2005/Atom">
  <channel>
    <title>${escapeXml(`${BRAND.name} Guides & Insights`)}</title>
    <link>${absoluteUrl('/workflows')}</link>
    <atom:link href="${absoluteUrl('/rss.xml')}" rel="self" type="application/rss+xml"/>
    <description>Answer-first guides and daily field notes on AI-native service operations, Company Brain, Company Harness, Agent Factory, Agentic Document Processing, billable hour recovery, llms.txt, schema, MCP, and agent-ready websites.</description>
    <language>en-us</language>
    <lastBuildDate>${new Date().toUTCString()}</lastBuildDate>
${allItems}
  </channel>
</rss>
`
  return new Response(xml, {
    headers: {
      'Content-Type': 'application/rss+xml; charset=utf-8',
      'Cache-Control': 'public, max-age=3600',
    },
  })
}
