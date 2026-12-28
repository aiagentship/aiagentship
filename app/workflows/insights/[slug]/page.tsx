import type { Metadata } from 'next'
import Link from 'next/link'
import { notFound } from 'next/navigation'
import { ContentShell } from '@/components/content-shell'
import { getAllInsights, getInsight } from '@/lib/insights'
import { renderMarkdown } from '@/lib/markdown'
import { BRAND, absoluteUrl } from '@/lib/offer'
import { serializeJsonLd } from '@/lib/site-discovery'
import { metadataForPage } from '@/lib/seo'

type Props = { params: Promise<{ slug: string }> }

export const dynamicParams = false
export const generateStaticParams = () => getAllInsights().map((insight) => ({ slug: insight.slug }))

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params
  const insight = getInsight(slug)
  if (!insight) return {}
  return metadataForPage(`${insight.title} | ${BRAND.name}`, insight.description, `/workflows/insights/${insight.slug}`)
}

export default async function InsightPage({ params }: Props) {
  const { slug } = await params
  const insight = getInsight(slug)
  if (!insight) notFound()
  const related = getAllInsights().filter((entry) => entry.slug !== insight.slug).slice(0, 3)
  const jsonLd = {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'BlogPosting',
        headline: insight.title,
        description: insight.description,
        datePublished: insight.date,
        dateModified: insight.updated,
        author: { '@type': 'Organization', name: insight.author, url: absoluteUrl() },
        publisher: { '@id': absoluteUrl('/#organization') },
        mainEntityOfPage: absoluteUrl(`/workflows/insights/${insight.slug}`),
        keywords: insight.tags.join(', '),
        articleSection: insight.category,
      },
      { '@type': 'BreadcrumbList', itemListElement: [{ '@type': 'ListItem', position: 1, name: 'Insights', item: absoluteUrl('/workflows/insights') }, { '@type': 'ListItem', position: 2, name: insight.title, item: absoluteUrl(`/workflows/insights/${insight.slug}`) }] },
    ],
  }

  return (
    <ContentShell>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: serializeJsonLd(jsonLd) }} />
      <nav aria-label="Breadcrumb" className="flex flex-wrap items-center gap-2 text-[13px] text-text-dim">
        <Link href="/workflows" className="hover:text-foreground">Workflows</Link>
        <span aria-hidden="true">/</span>
        <Link href="/workflows/insights" className="hover:text-foreground">Insights</Link>
        <span aria-hidden="true">/</span>
        <span>{insight.category}</span>
      </nav>

      <header className="page-hero !px-0 !pt-6" aria-labelledby="insight-h">
        <p className="font-tech text-[11px] uppercase tracking-wide text-slate-500">{insight.category} · {insight.readingTime} min read · {insight.date}</p>
        <h1 id="insight-h" className="mt-3 max-w-4xl">{insight.title}</h1>
        <p className="mt-4 max-w-3xl text-lg text-slate-600">{insight.description}</p>
        <p className="mt-3 text-[12px] text-slate-500">By {insight.author} · Updated {insight.updated}</p>
      </header>

      <div className="grid gap-8 pb-12 lg:grid-cols-[1fr_280px]">
        <article className="min-w-0 rounded-2xl border border-slate-200 bg-white p-6 shadow-sm md:p-10">
          <div className="prose-premium" dangerouslySetInnerHTML={{ __html: renderMarkdown(insight.body) }} />
          <div className="mt-10 flex flex-wrap gap-2 border-t border-slate-200 pt-6">
            {insight.tags.map((tag) => <span key={tag} className="rounded-full border border-slate-200 bg-slate-50 px-3 py-1 text-[11px] font-semibold text-slate-600">{tag}</span>)}
          </div>
        </article>

        <aside className="space-y-4">
          <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
            <p className="font-tech text-[10px] uppercase tracking-wide text-slate-500">Keep reading</p>
            <div className="mt-2 space-y-2">
              {related.map((entry) => <Link key={entry.slug} href={`/workflows/insights/${entry.slug}`} className="block text-[13px] font-semibold leading-snug hover:underline">{entry.title}</Link>)}
            </div>
          </div>
          <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
            <p className="text-[13px] font-semibold">Start with a free diagnostic</p>
            <p className="mt-1 text-[12.5px] leading-relaxed text-muted-foreground">Run the free 3 minute AI-Native Ops Diagnostics and get a throughput blueprint preview.</p>
            <Link href="/diagnostics/ai-native-ops" className="glass-button glass-button--primary mt-3 w-full">AI-Native Ops Diagnostics →</Link>
          </div>
          <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
            <p className="text-[13px] font-semibold">For agents</p>
            <p className="mt-1 text-[12.5px] leading-relaxed text-muted-foreground">Read every post as one Markdown document.</p>
            <Link href="/workflows/insights.md" className="mt-2 inline-flex text-[12.5px] font-semibold hover:underline">Open insights.md →</Link>
          </div>
        </aside>
      </div>
    </ContentShell>
  )
}
