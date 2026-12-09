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
  `${AGENT_FACTORY_STATS.useCases} Agent Factory use cases across ${AGENT_FACTORY_STATS.departments} departments. Service-as-Software delivery: Forward Deployed Operators fine-tune models and train Domain-Trained Expert Agents from Company Brain context, SKILL.md blueprints, and HITL feedback inside a governed Company Harness.`,
  '/agent-factory',
)

const jsonLd = {
  '@context': 'https://schema.org',
  '@graph': [
    { '@type': 'CollectionPage', name: 'Agent Factory Use Cases', url: absoluteUrl('/agent-factory'), description: 'Departmental Domain-Trained Expert Agent use cases built on Company Brain and Company Harness by Forward Deployed Operators.' },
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
        <span className="section-eyebrow">AGENT FACTORY · DEPARTMENTAL DOMAIN-TRAINED EXPERT AGENTS</span>
        <h1 id="agent-factory-h" className="mt-3 max-w-4xl">One Agent Factory. Every Department Equipped.</h1>
        <p className="mt-5 max-w-3xl text-lg text-slate-600">Forward Deployed Operators embed with your team, extract tribal knowledge, and train task-specific Domain-Trained Expert Agents. The Agent Factory mints, benchmarks, versions, and deploys them from shared Company Brain context and SKILL.md blueprints, while every HITL edit updates the playbook and eval set. This library maps {AGENT_FACTORY_STATS.useCases} production use cases across {AGENT_FACTORY_STATS.departments} departments, each with its job, sources, tools, output, approval gate, training loop, and evaluation metric.</p>
        <div className="mt-6 flex flex-wrap gap-2" aria-label="Agent Factory scope">
          {[`${AGENT_FACTORY_STATS.useCases} use cases`, `${AGENT_FACTORY_STATS.departments} departments`, 'Company Brain', 'Company Harness', 'Slack & Telegram gates'].map((item) => <span key={item} className="glass-chip rounded-full border border-slate-200 bg-white px-3 py-1 text-[12px] font-semibold text-slate-600">{item}</span>)}
        </div>
        <div className="mt-7 flex flex-wrap gap-3">
          <Link href="/audits/billable-hour-leak" className="glass-button glass-button--primary">Get My Billable-Hour Leak Audit →</Link>
          <Link href="/ai-departments" className="glass-button">Explore AI Departments →</Link>
        </div>
      </header>
      <section className="py-12 px-6" aria-labelledby="service-as-software-h">
        <div className="mx-auto max-w-7xl rounded-2xl border border-slate-200 bg-white p-6 shadow-sm md:p-10">
          <span className="section-eyebrow">Service-as-Software</span>
          <h2 id="service-as-software-h" className="mt-3">Why a wrapper or a fine-tuned model alone is not a delivery system.</h2>
          <div className="mt-6 overflow-x-auto rounded-xl border border-slate-200">
            <table className="w-full min-w-[720px] text-left text-[13.5px]">
              <thead><tr className="border-b border-slate-200 bg-slate-50"><th className="p-3">Approach</th><th className="p-3">Model</th><th className="p-3">Knowledge</th><th className="p-3">Governance</th></tr></thead>
              <tbody>
                <tr className="border-b border-slate-200"><td className="p-3 font-semibold">Generic AI Wrappers</td><td className="p-3 text-muted-foreground">Untuned model</td><td className="p-3 text-muted-foreground">No Company Brain</td><td className="p-3 text-muted-foreground">Manual copy-paste</td></tr>
                <tr className="border-b border-slate-200"><td className="p-3 font-semibold">Model-Only Fine-Tuning</td><td className="p-3 text-muted-foreground">Tuned weights</td><td className="p-3 text-muted-foreground">Static or stale context</td><td className="p-3 text-muted-foreground">No workflow governance</td></tr>
                <tr><td className="p-3 font-semibold">AI Agentship Stack</td><td className="p-3 text-muted-foreground">Domain-tuned models</td><td className="p-3 text-muted-foreground">Live Company Brain</td><td className="p-3 text-muted-foreground">8-Layer Company Harness + HITL Loops = Machine-Speed Delivery</td></tr>
              </tbody>
            </table>
          </div>
          <p className="mt-4 text-[13px] leading-relaxed text-slate-500">Service-as-Software: turn manual expertise into software-speed delivery without linear headcount.</p>
        </div>
      </section>

      <section className="py-12 px-6" aria-labelledby="factory-library-h">
        <div className="mx-auto max-w-7xl">
          <h2 id="factory-library-h" className="sr-only">Agent Factory use case library</h2>
          <AgentFactoryDirectory initialDepartment={department ?? 'All'} />
        </div>
      </section>
    </ContentShell>
  )
}
