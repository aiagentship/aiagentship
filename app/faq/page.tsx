import type { Metadata } from 'next'
import { ContentShell } from '@/components/content-shell'
import { FaqSection, FinalCta } from '@/components/home/conversion'
import { BRAND } from '@/lib/offer'
import { metadataForPage } from '@/lib/seo'

export const metadata: Metadata = metadataForPage(
  `FAQ | ${BRAND.name}`,
  'Questions about the AI-Native Org Audit, the company brain and agent workforce, pricing, timelines, and guarantees.',
  '/faq',
)

export default function FaqPage() {
  return (
    <ContentShell>
      <header className="page-hero !px-0 !pt-0">
        <span className="section-eyebrow">FAQ</span>
        <h1 className="mt-3">Questions about AI-native organizations, answered.</h1>
      </header>
      <FaqSection />
      <FinalCta />
    </ContentShell>
  )
}
