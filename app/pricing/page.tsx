import type { Metadata } from 'next'
import { ContentShell } from '@/components/content-shell'
import { FinalCta } from '@/components/home/conversion'
import { CompanyHarnessPricing } from '@/components/company-harness-pricing'
import { CompanyHarnessFaq } from '@/components/company-harness-faq'
import { BRAND } from '@/lib/offer'
import { metadataForPage } from '@/lib/seo'

export const metadata: Metadata = metadataForPage(
  `Pricing | ${BRAND.name}`,
  'Company Harness 3-tier ladder: $5,000 Single-Workflow / Core Department Harness, $10,000 Multi-Department Company Harness, $25,000 Private VPC / Enterprise ADP Fleet. https://cal.com.',
  '/pricing',
)

export default function PricingPage() {
  return (
    <ContentShell>
      <header className="page-hero !px-0 !pt-0">
        <span className="section-eyebrow">Pricing</span>
        <h1 className="mt-3">Start with one high-value workflow. Scale to a company-wide knowledge workforce.</h1>
        <p className="mt-4 max-w-2xl text-lg text-muted-foreground">
          Company Harness infrastructure for AI Strategy Analysts: $5,000 Core Department Harness, $10,000 Multi-Department Company Harness, $25,000 Private VPC / Enterprise ADP Fleet. No ADP pricing on this page.
        </p>
      </header>
      <CompanyHarnessPricing />
      <CompanyHarnessFaq />
      <FinalCta />
    </ContentShell>
  )
}
