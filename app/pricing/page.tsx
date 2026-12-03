import type { Metadata } from 'next'
import { ContentShell } from '@/components/content-shell'
import { FaqSection, FinalCta } from '@/components/home/conversion'
import { AdpPricing } from '@/components/adp-pricing'
import { BRAND, ADP_PRICING, BUILD_PRICE } from '@/lib/offer'
import { metadataForPage } from '@/lib/seo'

export const metadata: Metadata = metadataForPage(
  `Pricing | ${BRAND.name}`,
  `Document-to-Decision Infrastructure. $2,500 Company Brain Deployment, ${BUILD_PRICE} ADP Production Harness (founding cohort $5,000), $20,000-$50,000 Enterprise Private VPC. 100% owned, zero lock-in.`,
  '/pricing',
)

export default function PricingPage() {
  return (
    <ContentShell>
      <header className="page-hero !px-0 !pt-0">
        <span className="section-eyebrow">Pricing</span>
        <h1 className="mt-3">{ADP_PRICING.h2}</h1>
        <p className="mt-4 max-w-2xl text-lg text-muted-foreground">{ADP_PRICING.body}</p>
      </header>
      <AdpPricing />
      <div className="!py-12">
        <FaqSection />
      </div>
      <FinalCta />
    </ContentShell>
  )
}
