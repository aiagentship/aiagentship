import type { Metadata } from 'next'
import Link from 'next/link'
import { ContentShell } from '@/components/content-shell'
import { REVENUE_AUDITS } from '@/content/revenue-audits'
import { BRAND } from '@/lib/offer'
import { metadataForPage } from '@/lib/seo'

export const metadata: Metadata = metadataForPage(
  `Audits | ${BRAND.name}`,
  'Four money-linked audits for service firms: Billable-Hour Leak, Client Input & Intake, Scope & Margin Leak, and Delivery & Deadline Risk. Plus the technical Company Brain, Company Harness, Agent Factory, Document Workflow, and AI-Ready Site audits.',
  '/audits',
)

export default function AuditsHubPage() {
  return (
    <ContentShell>
      <header className="page-hero !px-0 !pt-0" aria-labelledby="audits-h">
        <span className="section-eyebrow font-tech">AUDITS // DIAGNOSTIC BEFORE DEPLOYMENT</span>
        <h1 id="audits-h" className="mt-3 max-w-4xl">Audits that start with money, not AI adoption.</h1>
        <p className="mt-5 max-w-3xl text-lg text-slate-600">Each audit diagnoses one expensive leak in the client-to-cash chain: client request, input recovery, delivery, scope protection, billing, and cash. The result is a score, the patterns behind it, and the first agent to deploy.</p>
      </header>

      <section className="py-12 px-6" aria-labelledby="revenue-audits-h">
        <div className="mx-auto max-w-7xl">
          <span className="section-eyebrow">Revenue Leak Audits</span>
          <h2 id="revenue-audits-h" className="mt-3">Start with the leak you can feel.</h2>
          <div className="mt-8 grid gap-4 md:grid-cols-2">
            {REVENUE_AUDITS.map((audit) => (
              <Link key={audit.slug} href={`/audits/${audit.slug}`} className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm transition-colors hover:border-slate-900">
                <p className="font-tech text-[10px] uppercase tracking-wide text-slate-500">{audit.minutes}</p>
                <h3 className="mt-2 text-xl font-semibold">{audit.name}</h3>
                <p className="mt-2 text-[14px] leading-relaxed text-muted-foreground">{audit.short}</p>
                <span className="mt-4 inline-flex text-[13px] font-semibold text-slate-900">{audit.cta} →</span>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <section className="py-12 px-6" aria-labelledby="next-step-h">
        <div className="mx-auto max-w-7xl rounded-2xl border border-slate-200 bg-white p-6 shadow-sm md:p-10">
          <span className="section-eyebrow">After the audit</span>
          <h2 id="next-step-h" className="mt-3">Scope the deployment the leak points to.</h2>
          <p className="mt-3 max-w-3xl text-[14.5px] leading-relaxed text-muted-foreground">Start with Company Brain at $2,500 plus optional $500/mo FinOps Care, then add Company Harness and Agent Factory or Agentic Document Processing as the workflow requires it.</p>
          <div className="mt-5 flex flex-wrap gap-2">
            <Link href="/pricing" className="glass-button glass-button--primary">See Pricing →</Link>
            <Link href="/agent-factory" className="glass-button">Agent Factory Use Cases</Link>
            <Link href="/workflows" className="glass-button">Production Workflows</Link>
          </div>
        </div>
      </section>
    </ContentShell>
  )
}
