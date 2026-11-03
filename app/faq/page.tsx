import type { Metadata } from 'next'
import { ContentShell } from '@/components/content-shell'
import { FaqSection, FinalCta } from '@/components/home/conversion'
import { BRAND } from '@/lib/offer'
import { metadataForPage } from '@/lib/seo'

export const metadata: Metadata = metadataForPage(
  `FAQ | ${BRAND.name}`,
  'Questions about Agentic Funnels, AI-native websites, AEO, llms.txt, MCP, WebMCP, pricing, and timelines.',
  '/faq',
)

export default function FaqPage() {
  return (
    <ContentShell>
      <header className="page-hero !px-0 !pt-0">
        <span className="section-eyebrow">FAQ</span>
        <h1 className="mt-3">Questions about Agentic Funnels, answered.</h1>
      </header>
      <FaqSection />
      <FinalCta />
    </ContentShell>
  )
}
