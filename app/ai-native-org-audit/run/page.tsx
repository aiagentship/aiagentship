import type { Metadata } from 'next'
import { ContentShell } from '@/components/content-shell'
import { OrgAuditRun } from '@/components/org-audit/org-audit-run'
import { BRAND } from '@/lib/offer'
import { metadataForPage } from '@/lib/seo'

export const metadata: Metadata = metadataForPage(
  `AI-Native Org Audit | ${BRAND.name}`,
  'Watch your AI-Native Org Audit run, check what we found, answer a few questions and get your blueprint.',
  '/ai-native-org-audit/run',
)

export default function RunPage() {
  return (
    <ContentShell>
      <OrgAuditRun />
    </ContentShell>
  )
}
