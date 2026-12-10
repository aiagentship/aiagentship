import type { Metadata } from 'next'
import { ContentShell } from '@/components/content-shell'
import { FinalCta } from '@/components/home/conversion'
import { CompanyHarnessPricing } from '@/components/company-harness-pricing'
import { CompanyHarnessFaq } from '@/components/company-harness-faq'
import { BRAND } from '@/lib/offer'
import { metadataForPage } from '@/lib/seo'

export const metadata: Metadata = metadataForPage(`Pricing | ${BRAND.name}`, 'Free diagnostics, then two offer lines: RECOVER revenue leakage (Recovery Map, Sprint, Desk) or DELIVER agent-led departments (Capacity Map, Pilot, Desk). Harness Runtime $500/mo including 100M orchestrated tokens. Zero LLM provider markup.', '/pricing')

export default function PricingPage() {
  return (
    <ContentShell>
      <header className="page-hero page-hero--center !px-0 !pt-0" aria-labelledby="pricing-h"><span className="section-eyebrow">Pricing</span><h1 id="pricing-h" className="mt-3">Recover what you earned. Deliver more without hiring.</h1><p className="mx-auto mt-4 max-w-3xl text-lg text-muted-foreground">Two ways to put agents to work: RECOVER your billable-hour leakage, or DELIVER a department at software speed. Every engagement starts with a free 60-second diagnostic, runs on one governed Company Brain, and leaves you owning the stack.</p></header>
      <CompanyHarnessPricing />
      <CompanyHarnessFaq />
      <FinalCta />
    </ContentShell>
  )
}
