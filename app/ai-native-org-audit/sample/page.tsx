import type { Metadata } from 'next'
import { ContentShell } from '@/components/content-shell'
import { OrgAuditResult } from '@/components/org-audit/org-audit-result'
import { SAMPLE_PAYLOAD } from '@/lib/org-audit/sample-payload'
import { BRAND } from '@/lib/offer'
import { metadataForPage } from '@/lib/seo'

// Static, read-only example blueprint: no data is fetched and nothing can be
// submitted from this page.
export const dynamic = 'force-static'

export const metadata: Metadata = metadataForPage(
  `Sample AI-Native Org Blueprint | ${BRAND.name}`,
  'A sample AI-Native Org Audit blueprint for a fictional company: readiness scores, workflow map, Company Brain map, department map, agent team with skills and suggested tools, and a 14-day roadmap.',
  '/ai-native-org-audit/sample',
)

export default function SampleBlueprintPage() {
  return (
    <ContentShell>
      <OrgAuditResult initial={SAMPLE_PAYLOAD} sample />
    </ContentShell>
  )
}
