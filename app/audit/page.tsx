import type { Metadata } from 'next'
import { ContentShell } from '@/components/content-shell'
import { AuditClient } from '@/components/audit/audit-client'
import { BRAND } from '@/lib/offer'
import { metadataForPage } from '@/lib/seo'

export const metadata: Metadata = metadataForPage(
  `Free Agent-Ready Website Audit | ${BRAND.name}`,
  'See your website the way AI sees it. Free technical AI-readiness check with a scored report across Discovery, Data Quality, and Actionability.',
  '/audit',
)

export default function AuditPage() {
  return (
    <ContentShell>
      <AuditClient />
    </ContentShell>
  )
}
