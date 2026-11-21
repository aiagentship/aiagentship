import type { Metadata } from 'next'
import Link from 'next/link'
import { ContentShell } from '@/components/content-shell'
import { FRAMEWORK, CTAS, BRAND } from '@/lib/offer'
import { metadataForPage } from '@/lib/seo'

export const metadata: Metadata = metadataForPage(
  `AI-Native Org Framework | ${BRAND.name}`,
  FRAMEWORK.body,
  '/framework',
)

export default function FrameworkPage() {
  return (
    <ContentShell>
      <header className="page-hero !px-0 !pt-0">
        <span className="layer-tag">
          <span className="layer-dot" />
          {FRAMEWORK.eyebrow}
        </span>
        <h1 className="mt-4">{FRAMEWORK.h2}</h1>
        <p className="mt-6 max-w-2xl text-lg text-muted-foreground">{FRAMEWORK.body}</p>
        <div className="mt-8 flex flex-wrap items-center gap-3">
          <a href="https://whop.com/ai-agentship-com/ai-native-org-kit/" target="_blank" rel="noopener noreferrer" className="glass-button glass-button--primary">
            AI-Native Org Kit
          </a>
          {FRAMEWORK.price ? <span className="glass-chip">{FRAMEWORK.price}</span> : null}
        </div>
      </header>

      <section className="!py-12">
        <h2>How it builds an AI-native organization</h2>
        <div className="mt-8 grid gap-6 sm:grid-cols-2">
          {FRAMEWORK.highlights.map((item) => (
            <div key={item.title} className="glass-panel p-6">
              <h3 className="text-lg font-semibold">{item.title}</h3>
              <p className="mt-2 text-[14px] leading-relaxed text-muted-foreground">{item.body}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="!py-12">
        <h2>{FRAMEWORK.frameworksTitle}</h2>
        <p className="mt-4 max-w-2xl text-[15px] leading-relaxed text-muted-foreground">
          {FRAMEWORK.frameworksIntro}
        </p>
        <div className="mt-8 grid gap-6 sm:grid-cols-2">
          {FRAMEWORK.frameworks.map((item) => (
            <div key={item.title} className="glass-panel p-6">
              <h3 className="text-lg font-semibold">{item.title}</h3>
              <p className="mt-2 text-[14px] leading-relaxed text-muted-foreground">{item.body}</p>
              <p className="mt-3 text-[12px] text-text-dim">{item.source}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="!py-12">
        <h2>What an agent-ready website has</h2>
        <div className="glass-panel mt-8 p-8">
          {FRAMEWORK.includes.map((item) => (
            <div key={item} className="deliverable">
              <span className="deliverable-check" aria-hidden="true">
                <svg width="12" height="12" viewBox="0 0 12 12" fill="none">
                  <path d="M2.5 6.5l2.5 2.5 4.5-5" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
                </svg>
              </span>
              <span>{item}</span>
            </div>
          ))}
        </div>
      </section>

      <section className="!py-12">
        <h2>Built for</h2>
        <div className="mt-6 flex flex-wrap gap-2">
          {FRAMEWORK.audience.map((item) => (
            <span key={item} className="glass-chip">
              {item}
            </span>
          ))}
        </div>
        <p className="mt-6 max-w-2xl text-[13.5px] leading-relaxed text-text-dim">{FRAMEWORK.disclaimer}</p>
      </section>

      <section className="!py-12">
        <h2>The 3D model behind service-as-software</h2>
        <p className="mt-4 max-w-2xl text-[15px] leading-relaxed text-muted-foreground">
          Service-as-software is not one agent. It is three engines, one per phase of the service. Distribution fills the
          pipeline, Development does the work, Delivery ships the outcome. Each pillar is a workflow your agent team runs.
          Pricing is per workflow, not per seat.
        </p>
        <div className="mt-8 grid gap-6 sm:grid-cols-3">
          {[
            { name: 'Distribution', body: 'Outbound research, lead enrichment, inbox triage, and GTM agents.' },
            { name: 'Development', body: 'Client intake dropzones, Company Brain sync, and proposal and deliverable builders.' },
            { name: 'Delivery', body: 'Automated client reporting, QA gates, offboarding, and case-study extraction.' },
          ].map((pillar) => (
            <div key={pillar.name} className="glass-panel p-6">
              <h3 className="text-lg font-semibold">{pillar.name}</h3>
              <p className="mt-2 text-[14px] leading-relaxed text-muted-foreground">{pillar.body}</p>
              <p className="mt-3 text-[12.5px] font-semibold" style={{ color: 'var(--accent-ink)' }}>$750/mo per workflow</p>
            </div>
          ))}
        </div>
      </section>

      <section className="!py-12">
        <div className="glass-panel glass-strong p-10 text-center">
          <h2>Want it built for you instead?</h2>
          <p className="mx-auto mt-4 max-w-xl text-muted-foreground">
            The AI-Native Org Foundation Build is the done-for-you path: company brain, first production agent, and full
            team handoff for $2,500, delivered in 14 days.
          </p>
          <div className="mt-8 flex flex-wrap justify-center gap-3">
            <a href="https://whop.com/ai-agentship-com/ai-native-org-build/" target="_blank" rel="noopener noreferrer" className="glass-button glass-button--primary">
              AI-Native Org Build
            </a>
            <Link href={CTAS.booking.url} className="glass-button">
              {CTAS.booking.label}
            </Link>
          </div>
        </div>
      </section>
    </ContentShell>
  )
}
