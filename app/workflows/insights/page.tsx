import type { Metadata } from 'next'
import Link from 'next/link'
import { ContentShell } from '@/components/content-shell'
import { getAllInsights, insightCategories } from '@/lib/insights'
import { BRAND, absoluteUrl } from '@/lib/offer'
import { serializeJsonLd } from '@/lib/site-discovery'
import { metadataForPage } from '@/lib/seo'

export const metadata: Metadata = metadataForPage(
  `Insights | ${BRAND.name}`,
  'Field notes on the decision foundation, client input, scope control, agent-led delivery, Company Brain, and the Agent Factory. New posts regularly, written for people and readable by agents.',
  '/workflows/insights',
)

export default function InsightsIndexPage() {
  const insights = getAllInsights()
  const categories = insightCategories()
  const jsonLd = {
    '@context': 'https://schema.org',
    '@type': 'Blog',
    name: 'AI Agentship Insights',
    url: absoluteUrl('/workflows/insights'),
    description: 'Field notes on the decision foundation, client input, scope control, and agent-led delivery.',
    publisher: { '@id': absoluteUrl('/#organization') },
    blogPost: insights.map((insight) => ({
      '@type': 'BlogPosting',
      headline: insight.title,
      description: insight.description,
      datePublished: insight.date,
      dateModified: insight.updated,
      url: absoluteUrl(`/workflows/insights/${insight.slug}`),
    })),
  }

  return (
    <ContentShell>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: serializeJsonLd(jsonLd) }} />
      <header className="page-hero page-hero--center !px-0 !pt-0" aria-labelledby="insights-h">
        <span className="section-eyebrow font-tech">INSIGHTS // FIELD NOTES</span>
        <h1 id="insights-h" className="mt-3">What we learn while building decision foundations.</h1>
        <p className="mt-5 max-w-3xl text-lg text-slate-600">Short, practical posts on client input, scope, delivery, billing, and the agent systems that connect them. Written for people. Published as Markdown so agents can read them too.</p>
        <div className="mt-5 flex flex-wrap justify-center gap-2">
          {categories.map((category) => <span key={category} className="glass-chip rounded-full px-3 py-1 text-[11px] font-semibold">{category}</span>)}
          <Link href="/workflows/insights.md" className="glass-chip rounded-full px-3 py-1 text-[11px] font-semibold hover:border-slate-900">Full text for agents</Link>
        </div>
      </header>

      <section className="py-12 px-6" aria-label="Insight posts">
        <div className="mx-auto grid max-w-7xl gap-4 md:grid-cols-2 lg:grid-cols-3">
          {insights.map((insight) => (
            <Link key={insight.slug} href={`/workflows/insights/${insight.slug}`} className="flex flex-col rounded-2xl border border-slate-200 bg-white p-6 shadow-sm transition-colors hover:border-slate-900">
              <p className="font-tech text-[10px] uppercase tracking-wide text-slate-500">{insight.category} · {insight.readingTime} min read</p>
              <h2 className="mt-2 text-lg font-semibold leading-snug">{insight.title}</h2>
              <p className="mt-2 flex-1 text-[14px] leading-relaxed text-muted-foreground">{insight.description}</p>
              <p className="mt-4 text-[11px] font-semibold text-slate-500">{insight.date}</p>
            </Link>
          ))}
        </div>
        {insights.length === 0 && <p className="mx-auto max-w-3xl text-center text-muted-foreground">The first posts are being written. Check back soon.</p>}
      </section>
    </ContentShell>
  )
}
