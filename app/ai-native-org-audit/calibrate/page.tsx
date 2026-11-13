import type { Metadata } from 'next'
import { ContentShell } from '@/components/content-shell'
import { Calibrate } from '@/components/org-audit/calibrate'
import { BRAND } from '@/lib/offer'
import { metadataForPage } from '@/lib/seo'

export const metadata: Metadata = metadataForPage(
  `Calibrate your AI-Native Org Blueprint | ${BRAND.name}`,
  'Answer three quick questions so your agent team is built for your team size, bottleneck and tool stack.',
  '/ai-native-org-audit/calibrate',
)

export default async function CalibratePage({
  searchParams,
}: {
  searchParams: Promise<{ url?: string }>
}) {
  const params = await searchParams
  return (
    <ContentShell>
      <Calibrate initialUrl={params.url} />
    </ContentShell>
  )
}
