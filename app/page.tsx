import { Navbar } from '@/components/navbar'
import { Footer } from '@/components/final-cta-footer'
import { HomepageV2 } from '@/components/homepage-v2'
import { structuredData, serializeJsonLd } from '@/lib/site-discovery'
import type { Metadata } from 'next'
import { BRAND } from '@/lib/offer'
import { metadataForPage } from '@/lib/seo'

export const metadata: Metadata = {
  ...metadataForPage(`${BRAND.headline} | ${BRAND.name}`, BRAND.metaDescription),
}

export default function Home() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: serializeJsonLd(structuredData) }} />
      <main id="main-content" tabIndex={-1}>
        <Navbar />
        <HomepageV2 />
        <Footer />
      </main>
    </>
  )
}
