import type { Metadata } from 'next'
import { ContentShell } from '@/components/content-shell'
import { TokenCostEstimatorClient } from '@/components/ai-cost-estimator/estimator-client'
import { BRAND } from '@/lib/offer'
import { metadataForPage } from '@/lib/seo'

export const metadata: Metadata = metadataForPage(
  `Free AI Cost Estimator | ${BRAND.name}`,
  'Compare what your monthly workload costs across LLMs, add tooling, and see the break-even against the human hours it replaces. Free, no sign-up.',
  '/ai-cost-estimator',
)

export default function TokenCostEstimatorPage() {
  return (
    <ContentShell>
      <TokenCostEstimatorClient />
    </ContentShell>
  )
}
