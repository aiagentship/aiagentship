import type { Metadata } from 'next'
import { ContentShell } from '@/components/content-shell'
import { FaqSection, FinalCta } from '@/components/home/conversion'
import { AdpPricing } from '@/components/adp-pricing'
import { CompanyHarnessPricing } from '@/components/company-harness-pricing'
import { BRAND, ADP_PRICING, BUILD_PRICE } from '@/lib/offer'
import { metadataForPage } from '@/lib/seo'

export const metadata: Metadata = metadataForPage(
  `Pricing | ${BRAND.name}`,
  `Company Harness 3-tier ladder: $5,000 Single-Workflow / Core Department Harness, $10,000 Multi-Department Company Harness, $25,000 Private VPC / Enterprise ADP Fleet. ADP Phase 2 ${BUILD_PRICE}; https://cal.com.`,
  '/pricing',
)

export default function PricingPage() {
  return (
    <ContentShell>
      <header className="page-hero !px-0 !pt-0">
        <span className="section-eyebrow">Pricing</span>
        <h1 className="mt-3">Start with one high-value workflow. Scale to a company-wide knowledge workforce.</h1>
        <p className="mt-4 max-w-2xl text-lg text-muted-foreground">
          Company Harness infrastructure for AI Strategy Analysts: $5,000 Core Department Harness, $10,000 Multi-Department Company Harness, $25,000 Private VPC / Enterprise ADP Fleet. Phase 2 ADP and /document-audit remain intact.
        </p>
      </header>
      <CompanyHarnessPricing />
      <section className="py-12" aria-labelledby="adp-pricing-heading">
        <div className="mx-auto max-w-7xl rounded-2xl border border-slate-200 bg-white p-6 shadow-sm md:p-10">
          <span className="section-eyebrow">Phase 2 ADP Document Harnesses</span>
          <h2 id="adp-pricing-heading" className="mt-3">{ADP_PRICING.h2}</h2>
          <p className="mt-3 max-w-3xl text-muted-foreground">ADP Pricing remains available for high-volume PDF, invoice, financial tie-out, and document-reconciliation automation inside Company Harness.</p>
        </div>
        <AdpPricing />
      </section>
      <div className="!py-12">
        <FaqSection />
      </div>
      <FinalCta />
    </ContentShell>
  )
}
