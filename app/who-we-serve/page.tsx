import type { Metadata } from 'next'
import Link from 'next/link'
import { ContentShell } from '@/components/content-shell'
import { INDUSTRIES, harnessNameFor } from '@/lib/industries'
import { nicheCopyFor } from '@/lib/industries/niche-copy'
import { BRAND } from '@/lib/offer'
import { metadataForPage } from '@/lib/seo'

export const metadata: Metadata = metadataForPage(
  `Who We Serve | ${BRAND.name}`,
  `Company Harness Infrastructure Deployment for ${INDUSTRIES.length} verticals. AI Strategy Analysts with precise pain mapping, owned infrastructure, role-specific evaluation, one-click approval gates, and no lock-in.`,
  '/who-we-serve',
)

export default function WhoWeServeIndexPage() {
  return (
    <ContentShell>
      <header className="page-hero !px-0 !pt-0">
        <span className="section-eyebrow">Who We Serve</span>
        <h1 className="mt-3">AI Departments, Not AI Employees, for Your Business.</h1>
        <p className="mt-6 max-w-2xl text-lg text-slate-600">
          We deploy a governed Company Harness inside your existing stack. The Company Brain holds your rules; Skills Packs, MCP connectors, a Sandboxed Agent Computer, and one-click approval gates turn repetitive work into reliable execution. Owned infrastructure, no lock-in.
        </p>
        <p className="mt-4 max-w-2xl text-[15px] text-muted-foreground">
          Every department can run an AI Strategy Analyst: a role-specific agent with a clear job, cited evidence standards, numeric checks, approval thresholds, handoffs, and a cost-per-completed-task metric. We research your pain, define the job, and measure outcomes instead of promising vague automation.
        </p>
      </header>
      <section className="!py-16">
        <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
          {INDUSTRIES.map((v) => {
            const copy = nicheCopyFor(v.slug, v.name, v.harnessName ?? harnessNameFor(v.slug))
            return (
              <Link key={v.slug} href={`/who-we-serve/${v.slug}`} className="glass-panel glass-interactive flex flex-col p-7">
                <h2 className="text-lg font-semibold leading-snug">{copy.title}</h2>
                <p className="mt-1 text-[12px] font-medium" style={{ color: 'var(--accent-ink)' }}>{copy.harnessName}</p>
                <p className="mt-4 text-[11px] font-semibold uppercase tracking-wide text-slate-500">The Bottleneck</p>
                <p className="mt-1 flex-1 text-[14px] leading-relaxed text-muted-foreground">{copy.problem}</p>
                <p className="mt-4 text-[14px] font-semibold">{copy.outcome}</p>
                <span className="mt-4 text-[13px] font-semibold" style={{ color: 'var(--accent-ink)' }}>See the harness →</span>
              </Link>
            )
          })}
        </div>
      </section>
    </ContentShell>
  )
}
