import Link from 'next/link'
import { ContentShell } from '@/components/content-shell'
import { DiagnosticsConsole } from '@/components/diagnostics-console'
import { REVENUE_AUDITS, type RevenueAudit } from '@/content/revenue-audits'

export function RevenueAuditPage({ audit, prefill }: { audit: RevenueAudit; prefill?: { firmType?: string; agentScope?: string; bottleneck?: string } }) {
  return (
    <ContentShell>
      <header className="page-hero page-hero--center !px-0 !pt-0" aria-labelledby="revenue-audit-h">
        <span className="section-eyebrow font-tech">Service-as-Software Readiness Audit // SERVICE APPS</span>
        <h1 id="revenue-audit-h" className="mt-3 max-w-4xl">{audit.headline}</h1>
        <p className="mt-5 max-w-3xl text-lg text-slate-600">{audit.subheadline}</p>
        <div className="mt-4 flex flex-wrap gap-2">
          <span className="glass-chip rounded-full px-3 py-1 text-[11px] font-semibold">Free diagnostic</span>
          <span className="glass-chip rounded-full px-3 py-1 text-[11px] font-semibold">{audit.minutes}</span>
          <span className="glass-chip rounded-full px-3 py-1 text-[11px] font-semibold">Instant score + 5-day Service App Sprint</span>
        </div>
      </header>
      <section className="py-12 px-3 sm:px-6">
        <div className="mx-auto grid max-w-7xl gap-8 lg:grid-cols-[1fr_320px]">
          <div className="audit-console min-w-0"><DiagnosticsConsole initialType={audit.type} prefill={prefill} /></div>
          <aside className="space-y-4">
            <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
              <h2 className="text-base font-semibold">Who this is for</h2>
              <p className="mt-2 text-[13.5px] leading-relaxed text-muted-foreground">{audit.who}</p>
            </div>
            <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
              <h2 className="text-base font-semibold">What it diagnoses</h2>
              <ul className="mt-2 space-y-1 text-[13.5px] leading-relaxed text-muted-foreground">{audit.diagnoses.map((item) => <li key={item}>• {item}</li>)}</ul>
            </div>
            <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
              <h2 className="text-base font-semibold">What you receive</h2>
              <ul className="mt-2 space-y-1 text-[13.5px] leading-relaxed text-muted-foreground">{audit.receive.map((item) => <li key={item}>• {item}</li>)}</ul>
            </div>
            <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
              <p className="font-tech text-[10px] text-slate-500">OTHER DIAGNOSTICS</p>
              <div className="mt-2 flex flex-col gap-1.5 text-[12.5px]">
                <Link href="/diagnostics" className="font-semibold hover:underline">All diagnostics</Link>
                {REVENUE_AUDITS.filter((entry) => entry.slug !== audit.slug).map((entry) => (
                  <Link key={entry.slug} href={`/diagnostics/${entry.slug}`} className="hover:underline">{entry.name}</Link>
                ))}
              </div>
            </div>
          </aside>
        </div>
      </section>
    </ContentShell>
  )
}
