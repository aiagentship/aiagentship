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
  'AI-Native Operations for document-heavy service firms: agent-led document operations, file management and decision intelligence across internal and external operations, deployed in your own infrastructure. Start with the free AI-Native Ops Diagnostics.',
  '/services',
)

const APP_FAMILIES = [
  {
    title: 'Internal Apps',
    user: 'Your team',
    body: 'An agent workspace for your team: intake, research, delivery, QA and billing readiness run by agents on your Company Brain, with approval gates in Slack or Telegram.',
    href: '/what-we-ship/company-brain',
  },
  {
    title: 'External Apps',
    user: 'Your clients',
    body: 'Agent interfaces for your clients in Slack, Telegram, Discord, email or community, connected to the human UI. Your clients talk to the work, and your people keep the judgment.',
    href: '/delivery-os',
  },
  {
    title: 'Agent Apps',
    user: 'Your clients’ agents',
    body: 'MCP tools, AI Plugins, A2A apps and AI Assistants. Custom builds that run long and unattended in a separate environment, with the Company Brain as the cog.',
    href: '/agents',
  },
]

const DELIVERY_MODES = [
  {
    title: 'Agent-to-human',
    body: 'An AI agent works alongside a person. The agent prepares, drafts, checks and cites; the human approves, edits or rejects. Best for judgment-heavy work and high-stakes decisions.',
  },
  {
    title: 'Agent-to-agent',
    body: 'No human in the middle for routine requests. A client’s agent calls your Agent App through machine contracts, scoped permissions and rate limits, with an audit trail for every call.',
  },
]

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
    ...APP_FAMILIES.map((family, index) => ({
      '@type': 'ListItem',
      position: index + 1,
      item: {
        '@type': 'Service',
        name: family.title,
        description: family.body,
        url: absoluteUrl(family.href),
        provider: { '@type': 'Organization', name: BRAND.name, url: absoluteUrl('/') },
        areaServed: 'Worldwide',
      },
    })),
    ...WEBSITE_OFFERS.map((offer, index) => ({
      '@type': 'ListItem',
      position: APP_FAMILIES.length + index + 1,
      item: {
        '@type': 'Service',
        name: offer.name,
        description: offer.summary,
        url: absoluteUrl('/services#' + offer.slug),
        provider: { '@type': 'Organization', name: BRAND.name, url: absoluteUrl('/') },
        areaServed: 'Worldwide',
        offers: { '@type': 'Offer', priceCurrency: 'USD', description: 'Scoped and quoted in writing. See /pricing.' },
      },
    })),
    ...SERVICES.items.map((item, index) => ({
      '@type': 'ListItem',
      position: APP_FAMILIES.length + WEBSITE_OFFERS.length + index + 1,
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
        <span className="section-eyebrow">AI-Native Operations // Internal + External</span>
        <h1 className="mt-3">AI-Native Operations for document-heavy firms, deployed in your own infrastructure.</h1>
        <p className="mt-6 max-w-2xl text-lg text-muted-foreground">
          We deploy AI-Native Operations into your internal and external operations: agent-led document operations and file management on a Company Brain and Company Harness you own, with decision intelligence turning live data and documents into verified decisions. Three app families, two delivery modes, one foundation you own.
        </p>
        <div className="mt-8 flex flex-wrap gap-3">
          <Link href="/diagnostics/ai-native-ops" className="glass-button glass-button--primary">
            Audit Your Service-as-Software Potential
          </Link>
          <Link href="/pricing" className="glass-button">
            See pricing
          </Link>
        </div>
      </header>

      <section className="!py-12" aria-labelledby="app-families-h">
        <span className="section-eyebrow">Three users // Three app families</span>
        <h2 id="app-families-h" className="mt-3">One AI-Native App per user, or all three.</h2>
        <div className="mt-8 grid gap-4 md:grid-cols-3">
          {APP_FAMILIES.map((family) => (
            <Link key={family.title} href={family.href} className="glass-panel glass-interactive group flex flex-col p-6">
              <span className="font-tech text-[10px] uppercase tracking-wide text-muted-foreground">{family.user}</span>
              <h3 className="mt-2 text-lg font-semibold">{family.title}</h3>
              <p className="mt-2 flex-1 text-[15px] leading-relaxed text-muted-foreground">{family.body}</p>
              <span className="mt-4 inline-flex text-[13px] font-semibold text-foreground group-hover:underline">Explore →</span>
            </Link>
          ))}
        </div>
      </section>

      <section className="!py-12" aria-labelledby="delivery-modes-h">
        <span className="section-eyebrow">Two delivery modes</span>
        <h2 id="delivery-modes-h" className="mt-3">Agent-to-human or agent-to-agent.</h2>
        <div className="mt-8 grid gap-4 md:grid-cols-2">
          {DELIVERY_MODES.map((mode) => (
            <div key={mode.title} className="glass-panel p-6">
              <h3 className="text-lg font-semibold">{mode.title}</h3>
              <p className="mt-2 text-[15px] leading-relaxed text-muted-foreground">{mode.body}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="!py-12" aria-labelledby="pillars-h">
        <span className="section-eyebrow">The decision foundation</span>
        <h2 id="pillars-h" className="mt-3">What every AI-Native App runs on.</h2>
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

      <section className="!py-12" id="ai-native-website" aria-labelledby="website-offers-h">
        <span className="section-eyebrow">The agent interface</span>
        <h2 id="website-offers-h" className="mt-3">AI-Native Website</h2>
        <p className="mt-3 max-w-2xl text-[15px] leading-relaxed text-muted-foreground">
          Your buyers increasingly send an agent first. These are the website scopes that make your site legible and
          actionable for agents, starting with the free audit that tells you which one you need. Pricing is on the{' '}
          <Link href="/pricing" className="underline underline-offset-4">Pricing page</Link>.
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
          Every website scope starts with the audit and is quoted in writing. The GTM Agent Workforce is scoped on the call.
        </p>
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
          <h2>See your company first. Then decide.</h2>
          <p className="mx-auto mt-4 max-w-xl text-muted-foreground">
            Run the free AI-Native Ops Diagnostics to score the internal and external halves, or run the AI-Native
            Website Audit to see your site the way agents see it. Pricing is on the{' '}
            <Link href="/pricing" className="underline underline-offset-4">Pricing page</Link>, or scope it on a call.
          </p>
          <div className="mt-6 flex flex-wrap items-center justify-center gap-3">
            <Link href={CTAS.primary.url} className="glass-button glass-button--primary">
              {CTAS.primary.label}
            </Link>
            <Link href="/diagnostics/ai-native-website" className="glass-button">
              Run the free AI-Native Website Audit
            </Link>
            <Link href={CTAS.booking.url} className="glass-button">
              {CTAS.booking.label}
            </Link>
          </div>
        </div>
      </section>

      <section className="!py-12" id="talk-to-agent">
        <div className="mx-auto max-w-3xl">
          <h2 className="text-center">Talk to our AI agent</h2>
          <p className="mt-3 text-center text-muted-foreground">
            Ask anything about AI Agentship, the free diagnostics, or your own site. The agent answers from our approved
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
        href="/diagnostics/ai-native-ops"
        cta="Audit Your Service-as-Software Potential →"
      >
        This page is about the work we actually install: Internal, External and Agent Apps on a decision foundation, with the Company Brain, the 8-Layer Harness, Agent Factory roles, and Agentic Document Processing underneath.
      </GuidedByAgent>
    </ContentShell>
  )
}
