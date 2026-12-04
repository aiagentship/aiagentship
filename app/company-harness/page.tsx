import type { Metadata } from 'next'
import Link from 'next/link'
import { ContentShell } from '@/components/content-shell'
import { CompanyHarnessSections } from '@/components/company-harness-sections'
import { BOOKING_URL, BRAND } from '@/lib/offer'
import { metadataForPage } from '@/lib/seo'

export const metadata: Metadata = metadataForPage(
  `Company Harness | ${BRAND.name}`,
  'Company Harness is a new company operating system where AI agents run. Owned Company Brain, Skills Packs, MCP Tool Mesh, Sandboxed Agent Computer, and human approval gates.',
  '/company-harness',
)

export default function CompanyHarnessPage() {
  return (
    <ContentShell>
      <header className="page-hero !px-0 !pt-0">
        <span className="section-eyebrow">Company Harness</span>
        <h1 className="mt-3 max-w-4xl">A Company Operating System Where AI Agents Run.</h1>
        <p className="mt-6 max-w-3xl text-lg text-slate-600">
          Company Harness turns scattered knowledge, tools, rules, and work into an owned operating layer. Long-running agents read company memory, follow repeatable skills, act through governed tools, execute in a dedicated runtime, and pause for approval on high-stakes actions.
        </p>
        <div className="mt-7 flex flex-wrap gap-3">
          <Link href="/harness-audit" className="glass-button glass-button--primary">Take the 60s Company Harness Audit</Link>
          <Link href={BOOKING_URL} className="glass-button">Book 15-Min Call</Link>
        </div>
      </header>

      <section className="!py-16">
        <div className="mx-auto max-w-4xl space-y-6">
          <div className="glass-panel p-7">
            <h2>What we mean by Company Harness</h2>
            <p className="mt-4 text-muted-foreground">
              Company Harness is not another chatbot and not a personal AI habit. It is infrastructure deployed inside your stack. It preserves your context, applies your rules, exposes safe tools, runs long-running work asynchronously, and keeps mandatory human approval on external or high-stakes actions.
            </p>
          </div>
          <div className="glass-panel p-7">
            <h2>What changes operationally</h2>
            <p className="mt-4 text-muted-foreground">
              Manual prompting becomes reusable operating instructions. Pasted context becomes persistent Company Brain memory. Scattered SaaS clicks become governed MCP tools. One-off chats become scheduled, auditable execution. Personal AI usage becomes owned infrastructure that compounds across teams.
            </p>
          </div>
          <div className="glass-panel p-7">
            <h2>ADP Document Harness fits inside</h2>
            <p className="mt-4 text-muted-foreground">
              The specialized document-reconciliation module lives inside Company Harness. It extracts, cross-checks, and proves complex documents with clickable bounding-box evidence. Start with a 7-day Company Harness deployment, then add the 14-day Agentic Document Processing module for high-volume PDFs and financial reconciliation.
            </p>
          </div>
        </div>
      </section>

      <CompanyHarnessSections />
    </ContentShell>
  )
}
