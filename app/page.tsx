import { Navbar } from '@/components/navbar'
import { Footer } from '@/components/final-cta-footer'
import { HomepageOrg } from '@/components/homepage-org'
import { SocialSection } from '@/components/bottom-sections'
import { structuredData, serializeJsonLd } from '@/lib/site-discovery'
import type { Metadata } from 'next'
import { BRAND } from '@/lib/offer'
import { metadataForPage } from '@/lib/seo'

const baseMetadata = metadataForPage(
  `Restructure your service firm for AI agents in 5 days | ${BRAND.name}`,
  BRAND.metaDescription,
)

// Only the homepage meta description changes here. Title, openGraph, twitter and
// alternates stay exactly as metadataForPage produced them.
export const metadata: Metadata = {
  ...baseMetadata,
  description: 'Restructure your service firm for AI agents in 5 days. We build headless Service Apps around your firm’s proprietary rules: your clients’ AI agents subscribe to, call, and pay for your expertise, with human sign-off on high-stakes decisions.',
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
