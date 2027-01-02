import type { Metadata } from 'next'
import Link from 'next/link'
import { ContentShell } from '@/components/content-shell'
import { AI_DEPARTMENTS } from '@/content/departments'
import { ARCHETYPE_INDEX, ICP_WORKFLOW_COUNT, VERTICAL_INDEX } from '@/content/workflows/icp-catalog'
import { BRAND, absoluteUrl } from '@/lib/offer'
import { serializeJsonLd } from '@/lib/site-discovery'
import { metadataForPage } from '@/lib/seo'

export const metadata: Metadata = metadataForPage(
  `AI Departments | ${BRAND.name}`,
  `${AI_DEPARTMENTS.length} AI Departments on one Company Harness: leadership, executive, research, design, strategy, engineering, product, marketing, sales, support, revenue, projects, finance, accounting, people, operations, data, knowledge, legal, comms, compliance, IT, investor relations, procurement, QA.`,
  '/ai-departments',
)

const DELIVERY_FIRST = ['project-management', 'operations', 'finance-and-capital', 'accounting', 'revenue', 'sales', 'customer-support', 'hr-and-talent', 'knowledge', 'legal', 'quality-assurance', 'compliance', 'data-analytics', 'strategy', 'executive', 'leadership']
const ORDER_INDEX = new Map(DELIVERY_FIRST.map((slug, i) => [slug, i]))
const ORDERED_DEPARTMENTS = [...AI_DEPARTMENTS].sort((a, b) => (ORDER_INDEX.get(a.slug) ?? 999) - (ORDER_INDEX.get(b.slug) ?? 999))

const jsonLd = {
  '@context': 'https://schema.org',
  '@graph': [
    { '@type': 'CollectionPage', name: 'AI Departments', url: absoluteUrl('/ai-departments') },
    { '@type': 'ItemList', numberOfItems: AI_DEPARTMENTS.length, itemListElement: ORDERED_DEPARTMENTS.map((d, i) => ({ '@type': 'ListItem', position: i + 1, name: d.name, url: absoluteUrl(`/ai-departments#${d.slug}`) })) },
  ],
}

const harnessFlow = [
  ['01. Company Brain', 'The department’s SOPs, pricing, transcripts, past work, and evidence are structured, permissioned, and versioned.'],
  ['02. Agent Factory', 'Domain-Trained Expert Agents are minted from SKILL.md blueprints, benchmarked against deterministic rubrics, versioned, and deployed. HITL edits retrain them.'],
  ['03. Company Harness', 'Model Router, sandboxed compute, governed MCP tools, verification, FinOps, and Slack or Telegram approval gates run the work.'],
  ['04. Department output', 'Cited drafts, verified numbers, owners, next actions, and a cost per completed task that leadership can actually evaluate.'],
]

export default function AiDepartmentsPage() {
  return (
    <ContentShell>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: serializeJsonLd(jsonLd) }} />
      <header className="page-hero page-hero--center !px-0 !pt-0" aria-labelledby="ai-departments-h">
        <span className="section-eyebrow">AI DEPARTMENTS · NOT AI EMPLOYEES</span>
        <h1 id="ai-departments-h" className="mt-3 max-w-4xl">Every Department Gets a Domain-Trained Expert Agent.</h1>
        <p className="mt-5 max-w-3xl text-lg text-slate-600">A department is not a chatbot. It is a role with a job, a shared knowledge base, governed tools, an evaluation rubric, an approval threshold, and a cost target. The Company Harness supplies the runtime; the Agent Factory mints the analysts; the Company Brain keeps everyone consistent.</p>
        <div className="mt-6 flex flex-wrap gap-2" aria-label="Scope">{[`${AI_DEPARTMENTS.length} departments`, 'Company Brain', 'Agent Factory', 'Slack & Telegram gates'].map((item) => <span key={item} className="glass-chip rounded-full border border-slate-200 bg-white px-3 py-1 text-[12px] font-semibold text-slate-600">{item}</span>)}</div>
        <div className="mt-7 flex flex-wrap gap-3">
          <Link href="/agent-factory" className="glass-button glass-button--primary">Browse Agent Factory Use Cases →</Link>
          <Link href="/diagnostics/ai-native-ops" className="glass-button">Audit Your Service-as-Software Potential →</Link>
        </div>
      </header>
      <section className="py-6 px-6" aria-labelledby="anchor-h">
        <div className="mx-auto max-w-7xl rounded-2xl border border-[#0D4A36]/25 bg-[#F7FAF8] p-6 md:p-8">
          <span className="section-eyebrow font-tech">[ ANCHOR DEPARTMENT ]</span>
          <h2 id="anchor-h" className="mt-2">Delivery is the department every firm has.</h2>
          <p className="mt-2 max-w-3xl text-[14.5px] leading-relaxed text-slate-700">The Client Delivery OS runs it in three modules: Onboarding, Delivery and Handoff. Every other department below reuses the same Company Brain, Harness and approval model.</p>
          <div className="mt-4 flex flex-wrap gap-2">
            <Link href="/delivery-os" className="glass-button glass-button--primary">Explore the Delivery OS →</Link>
            <Link href="/pricing" className="glass-button">See pricing</Link>
          </div>
        </div>
      </section>
      <section className="py-12 px-6" aria-labelledby="flow-h">
        <div className="mx-auto max-w-7xl rounded-2xl border border-slate-200 bg-white p-6 shadow-sm md:p-10">
          <span className="section-eyebrow">How a Department Runs on the Harness</span>
          <h2 id="flow-h" className="mt-3">One operating system, four steps.</h2>
          <div className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">{harnessFlow.map(([title, body]) => <article key={title} className="rounded-xl border border-slate-200 bg-white p-5 shadow-sm"><h3 className="text-base font-semibold">{title}</h3><p className="mt-2 text-[13.5px] leading-relaxed text-muted-foreground">{body}</p></article>)}</div>
        </div>
      </section>
      <section className="py-12 px-6" aria-labelledby="departments-coverage-h">
        <div className="mx-auto max-w-7xl rounded-2xl border border-slate-200 bg-white p-6 shadow-sm md:p-10">
          <span className="section-eyebrow font-tech">[ VERTICAL + WORKFLOW COVERAGE ]</span>
          <h2 id="departments-coverage-h" className="mt-3">{AI_DEPARTMENTS.length} departments, {VERTICAL_INDEX.length} verticals, {ICP_WORKFLOW_COUNT.toLocaleString()} workflows.</h2>
          <p className="mt-3 max-w-4xl text-[15px] leading-relaxed text-muted-foreground">Each department role below is exercised by the Internal + External App workflow catalog. A workflow is one department job, for one vertical, delivered as a 5-Day AI-Native Service Firm Sprint or operated as an ongoing delivery service.</p>
          <div className="mt-6 flex flex-wrap gap-2" aria-label="Verticals">{VERTICAL_INDEX.map((vertical) => <Link key={vertical.slug} href={vertical.href} className="rounded-full border border-slate-200 bg-slate-50 px-3 py-1 text-[12px] font-semibold text-slate-600 hover:border-slate-900">{vertical.name}</Link>)}</div>
          <div className="mt-8 grid gap-3 md:grid-cols-2">
            {ARCHETYPE_INDEX.map((archetype) => (
              <Link key={archetype.key} href="/workflows" className="rounded-xl border border-slate-200 bg-white p-4 shadow-sm transition-colors hover:border-slate-900">
                <p className="text-[10px] font-semibold uppercase tracking-wide text-slate-500">{archetype.module} · {archetype.pillar}</p>
                <p className="mt-1 text-[14px] font-semibold">{archetype.title}</p>
              </Link>
            ))}
          </div>
          <Link href="/workflows" className="mt-6 inline-flex text-[13px] font-semibold text-slate-900 hover:underline">Open the full workflow catalog →</Link>
        </div>
      </section>
      <section className="py-12 px-6" aria-labelledby="departments-h">
        <div className="mx-auto max-w-7xl">
          <div className="rounded-2xl border border-slate-200 bg-white p-4 shadow-sm">
            <h2 id="departments-h" className="text-sm font-semibold">Department index</h2>
            <div className="mt-2 flex flex-wrap gap-1.5">{ORDERED_DEPARTMENTS.map((d) => <a key={d.slug} href={`#${d.slug}`} className="glass-chip rounded-full px-2.5 py-1 text-[11px] font-semibold hover:border-slate-900">{d.name}</a>)}</div>
          </div>
          <div className="mt-4 grid grid-cols-1 gap-4 md:grid-cols-2 xl:grid-cols-3">
            {ORDERED_DEPARTMENTS.map((d) => (
              <article key={d.slug} id={d.slug} className="scroll-mt-28 rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
                <p className="font-mono text-[10px] uppercase tracking-wide text-slate-500">department / {d.slug}.md</p>
                <h3 className="mt-2 text-lg font-semibold">{d.name}</h3>
                <p className="mt-2 text-[13.5px] leading-relaxed text-muted-foreground">{d.mission}</p>
                <p className="mt-3 rounded-xl border border-slate-200 bg-slate-50 p-3 text-[12.5px] leading-relaxed text-slate-700"><span className="font-semibold">In the Company Harness:</span> {d.harnessRole}</p>
                <p className="mt-3 text-[11px] font-semibold uppercase tracking-wide text-slate-500">Company Brain sources</p>
                <p className="mt-1 text-[12.5px] text-muted-foreground">{d.brainSources.join(', ')}</p>
                <p className="mt-3 text-[11px] font-semibold uppercase tracking-wide text-slate-500">Domain-Trained Expert Agents</p>
                <p className="mt-1 text-[12.5px] text-muted-foreground">{d.factoryRoles.join(' · ')}</p>
                <p className="mt-3 text-[11px] font-semibold uppercase tracking-wide text-slate-500">Evaluated on</p>
                <p className="mt-1 text-[12.5px] text-muted-foreground">{d.metrics.join(', ')}</p>
                <Link href={`/agent-factory?department=${encodeURIComponent(d.name)}`} className="mt-4 inline-flex text-[12.5px] font-semibold text-slate-900 hover:underline">See 4 use cases →</Link>
              </article>
            ))}
          </div>
        </div>
      </section>
    </ContentShell>
  )
}
