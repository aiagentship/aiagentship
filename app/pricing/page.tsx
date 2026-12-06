import type { Metadata } from 'next'
import { ContentShell } from '@/components/content-shell'
import { FinalCta } from '@/components/home/conversion'
import { CompanyHarnessPricing } from '@/components/company-harness-pricing'
import { CompanyHarnessFaq } from '@/components/company-harness-faq'
import { BRAND } from '@/lib/offer'
import { metadataForPage } from '@/lib/seo'

export const metadata: Metadata = metadataForPage(`Pricing | ${BRAND.name}`, '3-tier Company Harness value ladder: Company Brain OS / Self-Serve Kit; Done-For-You Company Brain Deployment $2,500 setup + $500/mo; Full Company Harness & Agent Factory + ADP $5,000-$50,000. Start 60s Audit to Unlock Scope.', '/pricing')

export default function PricingPage() {
  return (
    <ContentShell>
      <header className="page-hero !px-0 !pt-0" aria-labelledby="pricing-h"><span className="section-eyebrow">Pricing</span><h1 id="pricing-h" className="mt-3">Company Brain → Company Harness &amp; Agent Factory → Agentic Document Processing</h1><p className="mt-4 max-w-3xl text-lg text-muted-foreground">Tier 1 Company Brain OS / Self-Serve Kit. Tier 2 Done-For-You Company Brain Deployment. Tier 3 Full Company Harness &amp; Agent Factory + ADP. Start with one high-value workflow. Scale to a company-wide knowledge workforce.</p></header>
      <CompanyHarnessPricing />
      <CompanyHarnessFaq />
      <FinalCta />
    </ContentShell>
  )
}
