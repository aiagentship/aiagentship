import type { Metadata } from 'next'
import Link from 'next/link'
import { notFound } from 'next/navigation'
import { ContentShell } from '@/components/content-shell'
import { AdpQuoteWidget } from '@/components/adp-quote-widget'
import { INDUSTRIES, getIndustry } from '@/lib/industries'
import { BRAND, CTAS } from '@/lib/offer'
import { metadataForPage } from '@/lib/seo'

type Props = { params: Promise<{ slug: string }> }

export const dynamicParams = false
export const generateStaticParams = async () => INDUSTRIES.map((v) => ({ slug: v.slug }))

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params
  const v = getIndustry(slug)
  if (!v) return {}
  return metadataForPage(
    `${v.name}: Agentic Document Processing | ${BRAND.name}`,
    `${v.heroSub} See the end-to-end document workflow, the 3 discrepancies our harness catches, and the audit widget.`,
    `/industries/${v.slug}`,
  )
}

export default async function IndustryPage({ params }: Props) {
  const { slug } = await params
  const v = getIndustry(slug)
  if (!v) notFound()

  return (
    <ContentShell>
      <nav aria-label="Breadcrumb" className="flex flex-wrap items-center gap-2 text-[13px] text-text-dim">
        <Link href="/" className="hover:text-foreground">Home</Link>
        <span aria-hidden="true">/</span>
        <Link href="/industries" className="hover:text-foreground">Who We Serve</Link>
        <span aria-hidden="true">/</span>
        <span>{v.name}</span>
      </nav>

      <header className="page-hero !px-0 !pt-6">
        <span className="glass-chip glass-chip--accent">Agentic Document Processing</span>
        <h1 className="mt-4">Route Your {v.name} From Humans to Harness.</h1>
        <p className="mt-3 max-w-3xl text-lg" style={{ color: 'var(--accent-ink)' }}>
          {v.heroSub}
        </p>
      </header>

      <section className="!py-8" aria-labelledby="business-h">
        <h2 id="business-h">Business Model &amp; Key Document Activity</h2>
        <p className="mt-2 text-[14px] text-text-dim">Where the decision chain breaks between file arrival and final sign-off.</p>
        <div className="mt-6 grid gap-6 md:grid-cols-2">
          <div className="glass-panel p-6">
            <h3 className="text-base font-semibold">The Revenue Engine</h3>
            <p className="mt-3 text-[14.5px] leading-relaxed text-muted-foreground">{v.revenueEngine}</p>
          </div>
          <div className="glass-panel p-6">
            <h3 className="text-base font-semibold">High-Volume Document Activities</h3>
            <ul className="mt-3 space-y-2">
              {v.keyActivities.map((a, i) => (
                <li key={i} className="text-[14.5px] leading-relaxed text-muted-foreground">• {a}</li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      <section className="!py-8" aria-labelledby="transform-h">
        <h2 id="transform-h">From manual to agentic: what changes for {v.name.toLowerCase()}</h2>
        <div className="mt-6 grid gap-4 md:grid-cols-3">
          {[
            { t: 'Before', b: 'Senior people doing junior extraction work. Approvals chased through email. Fatigue errors on the two-hundredth document of the week.' },
            { t: 'After', b: 'Agents triage, extract, and validate. Humans review exceptions and sign off. Turnaround compressed from days to minutes.' },
            { t: 'Outcome', b: 'Service delivery that scales like software, not like payroll. Higher margins, faster close, happier clients.' },
          ].map((item) => (
            <div key={item.t} className="glass-panel p-6">
              <h3 className="text-base font-semibold">{item.t}</h3>
              <p className="mt-2 text-[14.5px] leading-relaxed text-muted-foreground">{item.b}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="!py-8" aria-labelledby="workflow-h">
        <h2 id="workflow-h">End-to-end document workflow architecture</h2>
        <ol className="mt-6 grid gap-4 md:grid-cols-2 lg:grid-cols-4">
          {[
            { label: '01. Input files', text: v.workflow.input },
            { label: '02. Multi-model vision extraction', text: v.workflow.extraction },
            { label: '03. Deterministic cross-document validation', text: v.workflow.validation },
            { label: '04. Human approval gate and final deliverable', text: v.workflow.output },
          ].map((s) => (
            <li key={s.label} className="glass-panel p-5">
              <p className="text-[12px] font-semibold" style={{ color: 'var(--accent-ink)' }}>{s.label}</p>
              <p className="mt-2 text-[13.5px] leading-relaxed text-muted-foreground">{s.text}</p>
            </li>
          ))}
        </ol>
      </section>

      <section className="!py-8" aria-labelledby="catch-h">
        <h2 id="catch-h">3 discrepancies our harness catches that tired humans miss</h2>
        <ul className="mt-4 space-y-2">
          {v.discrepancies.map((c, i) => (
            <li key={i} className="deliverable">
              <span className="deliverable-check" aria-hidden="true">
                <svg width="12" height="12" viewBox="0 0 12 12" fill="none"><path d="M2.5 6.5l2.5 2.5 4.5-5" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" /></svg>
              </span>
              <span className="text-[14.5px] leading-relaxed">{c}</span>
            </li>
          ))}
        </ul>
      </section>

      <section className="!py-8" aria-labelledby="audit-h">
        <h2 id="audit-h">Run the document workflow audit on your firm</h2>
        <AdpQuoteWidget />
      </section>

      <section className="!py-8" aria-labelledby="faq-h">
        <h2 id="faq-h">Frequently asked questions</h2>
        <div className="mt-5 space-y-3">
          {v.faqs.map((faq) => (
            <details key={faq.q} className="glass-panel glass-faq-item">
              <summary className="flex w-full cursor-pointer list-none items-center justify-between gap-4 px-5 py-4 text-[15.5px] font-semibold">
                {faq.q}
                <span aria-hidden="true" className="text-text-dim">+</span>
              </summary>
              <div className="px-5 pb-5 text-[15px] leading-relaxed text-muted-foreground">{faq.a}</div>
            </details>
          ))}
        </div>
      </section>

      <section className="!pt-6">
        <div className="glass-panel glass-strong p-8 text-center md:p-12">
          <h2 className="mx-auto max-w-2xl">Want this pipeline running on your real files?</h2>
          <p className="mx-auto mt-4 max-w-xl text-[15.5px] leading-relaxed text-muted-foreground">
            Send us 1 sample batch and get a verified deliverable in two weeks. Or book 15-minute scoping call to scope the full build.
          </p>
          <div className="mt-7 flex flex-wrap items-center justify-center gap-3">
            <Link href="/adp#document-workflow-audit" className="glass-button glass-button--primary">Run the document workflow audit →</Link>
            <Link href={CTAS.booking.url} className="glass-button">Book 15-minute scoping call</Link>
          </div>
          <p className="mt-4 text-[12.5px] text-text-dim">
            Audits and blueprints are guidance, not guaranteed outcomes.
          </p>
        </div>
      </section>
    </ContentShell>
  )
}
