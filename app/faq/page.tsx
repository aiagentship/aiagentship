import type { Metadata } from 'next'
import { ContentShell } from '@/components/content-shell'
import { FaqSection, FinalCta } from '@/components/home/conversion'
import { CompanyHarnessFaq } from '@/components/company-harness-faq'
import { BRAND } from '@/lib/offer'
import { metadataForPage } from '@/lib/seo'

export const metadata: Metadata = metadataForPage(`FAQ | ${BRAND.name}`, 'Company Brain, Company Harness, Agent Factory, Agentic Document Processing, 5-7 day delivery, forward-deployed engineering, Slack & Telegram approval, $2,500 + $500/mo pricing, separate ADP scope.', '/faq')

export default function FaqPage() {
  return (
    <ContentShell>
      <header className="page-hero !px-0 !pt-0"><span className="section-eyebrow">FAQ</span><h1 className="mt-3">Questions about Company Brain, Company Harness, and Agentic Document Processing, answered.</h1><p className="mt-4 max-w-3xl text-muted-foreground">5-7 day delivery. Forward-deployed engineering inside your stack. Zero rip-and-replace. Slack &amp; Telegram approval. Company Brain $2,500 + $500/mo; Harness and ADP scoped separately.</p></header>
      <CompanyHarnessFaq />
      <FaqSection />
      <FinalCta />
    </ContentShell>
  )
}
