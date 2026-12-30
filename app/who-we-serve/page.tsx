import type { Metadata } from 'next'
import Link from 'next/link'
import { ContentShell } from '@/components/content-shell'
import { FeaturedVerticals } from '@/components/featured-verticals'
import { FEATURED_VERTICALS } from '@/lib/industries/featured'
import { BRAND, HIGH_VELOCITY_VERTICALS } from '@/lib/offer'
import { metadataForPage } from '@/lib/seo'

export const metadata: Metadata = metadataForPage(
  `Who We Serve | ${BRAND.name}`,
  `AI-Native Operations for document-heavy service firms: law, accounting, consulting, agencies, MSPs, regulatory compliance, recruitment and BPO. Agent-led document operations, file management and decision intelligence, deployed inside your own infrastructure.`,
  '/who-we-serve',
)

export default function WhoWeServeIndexPage() {
  return (
    <ContentShell>
      <header className="page-hero page-hero--center !px-0 !pt-0">
        <span className="section-eyebrow">Who We Serve · Document-Heavy Firms</span>
        <h1 className="mt-3">AI-Native Operations for document-heavy firms, by industry.</h1>
        <p className="mx-auto mt-6 max-w-2xl text-lg text-slate-600">
          We deploy AI-Native Operations into the internal and external operations of document-heavy service firms: agent-led document operations, file management and decision intelligence, on a Company Brain and Company Harness you own. Same operating model, configured to the documents, file conventions and approval rules of your industry.
        </p>
        <p className="mx-auto mt-4 max-w-2xl text-[15px] font-semibold text-slate-700">
          One department first, then expand along the document operations chain: intake, client document recovery, file organization, extraction, review, approval and delivery.
        </p>
        <p className="mx-auto mt-4 max-w-2xl text-[15px] text-muted-foreground">
          Built for multi-client, partner-owned firms across law, accounting and tax, consulting, agencies, IT services and MSPs, regulatory and compliance, recruitment and BPO operations. You keep the client relationship and the judgment. Agents carry the documents, files and repeatable work through human approval gates.
        </p>
        <div className="mt-6 flex flex-wrap justify-center gap-3">
          <Link href="/diagnostics/ai-native-ops" className="glass-button glass-button--primary">Audit Your Service-as-Software Potential (3 min) →</Link>
          <Link href="/workflows" className="glass-button">See document operations workflows →</Link>
        </div>
      </header>

      <section className="!py-10" aria-labelledby="high-velocity-h">
        <div className="mx-auto max-w-7xl rounded-2xl border border-slate-200 bg-white p-6 shadow-sm md:p-8">
          <span className="section-eyebrow font-tech">[ WHERE DOCUMENT OPERATIONS BREAK FIRST ]</span>
          <h2 id="high-velocity-h" className="mt-2">The document-heavy work that stalls first.</h2>
          <div className="mt-6 grid gap-4 md:grid-cols-2">
            {HIGH_VELOCITY_VERTICALS.map((vertical) => (
              <Link key={vertical.name} href={vertical.href} className="rounded-xl border border-slate-200 bg-white p-5 shadow-sm transition-colors hover:border-slate-900">
                <h3 className="text-[15px] font-semibold">{vertical.name}</h3>
                <p className="mt-2 text-[13.5px] leading-relaxed text-muted-foreground">{vertical.example}</p>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <section className="!py-16" aria-labelledby="who-we-serve-verticals">
        <h2 id="who-we-serve-verticals" className="sr-only">All {FEATURED_VERTICALS.length} focus industries</h2>
        <FeaturedVerticals />
      </section>

      <section className="!pb-16" aria-label="Next step">
        <div className="mx-auto max-w-7xl rounded-2xl border border-[#0D4A36]/25 bg-[#F7FAF8] p-6 text-center md:p-10">
          <h2 className="text-2xl font-semibold md:text-3xl">Find where your firm is on the document operations chain.</h2>
          <p className="mx-auto mt-3 max-w-2xl text-[15px] leading-relaxed text-slate-600">The free AI-Native Ops Diagnostics scores your internal and external operations, names the weaker half and points to the first AI-Native App to build.</p>
          <div className="mt-5 flex flex-wrap justify-center gap-3">
            <Link href="/diagnostics/ai-native-ops" className="glass-button glass-button--primary">Audit Your Service-as-Software Potential →</Link>
            <Link href="/workflows" className="glass-button">Browse document operations workflows</Link>
          </div>
        </div>
      </section>
    </ContentShell>
  )
}
