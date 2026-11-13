import type { Metadata } from 'next'
import { ContentShell } from '@/components/content-shell'
import { PricingSection, FaqSection, FinalCta } from '@/components/home/conversion'
import { BRAND, PRICING } from '@/lib/offer'
import { metadataForPage } from '@/lib/seo'

export const metadata: Metadata = metadataForPage(
  `Pricing | ${BRAND.name}`,
  'Both audits are free. The AI-Native Company Brain is $2,500 one time, delivered in about two weeks, with optional monthly support after delivery.',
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
