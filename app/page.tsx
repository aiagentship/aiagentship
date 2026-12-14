import { Navbar } from '@/components/navbar'
import { Footer } from '@/components/final-cta-footer'
import { HomepageOrg } from '@/components/homepage-org'
import { SocialSection } from '@/components/bottom-sections'
import { structuredData, serializeJsonLd } from '@/lib/site-discovery'
import type { Metadata } from 'next'
import { BRAND } from '@/lib/offer'
import { metadataForPage } from '@/lib/seo'

const baseMetadata = metadataForPage(
  `AI-native delivery operations for service firms | ${BRAND.name}`,
  BRAND.metaDescription,
)

// Only the homepage meta description changes here. Title, openGraph, twitter and
// alternates stay exactly as metadataForPage produced them.
export const metadata: Metadata = {
  ...baseMetadata,
  description: 'Scale project delivery without scaling headcount. AI-native delivery operations, installed inside your firm in weeks.',
}

export default function Home() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: serializeJsonLd(structuredData) }} />
      <Navbar />
      <HomepageOrg />
      <SocialSection />
      <Footer />
    </>
  )
}
