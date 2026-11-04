import type { Metadata } from 'next'
import Link from 'next/link'
import { ContentShell } from '@/components/content-shell'
import { SERVICES, AUDIENCES, PROCESS, CTAS, BRAND } from '@/lib/offer'
import { metadataForPage } from '@/lib/seo'

export const metadata: Metadata = metadataForPage(
  `Services | ${BRAND.name}`,
  SERVICES.body,
  '/services',
)

export default function ServicesPage() {
  return (
    <ContentShell>
      <header className="page-hero !px-0 !pt-0">
        <span className="section-eyebrow">Services</span>
        <h1 className="mt-3">{SERVICES.h2}</h1>
        <p className="mt-6 max-w-2xl text-lg text-muted-foreground">{SERVICES.body}</p>
        <div className="mt-8 flex flex-wrap gap-3">
          <Link href={CTAS.primary.url} className="glass-button glass-button--primary">
            {CTAS.primary.label}
          </Link>
          <Link href={CTAS.secondary.url} className="glass-button">
            {CTAS.secondary.label}
          </Link>
        </div>
      </header>

      <section className="!py-12">
        <div className="grid gap-5 md:grid-cols-2">
          {SERVICES.items.map((item) => (
            <article key={item.slug} id={item.slug} className="glass-panel glass-interactive p-8">
              <h2 className="!text-2xl">{item.title}</h2>
              <p className="mt-3 font-medium text-foreground">{item.summary}</p>
              <p className="mt-3 leading-relaxed text-muted-foreground">{item.body}</p>
              <Link href={CTAS.primary.url} className="glass-button mt-6">
                {CTAS.primary.label}
              </Link>
            </article>
          ))}
        </div>
      </section>

      <section className="!py-12">
        <h2>{AUDIENCES.h2}</h2>
        <div className="mt-8 grid gap-4 md:grid-cols-2 lg:grid-cols-3">
          {AUDIENCES.cards.map((card) => (
            <div key={card.title} className="glass-panel p-6">
              <h3 className="text-lg font-semibold">{card.title}</h3>
              <p className="mt-2 text-[15px] leading-relaxed text-muted-foreground">{card.body}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="!py-12">
        <h2>{PROCESS.h2}</h2>
        <div className="glass-panel mt-8 px-8 py-4">
          {PROCESS.steps.map((step) => (
            <div key={step.n} className="process-step">
              <div className="process-num">{String(step.n).padStart(2, '0')}</div>
              <div>
                <h3 className="text-lg font-semibold">{step.title}</h3>
                <p className="mt-2 leading-relaxed text-muted-foreground">{step.body}</p>
              </div>
            </div>
          ))}
        </div>
      </section>

      <section className="!py-12">
        <div className="glass-panel glass-strong p-10 text-center">
          <h2>Start with a free Agent-Ready Website Audit.</h2>
          <p className="mx-auto mt-4 max-w-xl text-muted-foreground">
            See your website the way AI sees it, then decide which service fits.
          </p>
          <Link href={CTAS.primary.url} className="glass-button glass-button--primary mt-6">
            {CTAS.primary.label}
          </Link>
        </div>
      </section>
    </ContentShell>
  )
}
