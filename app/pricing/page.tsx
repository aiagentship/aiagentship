import type { Metadata } from 'next'
import { ContentShell } from '@/components/content-shell'
import { PricingSection, FaqSection, FinalCta } from '@/components/home/conversion'
import { ServicePricing } from '@/components/service-pricing'
import { BRAND, PRICING } from '@/lib/offer'
import { metadataForPage } from '@/lib/seo'

export const metadata: Metadata = metadataForPage(
  `Pricing | ${BRAND.name}`,
  'Both audits are free. The AI-Native Org Foundation Build is $2,500 one time, delivered in 14 days. Enterprise rollouts start at $25,000, and the Agent Workforce Kit is $350 for teams that build their own.',
  '/pricing',
)

export default function PricingPage() {
  return (
    <ContentShell>
      <header className="page-hero !px-0 !pt-0">
        <span className="section-eyebrow">Pricing</span>
        <h1 className="mt-3">{PRICING.h2}</h1>
      </header>
      <PricingSection />
      <ServicePricing />
      <div className="!py-12">
        <FaqSection />
      </div>
      <FinalCta />
    </ContentShell>
  )
}
