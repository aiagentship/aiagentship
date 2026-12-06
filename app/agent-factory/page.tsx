import type { Metadata } from 'next'
import Link from 'next/link'
import { ContentShell } from '@/components/content-shell'
import { AgentFactoryDirectory } from '@/components/agent-factory-directory'
import { AGENT_FACTORY_STATS, AGENT_USE_CASES } from '@/content/agent-factory'
import { BRAND, absoluteUrl } from '@/lib/offer'
import { serializeJsonLd } from '@/lib/site-discovery'
import { metadataForPage } from '@/lib/seo'

export const metadata: Metadata = metadataForPage(
  `Agent Factory | ${BRAND.name}`,
  `${AGENT_FACTORY_STATS.useCases} Agent Factory use cases across ${AGENT_FACTORY_STATS.departments} departments. Role-specific AI Strategy Analysts minted from Company Brain context and SKILL.md blueprints inside a governed Company Harness.`,
  '/agent-factory',
)

const jsonLd = {
  '@context': 'https://schema.org',
  '@graph': [
    { '@type': 'CollectionPage', name: 'Agent Factory Use Cases', url: absoluteUrl('/agent-factory'), description: 'Departmental AI Strategy Analyst use cases built on Company Brain and Company Harness.' },
    { '@type': 'ItemList', numberOfItems: AGENT_USE_CASES.length, itemListElement: AGENT_USE_CASES.map((useCase, i) => ({ '@type': 'ListItem', position: i + 1, name: useCase.title, url: absoluteUrl(`/agent-factory#${useCase.slug}`) })) },
    { '@type': 'BreadcrumbList', itemListElement: [{ '@type': 'ListItem', position: 1, name: 'Home', item: absoluteUrl('/') }, { '@type': 'ListItem', position: 2, name: 'Agent Factory', item: absoluteUrl('/agent-factory') }] },
  ],
}

export default async function AgentFactoryPage({ searchParams }: { searchParams: Promise<{ department?: string }> }) {
  const { department } = await searchParams
  return (
    <ContentShell>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: serializeJsonLd(jsonLd) }} />
      <header className="page-hero !px-0 !pt-0" aria-labelledby="agent-factory-h">
        <span className="section-eyebrow">AGENT FACTORY · DEPARTMENTAL AI STRATEGY ANALYSTS</span>
        <h1 id="agent-factory-h" className="mt-3 max-w-4xl">One Agent Factory. Every Department Equipped.</h1>
        <p className="mt-5 max-w-3xl text-lg text-slate-600">The Agent Factory mints, benchmarks, versions, and deploys role-specific AI Strategy Analysts from shared Company Brain context and SKILL.md blueprints. This library maps {AGENT_FACTORY_STATS.useCases} production use cases across {AGENT_FACTORY_STATS.departments} departments, each with its job, sources, tools, output, approval gate, and evaluation metric.</p>
        <div className="mt-6 flex flex-wrap gap-2" aria-label="Agent Factory scope">
          {[`${AGENT_FACTORY_STATS.useCases} use cases`, `${AGENT_FACTORY_STATS.departments} departments`, 'Company Brain', 'Company Harness', 'Slack & Telegram gates'].map((item) => <span key={item} className="glass-chip rounded-full border border-slate-200 bg-white px-3 py-1 text-[12px] font-semibold text-slate-600">{item}</span>)}
        </div>
        <div className="mt-7 flex flex-wrap gap-3">
          <Link href="/audits/company-harness" className="glass-button glass-button--primary">Scope Your Company Harness (60s) →</Link>
          <Link href="/ai-departments" className="glass-button">Explore AI Departments →</Link>
        </div>
      </header>
      <section className="py-12 px-6" aria-labelledby="factory-library-h">
        <div className="mx-auto max-w-7xl">
          <h2 id="factory-library-h" className="sr-only">Agent Factory use case library</h2>
          <AgentFactoryDirectory initialDepartment={department ?? 'All'} />
        </div>
      </section>
    </ContentShell>
  )
}
