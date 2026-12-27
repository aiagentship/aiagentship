import type { Metadata } from 'next'
import Link from 'next/link'
import { ContentShell } from '@/components/content-shell'
import { DiagnosticsConsole } from '@/components/diagnostics-console'
import { REVENUE_AUDITS } from '@/content/revenue-audits'
import { BRAND } from '@/lib/offer'
import { metadataForPage } from '@/lib/seo'

export const metadata: Metadata = metadataForPage(
  `Diagnostics | ${BRAND.name}`,
  'The AI-Native Ops Diagnostics scores your internal systems and your external, client-facing operation, plus the AI-Native Website Audit. Each scores where agents can take work and what that is worth.',
  '/diagnostics',
)

const chain = ['Company Brain', 'Company Harness', 'Agent Factory', 'Delivery', 'Documents', 'Client experience']

const readiness: Record<string, { stage: string; question: string }> = {
  'ai-native-ops': { stage: 'Internal + external', question: 'How AI-native is the company, inside and out?' },
}

export default function AuditsHubPage() {
  return (
    <ContentShell>
      <header className="page-hero !px-0 !pt-0 text-center" aria-labelledby="audits-h">
        <span className="section-eyebrow font-tech">DIAGNOSTICS // AI-Native Ops</span>
        <h1 id="audits-h" className="mx-auto mt-3 max-w-4xl">How ready is your company to run as an AI-native business?</h1>
        <p className="mx-auto mt-5 max-w-3xl text-lg text-slate-600">Two parts, one score: the AI-Native Apps that run your firm internally, and the AI-Native Apps your clients and their agents touch externally. Each diagnostic maps where work can go to agents and names the first app to deploy.</p>
      </header>

      <section className="py-8 px-6" aria-label="Interactive diagnostics console">
        <DiagnosticsConsole />
      </section>

      <section className="py-12 px-6" aria-labelledby="chain-h">
        <div className="mx-auto max-w-7xl rounded-2xl border border-slate-200 bg-white p-6 shadow-sm md:p-8">
          <span className="section-eyebrow font-tech">WHAT GETS DIAGNOSED</span>
          <h2 id="chain-h" className="mt-2 text-xl font-semibold">The same systems we ship, scored against your firm.</h2>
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
          <span className="section-eyebrow font-tech">AI-Native Ops</span>
          <h2 id="revenue-audits-h" className="mt-3">Internal systems and client-facing, in one diagnostic.</h2>
          <div className="mt-8 grid gap-5 md:grid-cols-2">
            {REVENUE_AUDITS.map((audit) => {
              const meta = readiness[audit.slug]
              return (
                <Link key={audit.slug} href={`/diagnostics/${audit.slug}`} className="flex flex-col rounded-2xl border border-slate-200 bg-white p-6 shadow-sm transition-colors hover:border-slate-900" style={{ borderTopColor: audit.accent, borderTopWidth: 3 }}>
                  <div className="flex items-center gap-2">
                    <span className="h-1.5 w-1.5 rounded-full" style={{ background: audit.accent }} />
                    <p className="font-tech text-[10px] uppercase tracking-wide text-slate-500">{meta?.stage ?? 'Internal + external'} · {audit.minutes}</p>
                  </div>
                  <h3 className="mt-2 text-xl font-semibold leading-snug">{audit.name}</h3>
                  <p className="mt-2 flex-1 text-[14px] leading-relaxed text-muted-foreground">{audit.short}</p>
                  <p className="mt-3 rounded-lg border border-slate-200 bg-slate-50 px-3 py-2 text-[12px] font-semibold text-slate-600">Question it answers: {meta?.question ?? 'How ready is the company for AI-native operations?'}</p>
                  <span className="mt-4 inline-flex text-[13px] font-semibold text-slate-900">{audit.cta} →</span>
                </Link>
              )
            })}
            <div className="flex flex-col rounded-2xl border border-slate-200 bg-slate-50 p-6">
              <p className="font-tech text-[10px] uppercase tracking-wide text-slate-500">Inside the score</p>
              <h3 className="mt-2 text-lg font-semibold">Two halves, scored separately</h3>
              <ul className="mt-3 space-y-2 text-[13.5px] leading-relaxed text-slate-600">
                <li><span className="font-semibold text-slate-800">Internal AI-Native Apps:</span> Company Brain, approval gates, data access, agent use, senior hours lost.</li>
                <li><span className="font-semibold text-slate-800">External AI-Native Apps:</span> client apps for your customers and agent-native apps for their agents. The client agent interface (agent to agent, agent product, agent-produced work, or no agent), whether client agents can call you, agent-ready website, intake, document volume.</li>
              </ul>
            </div>
          </div>
        </div>
      </section>

      <section className="py-12 px-6" aria-labelledby="ai-native-website-h">
        <div className="mx-auto max-w-7xl">
          <span className="section-eyebrow font-tech">AI-NATIVE WEBSITE</span>
          <h2 id="ai-native-website-h" className="mt-3">Can AI agents actually use your website?</h2>
          <p className="mt-3 max-w-3xl text-[14.5px] leading-relaxed text-muted-foreground">The technical deep-dive on the external half: whether AI crawlers can discover, understand and act on your site. You get an instant score across discovery, data quality and actionability, plus the full report by email.</p>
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
          <h2 id="next-step-h" className="mt-3">Scope the deployment the gaps point to.</h2>
          <p className="mt-3 max-w-3xl text-[14.5px] leading-relaxed text-muted-foreground">Start with the free AI-Native Ops Diagnostics. Then book the readiness call to turn your score into a deployment plan across Company Brain, Company Harness, Agent Factory and Agentic Document Processing.</p>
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
