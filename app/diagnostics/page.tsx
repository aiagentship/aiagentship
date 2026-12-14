import type { Metadata } from 'next'
import Link from 'next/link'
import { ContentShell } from '@/components/content-shell'
import { DiagnosticsConsole } from '@/components/diagnostics-console'
import { REVENUE_AUDITS } from '@/content/revenue-audits'
import { BRAND } from '@/lib/offer'
import { metadataForPage } from '@/lib/seo'

export const metadata: Metadata = metadataForPage(
  `Diagnostics | ${BRAND.name}`,
  'Five money-linked diagnostics for service firms: Revenue Leak, Client Input, Scope & Margin, Billing & Cash, and Agent-Led Delivery. Each diagnoses one expensive leak in the client to cash chain.',
  '/diagnostics',
)

const chain = ['Client request', 'Input recovery', 'Delivery', 'Scope protection', 'Billing', 'Cash']

const lifecycle: Record<string, { stage: string; question: string }> = {
  'billable-hour-leak': { stage: 'Entire client to cash chain', question: 'Where is revenue leaking?' },
  'client-intake': { stage: 'Client request and kickoff', question: 'Why is work not starting?' },
  'scope-margin': { stage: 'Delivery and change management', question: 'Why is margin disappearing?' },
  'billing-cash': { stage: 'Billing and collections', question: 'Why is cash slow or wrong?' },
  'agent-led-delivery': { stage: 'Delivery transformation', question: 'How much delivery can agents run?' },
}

export default function AuditsHubPage() {
  return (
    <ContentShell>
      <header className="page-hero !px-0 !pt-0 text-center" aria-labelledby="audits-h">
        <span className="section-eyebrow font-tech">DIAGNOSTICS // CLIENT TO CASH</span>
        <h1 id="audits-h" className="mx-auto mt-3 max-w-4xl">Diagnostics that start with money, not AI adoption.</h1>
        <p className="mx-auto mt-5 max-w-3xl text-lg text-slate-600">Each diagnostic targets one expensive leak in the client to cash chain, gives you a recovery plan preview, and names the expert agents to deploy.</p>
      </header>

      <section className="py-8 px-6" aria-label="Interactive diagnostics console">
        <DiagnosticsConsole />
      </section>

      <section className="py-12 px-6" aria-labelledby="chain-h">
        <div className="mx-auto max-w-7xl rounded-2xl border border-slate-200 bg-white p-6 shadow-sm md:p-8">
          <span className="section-eyebrow font-tech">THE CLIENT TO CASH CHAIN</span>
          <h2 id="chain-h" className="mt-2 text-xl font-semibold">Where the money disappears.</h2>
          <div className="mt-4 flex flex-wrap items-center gap-2">
            {chain.map((step, index) => (
              <span key={step} className="flex items-center gap-2">
                <span className="rounded-full border border-slate-200 bg-slate-50 px-3 py-1 text-[12px] font-semibold text-slate-700">{step}</span>
                {index < chain.length - 1 && <span aria-hidden="true" className="text-slate-300">→</span>}
              </span>
            ))}
          </div>
        </div>
      </section>

      <section className="py-12 px-6" aria-labelledby="revenue-audits-h">
        <div className="mx-auto max-w-7xl">
          <span className="section-eyebrow font-tech">FIVE REVENUE LEAK DIAGNOSTICS</span>
          <h2 id="revenue-audits-h" className="mt-3">Start with the leak you can feel.</h2>
          <div className="mt-8 grid gap-5 md:grid-cols-2">
            {REVENUE_AUDITS.map((audit) => {
              const meta = lifecycle[audit.slug]
              return (
                <Link key={audit.slug} href={`/diagnostics/${audit.slug}`} className="flex flex-col rounded-2xl border border-slate-200 bg-white p-6 shadow-sm transition-colors hover:border-slate-900" style={{ borderTopColor: audit.accent, borderTopWidth: 3 }}>
                  <div className="flex items-center gap-2">
                    <span className="h-1.5 w-1.5 rounded-full" style={{ background: audit.accent }} />
                    <p className="font-tech text-[10px] uppercase tracking-wide text-slate-500">{meta?.stage ?? 'Client to cash'} · {audit.minutes}</p>
                  </div>
                  <h3 className="mt-2 text-xl font-semibold leading-snug">{audit.name}</h3>
                  <p className="mt-2 flex-1 text-[14px] leading-relaxed text-muted-foreground">{audit.short}</p>
                  <p className="mt-3 rounded-lg border border-slate-200 bg-slate-50 px-3 py-2 text-[12px] font-semibold text-slate-600">Question it answers: {meta?.question ?? 'Where is revenue leaking?'}</p>
                  <span className="mt-4 inline-flex text-[13px] font-semibold text-slate-900">{audit.cta} →</span>
                </Link>
              )
            })}
          </div>
        </div>
      </section>

      <section className="py-12 px-6" aria-labelledby="ai-native-website-h">
        <div className="mx-auto max-w-7xl">
          <span className="section-eyebrow font-tech">AI-NATIVE WEBSITE</span>
          <h2 id="ai-native-website-h" className="mt-3">Can AI agents actually use your website?</h2>
          <p className="mt-3 max-w-3xl text-[14.5px] leading-relaxed text-muted-foreground">A different question from the revenue leak diagnostics: not where money disappears, but whether AI crawlers can discover, understand and act on your site. You get an instant score across discovery, data quality and actionability, plus the full report by email.</p>
          <Link href="/diagnostics/ai-native-website" className="mt-6 flex max-w-2xl flex-col rounded-2xl border border-slate-200 bg-white p-6 shadow-sm transition-colors hover:border-slate-900" style={{ borderTopColor: '#0D4A36', borderTopWidth: 3 }}>
            <div className="flex items-center gap-2">
              <span className="h-1.5 w-1.5 rounded-full" style={{ background: '#0D4A36' }} />
              <p className="font-tech text-[10px] uppercase tracking-wide text-slate-500">Website readiness · 2 minutes</p>
            </div>
            <h3 className="mt-2 text-xl font-semibold leading-snug">AI-Native Website Audit</h3>
            <p className="mt-2 flex-1 text-[14px] leading-relaxed text-muted-foreground">Scores your site the way an agent sees it: robots.txt and AI crawler access, llms.txt and sitemaps, structured data, heading and link quality, MCP/WebMCP signals and conversion paths.</p>
            <span className="mt-4 inline-flex text-[13px] font-semibold text-slate-900">Run the free website audit →</span>
          </Link>
        </div>
      </section>

      <section className="py-12 px-6" aria-labelledby="next-step-h">
        <div className="mx-auto max-w-7xl rounded-2xl border border-slate-200 bg-white p-6 shadow-sm md:p-10">
          <span className="section-eyebrow font-tech">AFTER THE DIAGNOSTIC</span>
          <h2 id="next-step-h" className="mt-3">Scope the deployment the leak points to.</h2>
          <p className="mt-3 max-w-3xl text-[14.5px] leading-relaxed text-muted-foreground">Start with a free 60-second diagnostic. Then choose a Recovery Map at $10,000 or a Capacity Map at $7,500 (both credited toward delivery), with Sprints and Pilots from $25,000 and Desks from $7,500/mo, on the $500/mo managed Harness runtime with 100M tokens included. Book the AI Systems Recovery Plan call to turn your score into a two weeks deployment plan.</p>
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
