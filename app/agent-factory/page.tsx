import type { Metadata } from 'next'
import Link from 'next/link'
import { ContentShell } from '@/components/content-shell'
import { AgentFactoryDirectory } from '@/components/agent-factory-directory'
import { ProblemOutcome } from '@/components/problem-outcome'
import { AGENT_FACTORY_STATS, AGENT_USE_CASES } from '@/content/agent-factory'
import { ARCHETYPE_INDEX, ICP_WORKFLOW_COUNT, VERTICAL_INDEX } from '@/content/workflows/icp-catalog'
import { BRAND, absoluteUrl } from '@/lib/offer'
import { serializeJsonLd } from '@/lib/site-discovery'
import { metadataForPage } from '@/lib/seo'

export const metadata: Metadata = metadataForPage(
  `Agent Factory | ${BRAND.name}`,
  `${AGENT_FACTORY_STATS.useCases} Agent Job use cases across ${AGENT_FACTORY_STATS.departments} departments. Service-as-Software: a Forward-Deployed Architect installs your Company Brain, Company Harness, and Agent Factory—minting governed digital roles deployed at your bottleneck from Company Brain context, SKILL.md blueprints, and HITL feedback inside a governed Company Harness.`,
  '/agent-factory',
)

const jsonLd = {
  '@context': 'https://schema.org',
  '@graph': [
    { '@type': 'CollectionPage', name: 'Agent Job Use Cases', url: absoluteUrl('/agent-factory'), description: 'Departmental Agent Job use cases built on Company Brain and Company Harness by Forward-Deployed Architects.' },
    { '@type': 'ItemList', numberOfItems: AGENT_USE_CASES.length, itemListElement: AGENT_USE_CASES.map((useCase, i) => ({ '@type': 'ListItem', position: i + 1, name: useCase.title, url: absoluteUrl(`/agent-factory#${useCase.slug}`) })) },
    { '@type': 'BreadcrumbList', itemListElement: [{ '@type': 'ListItem', position: 1, name: 'Home', item: absoluteUrl('/') }, { '@type': 'ListItem', position: 2, name: 'Agent Factory', item: absoluteUrl('/agent-factory') }] },
  ],
}

export default async function AgentFactoryPage({ searchParams }: { searchParams: Promise<{ department?: string }> }) {
  const { department } = await searchParams
  return (
    <ContentShell>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: serializeJsonLd(jsonLd) }} />
      <header className="page-hero page-hero--center !px-0 !pt-0" aria-labelledby="agent-factory-h">
        <span className="section-eyebrow">AGENT FACTORY · ROLE MINTING ENGINE</span>
        <h1 id="agent-factory-h" className="mt-3 max-w-4xl">One Agent Factory. Every Department Equipped.</h1>
        <p className="mt-5 max-w-3xl text-lg text-slate-600">Forward-Deployed Architects embed with your firm, extract tribal knowledge, and train task-specific Agent Jobs. The Agent Factory mints, benchmarks, versions, and deploys governed digital roles from shared Company Brain context and SKILL.md blueprints, while every Approve · Edit · Reject updates the playbook and eval set. This library maps {AGENT_FACTORY_STATS.useCases} production Agent Job use cases across {AGENT_FACTORY_STATS.departments} departments, each with its job, sources, tools, output, approval gate, training loop, and evaluation metric.</p>
        <div className="mt-6 flex flex-wrap gap-2" aria-label="Agent Factory scope">
          {[`${AGENT_FACTORY_STATS.useCases} use cases`, `${AGENT_FACTORY_STATS.departments} departments`, 'Company Brain', 'Company Harness', 'Slack & Telegram gates'].map((item) => <span key={item} className="glass-chip rounded-full border border-slate-200 bg-white px-3 py-1 text-[12px] font-semibold text-slate-600">{item}</span>)}
        </div>
        <div className="mt-7 flex flex-wrap gap-3">
          <Link href="/diagnostics/ai-native-ops" className="glass-button glass-button--primary">Audit Your Service-as-Software Potential →</Link>
          <Link href="/ai-departments" className="glass-button">Explore AI Departments →</Link>
        </div>
      </header>
      <ProblemOutcome
        problemTitle="Partner review time caps how much you can take on."
        problemBody="Each new department role needs context, tools, a rubric, and oversight. Building that from scratch is slow, inconsistent, and impossible to evaluate."
        problems={[
          'Role definitions live in job descriptions, not rubrics.',
          'Agents get tools they should not have, or lack the ones they need.',
          'Quality is judged by vibes instead of edge-case accuracy.',
          'Expansion means another hire, another ramp, another silo.',
        ]}
        outcomeTitle={`${AGENT_USE_CASES.length} department use cases, minted from one shared brain.`}
        outcomeBody="The Agent Factory pairs domain-tuned models with Company Brain schemas, SKILL.md playbooks, and HITL feedback loops. Each role is a governed job, not a prompt."
        outcomes={[
          'Each role has a job, sources, tools, output, gate, and metric.',
          'New agents reuse the same brain, permissions, and governance.',
          'Every edit sharpens both the model evaluation and the Brain.',
          'Expansion follows measured evidence and cost per completed task.',
        ]}
      />

      <section className="py-12 px-6" aria-labelledby="factory-workflows-h">
        <div className="mx-auto max-w-7xl rounded-2xl border border-slate-200 bg-white p-6 shadow-sm md:p-8">
          <span className="section-eyebrow font-tech">[ WORKFLOW COVERAGE ]</span>
          <h2 id="factory-workflows-h" className="mt-2">Every use case maps to an Internal or External App workflow.</h2>
          <p className="mt-3 max-w-4xl text-[15px] leading-relaxed text-muted-foreground">{ARCHETYPE_INDEX.length} workflow archetypes across {VERTICAL_INDEX.length} verticals, in onboarding and ongoing delivery modes, produce the {ICP_WORKFLOW_COUNT.toLocaleString()}-workflow production catalog. The use cases below are the department-level roles those workflows run on.</p>
          <div className="mt-5 flex flex-wrap gap-2">{ARCHETYPE_INDEX.map((archetype) => <Link key={archetype.key} href="/workflows" className="rounded-full border border-slate-200 bg-slate-50 px-3 py-1 text-[12px] font-semibold text-slate-600 hover:border-slate-900">{archetype.title}</Link>)}</div>
          <div className="mt-4 flex flex-wrap gap-x-4 gap-y-2">{VERTICAL_INDEX.map((vertical) => <Link key={vertical.slug} href={vertical.href} className="text-[12px] text-slate-500 hover:text-slate-900 hover:underline">{vertical.name}</Link>)}</div>
          <Link href="/workflows" className="mt-5 inline-flex text-[13px] font-semibold text-slate-900 hover:underline">Explore {ICP_WORKFLOW_COUNT.toLocaleString()} Internal + External App workflows →</Link>
        </div>
      </section>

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
