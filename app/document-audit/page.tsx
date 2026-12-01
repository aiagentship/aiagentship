import type { Metadata } from 'next'
import { ContentShell } from '@/components/content-shell'
import { AdpQuoteWidget } from '@/components/adp-quote-widget'
import { BRAND } from '@/lib/offer'
import { metadataForPage } from '@/lib/seo'

export const metadata: Metadata = metadataForPage(
  `ADP Workflow Blueprint & Infrastructure Cost Estimator | ${BRAND.name}`,
  'Get your custom document pipeline blueprint and infrastructure cost quote. Enter your domain, stack, and monthly document volume. Our ADP harness maps your bottleneck and emails a fixed-price build quote after human review.',
  '/document-audit',
)

export default function DocumentAuditPage() {
  return (
    <ContentShell>
      <header className="page-hero !px-0 !pt-0">
        <span className="section-eyebrow">ADP Workflow Blueprint & Infrastructure Cost Estimator</span>
        <h1 className="mt-3">Get Your Custom Document Pipeline Blueprint &amp; Infrastructure Cost Quote (PDF).</h1>
        <p className="mt-6 max-w-2xl text-lg text-muted-foreground">
          Enter your domain, stack, and monthly document volume. Our own ADP harness will map your bottleneck, calculate
          your exact monthly AI compute running cost, and email a fixed-price build quote after human review.
        </p>
      </header>
      <section className="!py-8">
        <AdpQuoteWidget />
      </section>
    </ContentShell>
  )
}
