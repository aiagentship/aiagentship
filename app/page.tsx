import { Navbar } from '@/components/navbar'
import { Footer } from '@/components/final-cta-footer'
import { HomepageOrg } from '@/components/homepage-org'
import { SocialSection } from '@/components/bottom-sections'
import { structuredData, serializeJsonLd } from '@/lib/site-discovery'
import type { Metadata } from 'next'
import { BRAND } from '@/lib/offer'
import { metadataForPage } from '@/lib/seo'

export const metadata: Metadata = {
  ...metadataForPage(
    `AI-native operating systems for service firms | ${BRAND.name}`,
    BRAND.metaDescription,
  ),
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
