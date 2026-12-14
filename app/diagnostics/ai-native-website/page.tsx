import type { Metadata } from 'next'
import { ContentShell } from '@/components/content-shell'
import { AuditClient } from '@/components/audit/audit-client'
import { BRAND } from '@/lib/offer'
import { metadataForPage } from '@/lib/seo'

export const metadata: Metadata = metadataForPage(
  `AI-Native Website Audit | ${BRAND.name}`,
  'Run a free AI-native website audit. We crawl your site and score discovery, data quality and actionability for AI agents, then email the full report with your hosting fingerprint and priority fixes.',
  '/diagnostics/ai-native-website',
)

export default function AiNativeWebsiteAuditPage() {
  return (
    <ContentShell>
      <AuditClient />
    </ContentShell>
  )
}
