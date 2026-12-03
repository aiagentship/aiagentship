import type { Metadata } from 'next'
import { ContentShell } from '@/components/content-shell'
import { AdpQuoteWidget } from '@/components/adp-quote-widget'
import { BRAND } from '@/lib/offer'
import { metadataForPage } from '@/lib/seo'

export const metadata: Metadata = metadataForPage(
  `Document Audit | ${BRAND.name}`,
  'Get your document pipeline blueprint and fixed-price quote in 60 seconds. Pick your document types, drop in your domain, and we send the audit of how your documents flow today, plus exact monthly compute cost and a fixed-price build quote as a PDF. Under a minute, no call.',
  '/document-audit',
)

export default function DocumentAuditPage() {
  return (
    <ContentShell>
      <header className="page-hero !px-0 !pt-0">
        <span className="section-eyebrow">Document audit</span>
        <h1 className="mt-3">Get your document pipeline blueprint and fixed-price quote in 60 seconds.</h1>
        <p className="mt-6 max-w-2xl text-lg text-muted-foreground">
          Pick your document types, drop in your domain, and we send the audit of how your documents flow today, plus exact monthly compute cost and a fixed-price build quote as a PDF. Under a minute, no call.
        </p>
      </header>
      <section className="!py-8">
        <AdpQuoteWidget />
      </section>
    </ContentShell>
  )
}
