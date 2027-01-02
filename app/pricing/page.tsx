import type { Metadata } from 'next'
import { ContentShell } from '@/components/content-shell'
import { FinalCta } from '@/components/home/conversion'
import { CompanyHarnessPricing } from '@/components/company-harness-pricing'
import { CompanyHarnessFaq } from '@/components/company-harness-faq'
import { BRAND } from '@/lib/offer'
import { metadataForPage } from '@/lib/seo'

export const metadata: Metadata = metadataForPage(
  `Pricing | ${BRAND.name}`,
  'Restructure your service firm for AI agents in 5 days. 5-Day AI-Native Service Firm Sprint: $25,000 standard, $12,500 Founding Firm rate (50% off, first 10 firms, January 2027). Full AI-Native Firm from $50,000. Agentship Intel & Builder Engine $250/month via Whop. Start with the free Service-as-Software Readiness Audit.',
  '/pricing',
)

export default function PricingPage() {
  return (
    <ContentShell>
      <header className="page-hero page-hero--center !px-0 !pt-0" aria-labelledby="pricing-h">
        <span className="section-eyebrow">Pricing</span>
        <h1 id="pricing-h" className="mt-3">Restructure your service firm for AI agents in 5 days.</h1>
        <p className="mx-auto mt-4 max-w-3xl text-lg text-muted-foreground">Productize your service as Agent Apps. The 5-Day AI-Native Service Firm Sprint is $25,000 standard, and the first 10 firms in the Q1 2027 Founding Firm cohort get 50% off ($12,500). Track 2 builds the Full AI-Native Firm from $50,000. DIY builders start with Agentship Intel at $250/month via Whop. You own the stack either way.</p>
      </header>
      <CompanyHarnessPricing showHeading={false} />
      <CompanyHarnessFaq />
      <FinalCta />
    </ContentShell>
  )
}
