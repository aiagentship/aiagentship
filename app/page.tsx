import { Navbar } from "@/components/navbar"
import { Footer } from "@/components/final-cta-footer"
import { HomepageRefresh } from "@/components/homepage-refresh"
import { structuredData, serializeJsonLd } from "@/lib/site-discovery"


export default function Home() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: serializeJsonLd(structuredData) }} />
      <main id="main-content" tabIndex={-1}>
      <Navbar />
      <HomepageRefresh />
      <Footer />
      </main>
    </>
  )
}
