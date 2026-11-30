import type { Metadata } from 'next'
import { ContentShell } from '@/components/content-shell'
import { DocumentAuditWidget } from '@/components/document-audit-widget'
import { BRAND } from '@/lib/offer'
import { metadataForPage } from '@/lib/seo'

export const metadata: Metadata = metadataForPage(
  `Document Workflow Audit | ${BRAND.name}`,
  'Free. Route your documents from humans to harness. We read your public pages and map your document bottlenecks, then design the agentic document processing pipeline your team needs.',
  '/document-audit',
)

export default function DocumentAuditPage() {
  return (
    <ContentShell>
      <header className="page-hero !px-0 !pt-0">
        <span className="section-eyebrow">Document Workflow Audit</span>
        <h1 className="mt-3">Route Your Documents From Humans to Harness.</h1>
        <p className="mt-6 max-w-2xl text-lg text-muted-foreground">
          Free. We read your public pages, combine them with your internal document bottlenecks, and design the agentic
          document processing pipeline your team needs. No account required.
        </p>
      </header>
      <section className="!py-8">
        <DocumentAuditWidget />
      </section>
    </ContentShell>
  )
}
