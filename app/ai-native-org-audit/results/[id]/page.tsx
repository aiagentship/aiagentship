import type { Metadata } from 'next'
import { notFound } from 'next/navigation'
import { ContentShell } from '@/components/content-shell'
import { OrgAuditResult } from '@/components/org-audit/org-audit-result'
import { resultPayload } from '@/lib/org-audit/serialize'
import { BRAND } from '@/lib/offer'
import { metadataForPage } from '@/lib/seo'

export const runtime = 'nodejs'
export const dynamic = 'force-dynamic'

type Props = { params: Promise<{ id: string }> }

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { id } = await params
  const payload = await resultPayload(id)
  if (!payload) return metadataForPage(`AI-Native Org Blueprint | ${BRAND.name}`, 'Result not found.', '/ai-native-org-audit')
  return metadataForPage(
    `AI-Native Org Blueprint: ${payload.domain} | ${BRAND.name}`,
    `Readiness scores, workflow map, Company Brain map and a designed agent team for ${payload.domain}.`,
    `/ai-native-org-audit/results/${payload.resultId}`,
  )
}

export default async function OrgAuditResultPage({ params }: Props) {
  const { id } = await params
  const payload = await resultPayload(id)
  if (!payload) notFound()

  return (
    <ContentShell>
      <OrgAuditResult initial={payload} />
    </ContentShell>
  )
}
