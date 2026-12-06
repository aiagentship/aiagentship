import type { Metadata } from 'next'
import { ContentShell } from '@/components/content-shell'
import { CompanyHarnessAuditQuiz } from '@/components/company-harness-audit-quiz'
import { BRAND } from '@/lib/offer'
import { metadataForPage } from '@/lib/seo'

export const metadata: Metadata = metadataForPage(`60s Company Harness & Agent Factory Audit | ${BRAND.name}`, '60-Second Company Harness & Agent Factory Audit. Forward Deployed Operators map your first Domain-Trained Expert Agent, Company Brain sources, MCP connectors, Skills Packs, sandboxed compute, Slack & Telegram HITL gates, evaluation rubric, and deployment investment.', '/audits/company-harness')

export default async function CompanyHarnessAuditPage({ searchParams }: { searchParams: Promise<{ company?: string; url?: string; stage?: string }> }) {
  const params = await searchParams
  return (
    <ContentShell>
      <header className="page-hero !px-0 !pt-0" aria-labelledby="harness-audit-h"><span className="section-eyebrow">AGENT FACTORY HARNESS · SANDBOXED COMPUTE + SKILL.md</span><h1 id="harness-audit-h" className="mt-3">60s Company Harness &amp; Agent Factory Audit</h1><p className="mt-5 max-w-2xl text-lg text-muted-foreground">Forward Deployed Operators map your first Domain-Trained Expert Agent, Company Brain sources, Agent Factory pipeline, MCP connectors, Skills Packs, Sandboxed Agent Computer, Slack &amp; Telegram approval gate, evaluation rubric, HITL calibration loop, and deployment investment. Instant Company Harness &amp; Domain-Trained Expert Agent Blueprint delivered to your work email.</p></header>
      <section id="harness-audit" className="!py-8 scroll-mt-24"><CompanyHarnessAuditQuiz initialCompanyName={params.company ?? ''} initialWebsiteUrl={params.url ?? ''} initialOrganizationStage={params.stage ?? ''} /></section>
    </ContentShell>
  )
}
