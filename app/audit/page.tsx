import type { Metadata } from 'next'
import { ContentShell } from '@/components/content-shell'
import { AuditClient } from '@/components/audit/audit-client'
import { BRAND } from '@/lib/offer'
import { metadataForPage } from '@/lib/seo'

export const metadata: Metadata = metadataForPage(
  `Free AI-Native Website Audit | ${BRAND.name}`,
  'Score your website the way AI agents see it: discovery, data quality and actionability, plus your hosting fingerprint and priority fixes.',
  '/audit',
)

export default function AuditPage() {
  return (
    <ContentShell>
      <AuditClient />
    </ContentShell>
  )
}
