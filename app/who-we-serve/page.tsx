import type { Metadata } from 'next'
import { ContentShell } from '@/components/content-shell'
import { WhoWeServeDirectory } from '@/components/who-we-serve-directory'
import { INDUSTRIES, harnessNameFor } from '@/lib/industries'
import { nicheCopyFor } from '@/lib/industries/niche-copy'
import { BRAND } from '@/lib/offer'
import { metadataForPage } from '@/lib/seo'

export const metadata: Metadata = metadataForPage(
  `Who We Serve | ${BRAND.name}`,
  `Service-as-Software delivery for ${INDUSTRIES.length} industries. Domain-tuned models plus an industry Company Brain & Harness. Every vertical starts with one high-value Expert Agent workflow and scales to a company-wide knowledge workforce, with ADP as the document-reconciliation module.`,
  '/who-we-serve',
)

export default function WhoWeServeIndexPage() {
  return (
    <ContentShell>
      <header className="page-hero !px-0 !pt-0">
        <span className="section-eyebrow">Who We Serve</span>
        <h1 className="mt-3">AI Departments, Not AI Employees, for Your Business.</h1>
        <p className="mt-6 max-w-2xl text-lg text-slate-600">
          Forward Deployed Operators start with one high-value Domain-Trained Expert Agent workflow inside your Company Harness and scale to a company-wide knowledge workforce. The Company Brain holds your domain rules; Skills Packs, MCP connectors, a Sandboxed Agent Computer, and Slack or Telegram HITL gates turn repeatable work into reliable execution. Owned infrastructure, no lock-in.
        </p>
        <p className="mt-4 max-w-2xl text-[15px] text-muted-foreground">
          Every industry starts with one high-value workflow, then expands across departments. Forward Deployed Operators deploy across Startups, Growth Businesses, and Enterprises in all {INDUSTRIES.length} verticals. Advisory, diligence, compliance, and operational firms use our stack to transition from billable hours to Service-as-Software delivery at machine speed without linear headcount. Forward Deployed Operators train the agents on your documents, edge cases, and approvals; every Slack or Telegram edit feeds the next run. Add the ADP Document Harness as the document-reconciliation module for high-volume documents, evidence, and tie-outs. We measure outcomes instead of promising vague automation.
        </p>
      </header>
      <section className="!py-16" aria-labelledby="who-we-serve-verticals">
        <h2 id="who-we-serve-verticals" className="sr-only">All {INDUSTRIES.length} industries</h2>
        <WhoWeServeDirectory />
      </section>
    </ContentShell>
  )
}
