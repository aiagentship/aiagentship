import type { Metadata } from 'next'
import { ContentShell } from '@/components/content-shell'
import { PricingSection, FaqSection, FinalCta } from '@/components/home/conversion'
import { BRAND, PRICING } from '@/lib/offer'
import { metadataForPage } from '@/lib/seo'

export const metadata: Metadata = metadataForPage(
  `Pricing | ${BRAND.name}`,
  'Start with a free Agentic Funnel Audit. Launch an Agentic Funnel Sprint from $2,500.',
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
      <div className="!py-12">
        <FaqSection />
      </div>
      <FinalCta />
    </ContentShell>
  )
}
