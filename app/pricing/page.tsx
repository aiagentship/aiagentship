import type { Metadata } from 'next'
import { ContentShell } from '@/components/content-shell'
import { FinalCta } from '@/components/home/conversion'
import { CompanyHarnessPricing } from '@/components/company-harness-pricing'
import { CompanyHarnessFaq } from '@/components/company-harness-faq'
import { PricingStageGuide } from '@/components/pricing-stage-guide'
import { BRAND } from '@/lib/offer'
import { metadataForPage } from '@/lib/seo'

export const metadata: Metadata = metadataForPage(`Pricing | ${BRAND.name}`, 'Forward Deployed Operators. Service-as-Software delivery. Company Brain $2,500 one-time + optional $500/mo FinOps Care. 8-Layer Company Harness & Agent Factory with Precision RAG & Fine-Tuning, custom scope. Agentic Document Processing custom volume scope. Slack & Telegram HITL. Custom deployment into your infrastructure.', '/pricing')

export default function PricingPage() {
  return (
    <ContentShell>
      <header className="page-hero !px-0 !pt-0" aria-labelledby="pricing-h"><span className="section-eyebrow">Pricing</span><h1 id="pricing-h" className="mt-3">Company Brain · Company Harness · Agentic Document Processing</h1><p className="mt-4 max-w-3xl text-lg text-muted-foreground">Every engagement is a custom deployment into your infrastructure, not a self-serve subscription. The foundation for Service-as-Software delivery or an AI-Native service company. Company Brain at $2,500 + optional $500/mo FinOps Care. Company Harness & Agent Factory and Agentic Document Processing are scoped separately. Precision RAG is included in every Company Brain; fine-tuning is layered in only where evaluation proves it pays.</p></header>
      <CompanyHarnessPricing />
      <PricingStageGuide />
      <CompanyHarnessFaq />
      <FinalCta />
    </ContentShell>
  )
}
