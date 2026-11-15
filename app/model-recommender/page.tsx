import type { Metadata } from 'next'
import { ContentShell } from '@/components/content-shell'
import { ModelRecommenderClient } from '@/components/model-recommender/recommender-client'
import { BRAND } from '@/lib/offer'
import { metadataForPage } from '@/lib/seo'

export const metadata: Metadata = metadataForPage(
  `Free AI Model Recommender | ${BRAND.name}`,
  'Set your priorities for intelligence, speed, cost and context and get a ranked list of the best AI models for your use case. Powered by Artificial Analysis-style benchmarks. Free, no sign-up.',
  '/model-recommender',
)

export default function ModelRecommenderPage() {
  return (
    <ContentShell>
      <ModelRecommenderClient />
    </ContentShell>
  )
}
