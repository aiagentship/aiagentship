import type { Metadata } from 'next'
import { ContentShell } from '@/components/content-shell'
import { FaqSection, FinalCta } from '@/components/home/conversion'
import { CompanyHarnessFaq } from '@/components/company-harness-faq'
import { BRAND } from '@/lib/offer'
import { metadataForPage } from '@/lib/seo'

export const metadata: Metadata = metadataForPage(`FAQ | ${BRAND.name}`, 'Service-as-Software, Forward-Deployed Architects, Domain-Trained Expert Agents, Precision RAG & Fine-Tuning, Company Brain, Company Harness, Agent Factory, Agentic Document Processing, HITL calibration, Slack & Telegram approval, and the free AI-Native Ops Diagnostics and AI-Native Website Audit. Current pricing is on the Pricing page.', '/faq')

export default function FaqPage() {
  return (
    <ContentShell>
      <header className="page-hero !px-0 !pt-0"><span className="section-eyebrow">FAQ</span><h1 className="mt-3">Questions about AI-Native Ops, Company Brain, Company Harness and Agentic Document Processing, answered.</h1><p className="mt-4 max-w-3xl text-muted-foreground">The AI-native era. 5-Day AI-Native Service Firm Sprint delivery. Forward-Deployed Architects embedded in your stack. Zero rip-and-replace. Slack &amp; Telegram HITL calibration. Free AI-Native Ops Diagnostics first. Current engagement and runtime pricing lives on the Pricing page.</p></header>
      <CompanyHarnessFaq />
      <FaqSection />
      <FinalCta />
    </ContentShell>
  )
}
