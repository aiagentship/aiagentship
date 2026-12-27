import { getAllInsights } from '@/lib/insights'
import { discoveryText } from '@/lib/discovery-response'
import { absoluteUrl } from '@/lib/site-discovery'

export const dynamic = 'force-static'

export function GET() {
  const posts = getAllInsights()
  const body = `# AI Agentship Insights

> Field notes on the decision foundation, client input, scope control, agent-led delivery, Company Brain, and the Agent Factory. Every post is written for people and published as Markdown for agents.

${posts.map((post) => `## ${post.title}

- URL: ${absoluteUrl(`/workflows/insights/${post.slug}`)}
- Published: ${post.date}
- Updated: ${post.updated}
- Category: ${post.category}
- Tags: ${post.tags.join(', ') || 'none'}
- Reading time: ${post.readingTime} min

${post.description}

${post.body}`).join('\n\n---\n\n')}

Source: ${absoluteUrl('/workflows/insights')}
Updated: ${new Date().toISOString().slice(0, 10)}
`
  return discoveryText(body, 'text/markdown')
}
