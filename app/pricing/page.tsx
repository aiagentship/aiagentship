import type { Metadata } from 'next'
import { ContentShell } from '@/components/content-shell'
import { FinalCta } from '@/components/home/conversion'
import { CompanyHarnessPricing } from '@/components/company-harness-pricing'
import { CompanyHarnessFaq } from '@/components/company-harness-faq'
import { BRAND } from '@/lib/offer'
import { metadataForPage } from '@/lib/seo'

export const metadata: Metadata = metadataForPage(`Pricing | ${BRAND.name}`, 'Two development lifecycles: Service Apps for AI Agents ($10,000, founding offer 50% off for the first 10 clients) or Full AI-Native Apps, custom. Start with the free Service-as-Software Readiness Audit.', '/pricing')

export default function PricingPage() {
  return (
    <ContentShell>
      <header className="page-hero page-hero--center !px-0 !pt-0" aria-labelledby="pricing-h"><span className="section-eyebrow">Pricing</span><h1 id="pricing-h" className="mt-3">Two development lifecycles. One Service App, or the full AI-Native App.</h1><p className="mx-auto mt-4 max-w-3xl text-lg text-muted-foreground">Track 1 ships one Service App in a 5-Day Service App Sprint for $10,000 — and the first 10 clients get 50% off ($5,000) in exchange for a case study. Track 2 builds the complete AI-Native App, custom. You own the stack either way.</p></header>
      <CompanyHarnessPricing />
      <CompanyHarnessFaq />
      <FinalCta />
    </ContentShell>
  )
}
