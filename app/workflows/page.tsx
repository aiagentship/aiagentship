import type { Metadata } from 'next'
import Link from 'next/link'
import { ContentShell } from '@/components/content-shell'
import { WorkflowsExplorer } from '@/components/workflows-explorer'
import { IcpWorkflowCatalog } from '@/components/icp-workflow-catalog'
import { WORKFLOWS } from '@/content/workflows'
import { ICP_WORKFLOW_COUNT } from '@/content/workflows/icp-catalog'
import { GUIDES } from '@/content/guides'
import { getAllInsights } from '@/lib/insights'
import { BRAND, absoluteUrl } from '@/lib/offer'
import { serializeJsonLd } from '@/lib/site-discovery'
import { metadataForPage } from '@/lib/seo'

export const metadata: Metadata = metadataForPage(`Workflows | ${BRAND.name}`, `Delivery operations workflow library. ${WORKFLOWS.length + ICP_WORKFLOW_COUNT} production workflows across 30 verticals, ${GUIDES.length} long-form guides, Company Brain, Agent Factory & Harness, Agentic Document Processing, JSON-LD, sitemap.`, '/workflows')

const jsonLd = {
  '@context': 'https://schema.org',
  '@graph': [
    { '@type': 'CollectionPage', name: 'Production Workflows', url: absoluteUrl('/workflows'), numberOfItems: WORKFLOWS.length + ICP_WORKFLOW_COUNT },
    { '@type': 'ItemList', itemListElement: WORKFLOWS.map((w, i) => ({ '@type': 'ListItem', position: i + 1, name: w.title, url: absoluteUrl(`/workflows/${w.slug}`) })) },
    { '@type': 'BreadcrumbList', itemListElement: [{ '@type': 'ListItem', position: 1, name: 'Home', item: absoluteUrl('/') }, { '@type': 'ListItem', position: 2, name: 'Workflows', item: absoluteUrl('/workflows') }] },
  ],
}

export default function WorkflowsPage() {
  return (
    <ContentShell>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: serializeJsonLd(jsonLd) }} />
      <header className="page-hero page-hero--center !px-0 !pt-0" aria-labelledby="workflows-h">
        <h1 id="workflows-h" className="mt-3">Production Workflows</h1>
        <p className="mx-auto mt-5 max-w-3xl text-lg text-slate-600">Delivery operations is the philosophy: every workflow is a unit of work a delivery department can own, run and measure. Search, filter and open statically generated workflows for Company Brain, Agent Factory &amp; Harness, and Agentic Document Processing. Every workflow includes a quick answer, architecture badges, an execution pipeline, a copyable SKILL.md, JSON-LD, and a next step.</p>
      </header>
      <section className="py-12 px-6" aria-labelledby="featured-workflows-h">
        <div className="mx-auto max-w-7xl rounded-2xl border border-slate-900 bg-white p-6 shadow-sm md:p-8">
          <span className="section-eyebrow">Featured Launch Workflows</span>
          <h2 id="featured-workflows-h" className="mt-3">Delivery operations, ready to run.</h2>
          <div className="mt-6 grid gap-4 md:grid-cols-2">
            {WORKFLOWS.filter((w) => ['ai-project-manager-delivery-ops', 'client-onboarding-scope-creep-watchdog'].includes(w.slug)).map((w) => (
              <Link key={w.slug} href={`/workflows/${w.slug}`} className="rounded-xl border border-slate-200 bg-white p-5 shadow-sm hover:border-slate-900">
                <p className="text-[10px] font-semibold uppercase tracking-wide text-slate-500">{w.pillar} · Flagship service-firm wedge</p>
                <h3 className="mt-2 text-lg font-semibold">{w.title}</h3>
                <p className="mt-2 text-[13.5px] leading-relaxed text-muted-foreground">{w.answer}</p>
                <span className="mt-3 inline-flex text-[12.5px] font-semibold text-slate-900">Open blueprint →</span>
              </Link>
            ))}
          </div>
        </div>
      </section>
      <section className="py-12 px-6" aria-labelledby="icp-workflows-h">
        <div className="mx-auto max-w-7xl">
          <span className="section-eyebrow font-tech">[ VERTICAL WORKFLOW CATALOG ]</span>
          <h2 id="icp-workflows-h" className="mt-2">{ICP_WORKFLOW_COUNT.toLocaleString()} RECOVER + DELIVER workflows across 30 verticals.</h2>
          <p className="mt-3 max-w-4xl text-[15px] leading-relaxed text-muted-foreground">Every workflow is composed for one vertical from its harness, documents, agent roles and deterministic checks: 20 workflow archetypes across 12 RECOVER paths and 8 DELIVER paths, each delivered as a two-week Sprint or an operated Desk. The delivery department owns the chain: intake, scope, execution, QA, utilization and billing readiness.</p>
          <div className="mt-6"><IcpWorkflowCatalog /></div>
        </div>
      </section>
      <section className="py-12 px-6" aria-labelledby="latest-insights-h">
        <div className="mx-auto max-w-7xl">
          <div className="flex flex-wrap items-end justify-between gap-3">
            <div>
              <span className="section-eyebrow font-tech">INSIGHTS</span>
              <h2 id="latest-insights-h" className="mt-2">Latest field notes.</h2>
            </div>
            <Link href="/workflows/insights" className="glass-button">All insights →</Link>
          </div>
          <div className="mt-6 grid gap-4 md:grid-cols-3">
            {getAllInsights().slice(0, 3).map((post) => (
              <Link key={post.slug} href={`/workflows/insights/${post.slug}`} className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm hover:border-slate-900">
                <p className="font-tech text-[10px] uppercase tracking-wide text-slate-500">{post.category} · {post.readingTime} min</p>
                <h3 className="mt-2 text-base font-semibold leading-snug">{post.title}</h3>
                <p className="mt-2 text-[13px] leading-relaxed text-muted-foreground">{post.description}</p>
              </Link>
            ))}
          </div>
        </div>
      </section>
      <section className="py-12 px-6"><div className="mx-auto max-w-7xl"><WorkflowsExplorer /></div></section>
      <section className="py-12 px-6" aria-labelledby="guides-h"><div className="mx-auto max-w-7xl rounded-2xl border border-slate-200 bg-white p-6 shadow-sm md:p-10"><span className="section-eyebrow">Long-form AEO/SEO Authority Articles</span><h2 id="guides-h" className="mt-3">8 Technical Guides</h2><div className="mt-6 grid gap-4 md:grid-cols-2">{GUIDES.map((g) => <Link key={g.slug} href={`/workflows/guides/${g.slug}`} className="rounded-xl border border-slate-200 bg-white p-5 shadow-sm hover:border-slate-900"><h3 className="text-base font-semibold">{g.title}</h3><p className="mt-2 text-[13px] leading-relaxed text-muted-foreground">{g.answer}</p></Link>)}</div></div></section>
    </ContentShell>
  )
}
