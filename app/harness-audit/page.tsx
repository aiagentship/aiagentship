import type { Metadata } from 'next'
import { ContentShell } from '@/components/content-shell'
import { CompanyHarnessAuditQuiz } from '@/components/company-harness-audit-quiz'
import { BRAND } from '@/lib/offer'
import { metadataForPage } from '@/lib/seo'

export const metadata: Metadata = metadataForPage(
  `60-Second Company Harness Audit | ${BRAND.name}`,
  'Generate your custom Company Harness & Domain-Trained Expert Agent Blueprint, Agent Readiness Score, reclaimed-hours estimate, MCP stack mapping, Skills Packs, Sandboxed Agent Computer spec, evaluation rubric, and fixed two-week deployment quote.',
  '/harness-audit',
)

export default function HarnessAuditPage() {
  return (
    <ContentShell>
      <header className="page-hero !px-0 !pt-0">
        <span className="section-eyebrow">Company Harness Infrastructure Deployment</span>
        <h1 className="mt-3">Take the 60s Company Harness Audit</h1>
        <p className="mt-6 max-w-2xl text-lg text-muted-foreground">
          Build your governed Company Harness inside your stack in two weeks. We map your Company Brain, Skills Packs, MCP Tool Mesh, Sandboxed Agent Computer, one-click approval gates, your first Domain-Trained Expert Agent role, and its evaluation rubric.
        </p>
      </header>
      <section id="harness-audit" className="!py-8 scroll-mt-24">
        <CompanyHarnessAuditQuiz />
      </section>
    </ContentShell>
  )
}
