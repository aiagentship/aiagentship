import type { Metadata } from 'next'
import { ContentShell } from '@/components/content-shell'
import { FinalCta } from '@/components/home/conversion'
import { CompanyHarnessPricing } from '@/components/company-harness-pricing'
import { CompanyHarnessFaq } from '@/components/company-harness-faq'
import { BRAND } from '@/lib/offer'
import { metadataForPage } from '@/lib/seo'

export const metadata: Metadata = metadataForPage(`Pricing | ${BRAND.name}`, 'Company Brain $2,500 one-time + $500/mo FinOps, Sync & Governance Retainer. Company Harness & Agent Factory Custom Scope. Agentic Document Processing / ADP Custom Volume / Pipeline Scope. 8-layer Harness. Slack & Telegram.', '/pricing')

export default function PricingPage() {
  return (
    <ContentShell>
      <header className="page-hero !px-0 !pt-0" aria-labelledby="pricing-h"><span className="section-eyebrow">Pricing</span><h1 id="pricing-h" className="mt-3">Company Brain · Company Harness · Agentic Document Processing</h1><p className="mt-4 max-w-3xl text-lg text-muted-foreground">Three clean offers. Company Brain anchored at $2,500 + $500/mo. Company Harness & Agent Factory scoped separately. Agentic Document Processing / ADP scoped separately. No bundled SaaS tier.</p></header>
      <CompanyHarnessPricing />
      <CompanyHarnessFaq />
      <FinalCta />
    </ContentShell>
  )
}
