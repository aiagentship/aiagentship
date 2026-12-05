import type { Metadata } from 'next'
import Link from 'next/link'
import { ContentShell } from '@/components/content-shell'
import { INDUSTRIES, harnessNameFor } from '@/lib/industries'
import { nicheCopyFor } from '@/lib/industries/niche-copy'
import { BRAND } from '@/lib/offer'
import { metadataForPage } from '@/lib/seo'

export const metadata: Metadata = metadataForPage(
  `Who We Serve | ${BRAND.name}`,
  `Company Harness Infrastructure Deployment for ${INDUSTRIES.length} verticals. Every industry starts with one high-value AI Strategy Analyst workflow inside its Company Harness and scales to a company-wide knowledge workforce, with ADP Document Harnesses as the document-reconciliation module.`,
  '/who-we-serve',
)

export default function WhoWeServeIndexPage() {
  return (
    <ContentShell>
      <header className="page-hero !px-0 !pt-0">
        <span className="section-eyebrow">Who We Serve</span>
        <h1 className="mt-3">AI Departments, Not AI Employees, for Your Business.</h1>
        <p className="mt-6 max-w-2xl text-lg text-slate-600">
          Start with one high-value AI Strategy Analyst workflow inside your Company Harness and scale to a company-wide knowledge workforce. The Company Brain holds your rules; Skills Packs, MCP connectors, a Sandboxed Agent Computer, and approval gates turn repeatable work into reliable execution. Owned infrastructure, no lock-in.
        </p>
        <p className="mt-4 max-w-2xl text-[15px] text-muted-foreground">
          Every industry starts with one high-value workflow, then expands across departments. Add the ADP Document Harness as the document-reconciliation module for high-volume documents, evidence, and tie-outs. We research your pain, define the job, and measure outcomes instead of promising vague automation.
        </p>
      </header>
      <section className="!py-16" aria-labelledby="who-we-serve-verticals">
        <h2 id="who-we-serve-verticals" className="sr-only">All {INDUSTRIES.length} verticals</h2>
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {INDUSTRIES.map((v) => {
            const copy = nicheCopyFor(v.slug, v.name, v.harnessName ?? harnessNameFor(v.slug))
            return (
              <Link key={v.slug} href={`/who-we-serve/${v.slug}`} className="glass-panel glass-interactive flex min-w-0 flex-col rounded-2xl border border-slate-200 bg-white p-6 shadow-sm hover:border-slate-900 hover:no-underline">
                <h3 className="text-lg font-semibold leading-snug text-slate-900">{copy.title}</h3>
                <p className="mt-2 text-[12px] font-medium text-slate-600">{copy.harnessName}</p>
                <p className="mt-4 text-[11px] font-semibold uppercase tracking-wide text-slate-500">The Bottleneck</p>
                <p className="mt-1 flex-1 text-[14px] leading-relaxed text-muted-foreground">{copy.problem}</p>
                <p className="mt-4 text-[14px] font-semibold text-slate-900">{copy.outcome}</p>
                <span className="mt-4 text-[13px] font-semibold text-slate-900">See the harness →</span>
              </Link>
            )
          })}
        </div>
      </section>
    </ContentShell>
  )
}
