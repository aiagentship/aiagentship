import type { Metadata } from 'next'
import Link from 'next/link'
import { ContentShell } from '@/components/content-shell'
import { INDUSTRIES, harnessNameFor } from '@/lib/industries'
import { BRAND } from '@/lib/offer'
import { metadataForPage } from '@/lib/seo'

export const metadata: Metadata = metadataForPage(
  `Who We Serve | ${BRAND.name}`,
  'Dedicated agentic document processing workflows for 15 industries: accounting, PE/VC, M&A, insurance, logistics, consulting, B2B sales, agencies, construction, biotech, manufacturing, automotive, defense, agritech, and natural resources.',
  '/who-we-serve',
)

export default function WhoWeServeIndexPage() {
  return (
    <ContentShell>
      <header className="page-hero !px-0 !pt-0">
        <span className="section-eyebrow">Who we serve</span>
        <h1 className="mt-3">Agentic document processing for every service firm.</h1>
        <p className="mt-6 max-w-2xl text-lg text-muted-foreground">
          Every vertical has its own documents, bottlenecks, and deliverables. Pick yours to see the exact pipeline we
          build: from intake to the final deliverable, with deterministic rules and human approval gates.
        </p>
      </header>
      <section className="!py-8">
        <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
          {INDUSTRIES.map((v) => (
            <Link key={v.slug} href={`/who-we-serve/${v.slug}`} className="glass-panel glass-interactive flex flex-col p-7">
              <h2 className="text-lg font-semibold leading-snug">{v.name}</h2>
              <p className="mt-1 text-[12px] font-medium" style={{ color: 'var(--accent-ink)' }}>{harnessNameFor(v.slug)}</p>
              <p className="mt-3 flex-1 text-[14px] leading-relaxed text-muted-foreground">{v.heroSub}</p>
              <span className="mt-4 text-[13px] font-semibold" style={{ color: 'var(--accent-ink)' }}>
                See the workflow →
              </span>
            </Link>
          ))}
        </div>
      </section>
    </ContentShell>
  )
}
