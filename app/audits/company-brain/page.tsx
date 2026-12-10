import type { Metadata } from 'next'
import { ContentShell } from '@/components/content-shell'
import { CompanyBrainAuditQuiz } from '@/components/company-brain-audit-quiz'
import { BRAND } from '@/lib/offer'
import { metadataForPage } from '@/lib/seo'

export const metadata: Metadata = metadataForPage(`60s Company Brain Audit | ${BRAND.name}`, '60-Second Company Brain Audit. Map knowledge silos, priority connectors, permissions, two weeks rollout, Company Brain Readiness Score, Generate Full Scope & Quote.', '/audits/company-brain')

export default async function CompanyBrainAuditPage({ searchParams }: { searchParams: Promise<{ company?: string; url?: string }> }) {
  const params = await searchParams
  return (
    <ContentShell>
      <header className="page-hero !px-0 !pt-0" aria-labelledby="brain-audit-h"><span className="section-eyebrow">COMPANY BRAIN · SHARED KNOWLEDGE FOR EVERY AGENT</span><h1 id="brain-audit-h" className="mt-3">60s Company Brain Audit</h1><p className="mt-5 max-w-2xl text-lg text-muted-foreground">Stop letting generic AI guess. Map your Company Brain in 60 seconds. Diagnose your knowledge silos, identify which sources every agent needs first, and generate a two weeks deployment blueprint.</p></header>
      <section className="!py-8 scroll-mt-24"><CompanyBrainAuditQuiz initialCompanyName={params.company ?? ''} initialWebsiteUrl={params.url ?? ''} /></section>
    </ContentShell>
  )
}
