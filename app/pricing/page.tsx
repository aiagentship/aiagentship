import type { Metadata } from 'next'
import { ContentShell } from '@/components/content-shell'
import { FinalCta } from '@/components/home/conversion'
import { CompanyHarnessPricing } from '@/components/company-harness-pricing'
import { CompanyHarnessFaq } from '@/components/company-harness-faq'
import { BRAND } from '@/lib/offer'
import { metadataForPage } from '@/lib/seo'

export const metadata: Metadata = metadataForPage(`Pricing | ${BRAND.name}`, 'Forward-Deployed Integration + Managed Harness Runtime. $5,000 single workflow sprint or $12,000 to $25,000 multi-department operating system, then $500/mo including 100M orchestrated tokens with graduated volume tiers. Zero LLM provider markup.', '/pricing')

export default function PricingPage() {
  return (
    <ContentShell>
      <header className="page-hero page-hero--center !px-0 !pt-0" aria-labelledby="pricing-h"><span className="section-eyebrow">Pricing</span><h1 id="pricing-h" className="mt-3">You own the stack. We run the Harness.</h1><p className="mx-auto mt-4 max-w-3xl text-lg text-muted-foreground">Built for service firms building an agent workforce. $5,000 for a single workflow agent, $12,000 to $25,000 for a multi-agent workforce, or a custom Agent Factory from $25,000. Then $500/mo including 100M orchestrated tokens, with overage at $5 per 1M from 100M, $2.50 from 500M, and $1 above 2B. Agents are the users, so billing follows agent scope and token throughput, not human seats.</p></header>
      <CompanyHarnessPricing />
      <CompanyHarnessFaq />
      <FinalCta />
    </ContentShell>
  )
}
