import type { Metadata } from 'next'
import { ContentShell } from '@/components/content-shell'
import { AdpQuoteWidget } from '@/components/adp-quote-widget'
import { BRAND } from '@/lib/offer'
import { metadataForPage } from '@/lib/seo'

export const metadata: Metadata = metadataForPage(`60s Document Workflow Audit | ${BRAND.name}`, '60-Second Document Workflow Audit. Agentic Document Processing, human-grade visual parsing, bounding-box citations, deterministic tie-outs, and a scoped document pipeline quote.', '/audits/document-workflow')

export default function DocumentWorkflowAuditPage() {
  return (
    <ContentShell>
      <header className="page-hero !px-0 !pt-0" aria-labelledby="document-audit-h"><span className="section-eyebrow">LAYER 03 · AGENTIC DOCUMENT PROCESSING</span><h1 id="document-audit-h" className="mt-3">60s Document Workflow Audit</h1><p className="mt-5 max-w-2xl text-lg text-muted-foreground">Diagnose messy PDFs, scans, tables, invoices, data rooms, contracts, and cross-document tie-outs. Shared calculateQuote, POST /api/quote-audit, clickable bounding-box citations.</p></header>
      <section className="!py-8"><AdpQuoteWidget /></section>
    </ContentShell>
  )
}
