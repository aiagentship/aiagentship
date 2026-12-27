import type { Metadata } from 'next'
import { ContentShell } from '@/components/content-shell'
import { FinalCta } from '@/components/home/conversion'
import { CompanyHarnessPricing } from '@/components/company-harness-pricing'
import { CompanyHarnessFaq } from '@/components/company-harness-faq'
import { BRAND } from '@/lib/offer'
import { metadataForPage } from '@/lib/seo'

export const metadata: Metadata = metadataForPage(`Pricing | ${BRAND.name}`, 'Two ways to build: AI-Native Operations for one department, internal and external, $10,000 with a 2-payment plan, or an AI-Native App as an AI product, custom. Optional retainers. Start with the free AI-Native Ops Diagnostics.', '/pricing')

export default function PricingPage() {
  return (
    <ContentShell>
      <header className="page-hero page-hero--center !px-0 !pt-0" aria-labelledby="pricing-h"><span className="section-eyebrow">Pricing</span><h1 id="pricing-h" className="mt-3">Two ways to build. One is the operation, one is the app.</h1><p className="mx-auto mt-4 max-w-3xl text-lg text-muted-foreground">Build the AI-Native Operations for one department, internal and external, for $10,000 with a 2-payment plan. Or build an AI-Native App as an AI product, custom. Retainers are optional and you own the stack.</p></header>
      <CompanyHarnessPricing />
      <CompanyHarnessFaq />
      <FinalCta />
    </ContentShell>
  )
}
