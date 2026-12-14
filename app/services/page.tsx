import type { Metadata } from 'next'
import Link from 'next/link'
import { ContentShell } from '@/components/content-shell'
import { SERVICES, WEBSITE_OFFERS, AUDIENCES, PROCESS, CTAS, BRAND } from '@/lib/offer'
import { metadataForPage } from '@/lib/seo'
import { JotformAgent } from '@/components/jotform-agent'
import { GuidedByAgent } from '@/components/guided-by-agent'
import { absoluteUrl, serializeJsonLd } from '@/lib/site-discovery'

export const metadata: Metadata = metadataForPage(
  `Services | ${BRAND.name}`,
  'AI-native systems for firms that sell expertise: AI-Native Websites from $2,500, Company Brain, Company Harness, Agent Factory and Agentic Document Processing. Start with the free AI-Native Website Audit.',
  '/services',
)

const PILLARS = [
  {
    title: 'Company Brain',
    href: '/what-we-ship/company-brain',
    body: 'One governed, permissioned memory every agent reads before it acts. Your SOPs, pricing, transcripts and past work, cited and versioned.',
  },
  {
    title: 'Company Harness',
    href: '/company-harness',
    body: 'The runtime: model router, sandboxed compute, governed MCP tools, deterministic verification, FinOps and Slack or Telegram approval gates.',
  },
  {
    title: 'Agent Factory',
    href: '/agent-factory',
    body: 'Roles, not prompts. Each agent has a job, tools, rubric, approval threshold, eval set and a cost per completed task.',
  },
  {
    title: 'Agentic Document Processing',
    href: '/adp',
    body: 'Documents in, verified data out: layout-aware parsing, structured extraction, tie-outs, an exception queue and page-level citations.',
  },
]

const servicesJsonLd = {
  '@context': 'https://schema.org',
  '@type': 'ItemList',
  name: 'AI Agentship services',
  itemListElement: [
    ...WEBSITE_OFFERS.map((offer, index) => ({
      '@type': 'ListItem',
      position: index + 1,
      item: {
        '@type': 'Service',
        name: offer.name,
        description: offer.summary,
        url: absoluteUrl('/services#' + offer.slug),
        provider: { '@type': 'Organization', name: BRAND.name, url: absoluteUrl('/') },
        areaServed: 'Worldwide',
        offers: {
          '@type': 'Offer',
          price: offer.price.replace(/[^0-9.]/g, '') || undefined,
          priceCurrency: 'USD',
          description: offer.price,
        },
      },
    })),
    ...SERVICES.items.map((item, index) => ({
      '@type': 'ListItem',
      position: WEBSITE_OFFERS.length + index + 1,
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
  ],
}

export default function ServicesPage() {
  return (
    <ContentShell>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: serializeJsonLd(servicesJsonLd) }} />
      <header className="page-hero !px-0 !pt-0">
        <span className="section-eyebrow">Services // AI-Native Systems</span>
        <h1 className="mt-3">{SERVICES.h2}</h1>
        <p className="mt-6 max-w-2xl text-lg text-muted-foreground">{SERVICES.body}</p>
        <div className="mt-8 flex flex-wrap gap-3">
          <Link href="/diagnostics/ai-native-website" className="glass-button glass-button--primary">
            Run the free AI-Native Website Audit
          </Link>
          <Link href={CTAS.website.url} className="glass-button">
            {CTAS.website.label}
          </Link>
        </div>
      </header>

      <section className="!py-12" id="ai-native-website" aria-labelledby="website-offers-h">
        <span className="section-eyebrow">The Agent Interface</span>
        <h2 id="website-offers-h" className="mt-3">AI-Native Websites</h2>
        <p className="mt-3 max-w-2xl text-[15px] leading-relaxed text-muted-foreground">
          Your buyers increasingly send an agent first. These are the scopes that make your site legible and
          actionable for agents, starting with the free audit that tells you which one you need.
        </p>
        <div className="mt-8 grid gap-5 lg:grid-cols-3">
          {WEBSITE_OFFERS.map((offer) => (
            <article
              key={offer.slug}
              id={offer.slug}
              className={offer.featured ? 'glass-panel glass-strong flex flex-col p-8' : 'glass-panel flex flex-col p-8'}
            >
              <div className="flex flex-wrap items-start justify-between gap-2">
                <h3 className="!text-2xl">{offer.name}</h3>
                {offer.featured && <span className="glass-chip whitespace-nowrap">Most popular</span>}
              </div>
              <p className="mt-2 text-3xl font-semibold tracking-tight">{offer.price}</p>
              <p className="mt-1 font-tech text-[10px] uppercase tracking-wide text-muted-foreground">{offer.meta}</p>
              <p className="mt-3 font-medium text-foreground">{offer.summary}</p>
              <ul className="pricing-dots mt-4 flex-1">
                {offer.includes.map((line) => (
                  <li key={line} className="pricing-dots__item text-[14.5px] leading-relaxed text-muted-foreground">
                    {line}
                  </li>
                ))}
              </ul>
              <Link href={offer.ctaUrl} className="glass-button mt-6 w-full">
                {offer.cta} →
              </Link>
            </article>
          ))}
        </div>
        <p className="mt-5 text-[13px] text-text-dim">
          Every scope starts with the audit. Prices are fixed scope, quoted in writing after the audit; the
          GTM Agent Workforce is scoped on the call.
        </p>
      </section>

      <section className="!py-12" aria-labelledby="pillars-h">
        <span className="section-eyebrow">The Operating System</span>
        <h2 id="pillars-h" className="mt-3">What the website plugs into.</h2>
        <div className="mt-8 grid gap-4 md:grid-cols-2">
          {PILLARS.map((pillar) => (
            <Link key={pillar.title} href={pillar.href} className="glass-panel glass-interactive group p-6">
              <h3 className="text-lg font-semibold">{pillar.title}</h3>
              <p className="mt-2 text-[15px] leading-relaxed text-muted-foreground">{pillar.body}</p>
              <span className="mt-4 inline-flex text-[13px] font-semibold text-foreground group-hover:underline">
                Explore {pillar.title} →
              </span>
            </Link>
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
        <div className="glass-panel glass-strong p-10 text-center">
          <h2>See your site first. Then decide.</h2>
          <p className="mx-auto mt-4 max-w-xl text-muted-foreground">
            Run the free AI-Native Website Audit to see your site the way agents see it - score, hosting
            fingerprint and priority fixes - or book the AI-Native Website call to scope the build.
          </p>
          <div className="mt-6 flex flex-wrap items-center justify-center gap-3">
            <Link href="/diagnostics/ai-native-website" className="glass-button glass-button--primary">
              Run the free AI-Native Website Audit
            </Link>
            <Link href={CTAS.website.url} className="glass-button">
              {CTAS.website.label}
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
            knowledge base and can hand off to a human or book a call for you.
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
        href="/diagnostics/ai-native-website"
        cta="Run the AI-Native Website Audit →"
      >
        This page is about the work we actually install: the AI-Native Website, Company Brain, the 8-Layer Harness, Agent Factory roles, and Agentic Document Processing. The Operations Agent keeps the scope, vendors, and handoffs honest while you read.
      </GuidedByAgent>
    </ContentShell>
  )
}
