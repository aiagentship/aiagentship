import type { Metadata } from 'next'
import { ContentShell } from '@/components/content-shell'
import { FinalCta } from '@/components/home/conversion'
import { CompanyHarnessPricing } from '@/components/company-harness-pricing'
import { CompanyHarnessFaq } from '@/components/company-harness-faq'
import { PricingStageGuide } from '@/components/pricing-stage-guide'
import { BRAND } from '@/lib/offer'
import { metadataForPage } from '@/lib/seo'

export const metadata: Metadata = metadataForPage(`Pricing | ${BRAND.name}`, 'Build + Managed Runtime & FinOps. Custom infrastructure build inside your stack on your AI provider keys, then $1 per 1M tokens of agent activity with a $250/mo minimum and enterprise tiers at 1B+. Zero API markup, context caching, spend guardrails, and an Agent Observability Ledger.', '/pricing')

export default function PricingPage() {
  return (
    <ContentShell>
      <header className="page-hero page-hero--center !px-0 !pt-0" aria-labelledby="pricing-h"><span className="section-eyebrow">Pricing</span><h1 id="pricing-h" className="mt-3">Build once. Run it on your own keys, at cost.</h1><p className="mt-4 max-w-3xl text-lg text-muted-foreground">A one-time Company Brain, ADP, and 6-department Harness build inside your infrastructure. Then a managed runtime at $1 per 1M tokens of agent activity, with a $250/mo minimum, pass-through model costs at zero markup, and enterprise volume tiers at 1B+ tokens per month.</p></header>
      <CompanyHarnessPricing />
      <PricingStageGuide />
      <CompanyHarnessFaq />
      <FinalCta />
    </ContentShell>
  )
}
