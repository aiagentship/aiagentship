import type { Metadata } from 'next'
import { ContentShell } from '@/components/content-shell'
import { AuditClient } from '@/components/audit/audit-client'
import { ORG_AUDIT_SECTION, BRAND } from '@/lib/offer'
import { metadataForPage } from '@/lib/seo'

export const metadata: Metadata = metadataForPage(
  `AI-Native Org Audit | ${BRAND.name}`,
  'See what your AI-native organization would look like. Free plan for the company brain and agent workforce your business needs.',
  '/ai-native-org-audit',
)

export default function OrgAuditPage() {
  return (
    <ContentShell>
      <AuditClient section={ORG_AUDIT_SECTION} apiUrl="/api/ai-native-org-audit" />
    </ContentShell>
  )
}