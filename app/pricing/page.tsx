import type { Metadata } from 'next'
import { ContentShell } from '@/components/content-shell'
import { FaqSection, FinalCta } from '@/components/home/conversion'
import { ServicePricing } from '@/components/service-pricing'
import { BRAND, SERVICE_PRICING } from '@/lib/offer'
import { metadataForPage } from '@/lib/seo'

export const metadata: Metadata = metadataForPage(
  `Pricing | ${BRAND.name}`,
  'Service-as-software pricing. Setup from $1,500 one time. Distribution, Development, and Delivery at $750/mo per workflow. Full 3D Operating Stack at $1,500/mo. Audits are free.',
  '/pricing',
)

export default function PricingPage() {
  return (
    <ContentShell>
      <header className="page-hero !px-0 !pt-0">
        <span className="section-eyebrow">Pricing</span>
        <h1 className="mt-3">{SERVICE_PRICING.h2}</h1>
        <p className="mt-4 max-w-2xl text-lg text-muted-foreground">{SERVICE_PRICING.body}</p>
      </header>
      <ServicePricing />
      <div className="!py-12">
        <FaqSection />
      </div>
      <FinalCta />
    </ContentShell>
  )
}
