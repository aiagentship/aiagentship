import type { Metadata } from 'next'
import Link from 'next/link'
import { ContentShell } from '@/components/content-shell'
import { FeaturedVerticals } from '@/components/featured-verticals'
import { FEATURED_VERTICALS } from '@/lib/industries/featured'
import { BRAND, HIGH_VELOCITY_VERTICALS } from '@/lib/offer'
import { metadataForPage } from '@/lib/seo'

export const metadata: Metadata = metadataForPage(
  `Who We Serve | ${BRAND.name}`,
  `Service-as-Software delivery for ${FEATURED_VERTICALS.length} high leverage AI native service firm verticals: accounting, law, agencies, consulting, MSPs, BPOs, engineering, and recruitment. Domain tuned models plus an industry Company Brain and Harness.`,
  '/who-we-serve',
)

export default function WhoWeServeIndexPage() {
  return (
    <ContentShell>
      <header className="page-hero page-hero--center !px-0 !pt-0">
        <span className="section-eyebrow">Who We Serve</span>
        <h1 className="mt-3">AI Departments, Not AI Employees, for Your Business.</h1>
        <p className="mx-auto mt-6 max-w-2xl text-lg text-slate-600">
          Forward Deployed Operators start with one high-value Domain-Trained Expert Agent workflow inside your Company Harness and scale to a company-wide knowledge workforce. The Company Brain holds your domain rules; Skills Packs, MCP connectors, a Sandboxed Agent Computer, and Slack or Telegram HITL gates turn repeatable work into reliable execution. Owned infrastructure, no lock-in.
        </p>
        <p className="mx-auto mt-4 max-w-2xl text-[15px] text-muted-foreground">
          Professional Services Firms Building an Agent Workforce: Law, Accounting, Agencies, Consulting, and Engineering practices deploying domain-trained agents across client intake, scope protection, delivery, and billing. Start with one high-value workflow, prove it against real documents, then expand across departments without rebuilding the brain, permissions, or approval model. Every Slack or Telegram edit feeds the next run, and ADP handles the document-reconciliation work. We measure outcomes instead of promising vague automation.
        </p>
      </header>
      <section className="!py-10" aria-labelledby="high-velocity-h">
        <div className="mx-auto max-w-7xl rounded-2xl border border-slate-200 bg-white p-6 shadow-sm md:p-8">
          <span className="section-eyebrow font-tech">[ HIGH-VELOCITY VERTICALS ]</span>
          <h2 id="high-velocity-h" className="mt-2">Where the leak shows up first.</h2>
          <div className="mt-6 grid gap-4 md:grid-cols-2">
            {HIGH_VELOCITY_VERTICALS.map((vertical) => (
              <Link key={vertical.name} href={vertical.href} className="rounded-xl border border-slate-200 bg-white p-5 shadow-sm transition-colors hover:border-slate-900">
                <h3 className="text-[15px] font-semibold">{vertical.name}</h3>
                <p className="mt-2 text-[13.5px] leading-relaxed text-muted-foreground">{vertical.example}</p>
              </Link>
            ))}
          </div>
        </div>
      </section>
      <section className="!py-16" aria-labelledby="who-we-serve-verticals">
        <h2 id="who-we-serve-verticals" className="sr-only">All {FEATURED_VERTICALS.length} focus verticals</h2>
        <FeaturedVerticals />
      </section>
    </ContentShell>
  )
}
