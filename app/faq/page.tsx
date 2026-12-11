import type { Metadata } from 'next'
import { ContentShell } from '@/components/content-shell'
import { FaqSection, FinalCta } from '@/components/home/conversion'
import { CompanyHarnessFaq } from '@/components/company-harness-faq'
import { BRAND } from '@/lib/offer'
import { metadataForPage } from '@/lib/seo'

export const metadata: Metadata = metadataForPage(`FAQ | ${BRAND.name}`, 'Service-as-Software, Forward Deployed Operators, Domain-Trained Expert Agents, Precision RAG & Fine-Tuning, Company Brain, Company Harness, Agent Factory, Agentic Document Processing, HITL calibration, two weeks delivery, Slack & Telegram approval, free diagnostics, then Recovery Map $10,000 or Capacity Map $7,500 (both credited), Sprints and Pilots from $25,000, Desks from $7,500/mo, plus $500/mo managed runtime, separate ADP scope.', '/faq')

export default function FaqPage() {
  return (
    <ContentShell>
      <header className="page-hero !px-0 !pt-0"><span className="section-eyebrow">FAQ</span><h1 className="mt-3">Questions about Company Brain, Company Harness, and Agentic Document Processing, answered.</h1><p className="mt-4 max-w-3xl text-muted-foreground">The AI Workforce Era. Two weeks delivery. Forward Deployed Operators embedded in your stack. Zero rip-and-replace. Slack &amp; Telegram HITL calibration. Free 60-second diagnostics. Then Recovery Map $10,000 or Capacity Map $7,500 (both credited), Recovery Sprint or Delivery Pilot from $25,000, Desks from $7,500/mo, plus $500/mo managed runtime with 100M tokens included; ADP scoped separately.</p></header>
      <CompanyHarnessFaq />
      <FaqSection />
      <FinalCta />
    </ContentShell>
  )
}
