import type { Metadata } from 'next'
import Link from 'next/link'
import { ContentShell } from '@/components/content-shell'
import { SERVICES, AUDIENCES, PROCESS, CTAS, BRAND } from '@/lib/offer'
import { metadataForPage } from '@/lib/seo'
import { JotformAgent } from '@/components/jotform-agent'
import { GuidedByAgent } from '@/components/guided-by-agent'
import { absoluteUrl, serializeJsonLd } from '@/lib/site-discovery'

export const metadata: Metadata = metadataForPage(
  `Services | ${BRAND.name}`,
  SERVICES.body,
  '/services',
)

const servicesJsonLd = {
  '@context': 'https://schema.org',
  '@type': 'ItemList',
  name: 'AI Agentship services',
  itemListElement: SERVICES.items.map((item, index) => ({
    '@type': 'ListItem',
    position: index + 1,
    item: {
      '@type': 'Service',
      name: item.title,
      description: item.summary,
      url: absoluteUrl(`/services#${item.slug}`),
      provider: { '@type': 'Organization', name: BRAND.name, url: absoluteUrl('/') },
      areaServed: 'Worldwide',
      ...(item.price ? { serviceType: item.price } : {}),
    },
  })),
}

export default function ServicesPage() {
  return (
    <ContentShell>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: serializeJsonLd(servicesJsonLd) }} />
      <header className="page-hero !px-0 !pt-0">
        <span className="section-eyebrow">Services</span>
        <h1 className="mt-3">{SERVICES.h2}</h1>
        <p className="mt-6 max-w-2xl text-lg text-muted-foreground">{SERVICES.body}</p>
        <div className="mt-8 flex flex-wrap gap-3">
          <Link href={CTAS.primary.url} className="glass-button glass-button--primary">
            {CTAS.primary.label}
          </Link>
          <Link href="/agent-factory" className="glass-button">
            Agent Factory Use Cases
          </Link>
          <Link href="/ai-departments" className="glass-button">
            AI Departments
          </Link>
          <Link href="/what-we-ship/fine-tuning" className="glass-button">
            Precision RAG &amp; Fine-Tuning
          </Link>
        </div>
      </header>

      <section className="!py-12">
        <div className="grid gap-5 md:grid-cols-2">
          {SERVICES.items.map((item) => (
            <article key={item.slug} id={item.slug} className="glass-panel glass-interactive p-8">
              <div className="flex flex-wrap items-start justify-between gap-3">
                <h2 className="!text-2xl">{item.title}</h2>
                <span className="glass-chip whitespace-nowrap">{item.price}</span>
              </div>
              <p className="mt-3 font-medium text-foreground">{item.summary}</p>
              {'includes' in item && item.includes?.length ? (
                <ul className="pricing-dots mt-4">
                  {item.includes.map((line: string) => (
                    <li key={line} className="pricing-dots__item text-[15px] leading-relaxed text-muted-foreground">
                      {line}
                    </li>
                  ))}
                </ul>
              ) : item.body ? (
                <p className="mt-3 leading-relaxed text-muted-foreground">{item.body}</p>
              ) : null}
              <Link href={item.ctaUrl} className="glass-button mt-6">
                {item.cta} →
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
          <h2>See your site first. Then decide.</h2>
          <p className="mx-auto mt-4 max-w-xl text-muted-foreground">
            Run the free audit to see your website the way AI sees it, or skip ahead and book 15-minute scoping call
            call to scope the work.
          </p>
          <div className="mt-6 flex flex-wrap items-center justify-center gap-3">
            <Link href={CTAS.booking.url} className="glass-button glass-button--primary">
              {CTAS.booking.label}
            </Link>
            <Link href={CTAS.primary.url} className="glass-button">
              {CTAS.primary.label}
            </Link>
          </div>
        </div>
      </section>

      <section className="!py-12" id="talk-to-agent">
        <div className="mx-auto max-w-3xl">
          <h2 className="text-center">Talk to our AI agent</h2>
          <p className="mt-3 text-center text-muted-foreground">
            Ask anything about AI Agentship, the free audits, or your own site. The agent answers from our approved
            knowledge base and can hand off to a human or book 15-minute scoping call for you.
          </p>
          <div className="mt-8">
            <JotformAgent />
          </div>
        </div>
      </section>

      <GuidedByAgent
        name="Operations Agent"
        role="OPERATIONS // PROCESS EXECUTION"
        image="/agents/operations.png"
        accent="#9AD9A8"
        href="/diagnostics/billable-hour-leak"
        cta="Get My Billable-Hour Leak Audit → →"
      >
        This page is about the work we actually install: Company Brain, the 8-Layer Harness, Agent Factory roles, and Agentic Document Processing. The Operations Agent keeps the scope, vendors, and handoffs honest while you read.
      </GuidedByAgent>
    </ContentShell>
  )
}
