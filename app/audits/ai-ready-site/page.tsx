import type { Metadata } from 'next'
import { ContentShell } from '@/components/content-shell'
import { AuditClient } from '@/components/audit/audit-client'
import { BRAND } from '@/lib/offer'
import { metadataForPage } from '@/lib/seo'

export const metadata: Metadata = metadataForPage(`AI-Ready Site Audit | ${BRAND.name}`, 'See your website the way AI sees it. Free technical AI-readiness check with scored discovery, data quality, and actionability.', '/audits/ai-ready-site')

export default function AiReadySiteAuditPage() {
  return <ContentShell><AuditClient /></ContentShell>
}
