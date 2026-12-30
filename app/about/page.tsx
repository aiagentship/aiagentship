import type { Metadata } from 'next'
import Link from 'next/link'
import { ContentShell } from '@/components/content-shell'
import { ABOUT, BRAND, CTAS, GUARDRAILS } from '@/lib/offer'
import { metadataForPage } from '@/lib/seo'
import { GuidedByAgent } from '@/components/guided-by-agent'

export const metadata: Metadata = metadataForPage(`About | ${BRAND.name}`, ABOUT.metaDescription, '/about')

export default function AboutPage() {
  return (
    <ContentShell>
      <header className="page-hero !px-0 !pt-0">
        <span className="section-eyebrow">About</span>
        <h1 className="mt-3">{ABOUT.h2}</h1>
        <p className="mt-6 max-w-2xl text-lg text-muted-foreground">{ABOUT.body}</p>
        <p className="mt-4 max-w-2xl text-[13.5px] leading-relaxed text-text-dim">{ABOUT.fddNote}</p>
      </header>

      <section className="!py-12">
        <h2>Principles</h2>
        <div className="mt-8 grid gap-4 md:grid-cols-2">
          {ABOUT.principles.map((principle) => (
            <div key={principle.title} className="glass-panel p-7">
              <h3 className="text-lg font-semibold">{principle.title}</h3>
              <p className="mt-3 leading-relaxed text-muted-foreground">{principle.body}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="!py-12">
        <div className="glass-panel p-8">
          <h2 className="!text-2xl">What we never claim</h2>
          <ul className="mt-5 grid gap-2 md:grid-cols-2">
            {GUARDRAILS.neverClaim.map((item) => (
              <li key={item} className="flex items-start gap-3 text-[15px] text-muted-foreground">
                <span aria-hidden="true" style={{ color: 'var(--destructive)' }}>✕</span>
                {item}
              </li>
            ))}
          </ul>
          <p className="mt-5 text-[13px] text-text-dim">{GUARDRAILS.webmcpNote}</p>
        </div>
      </section>

      <section className="!py-12">
        <div className="glass-panel glass-strong p-10 text-center">
          <h2>{BRAND.corePromise}.</h2>
          <div className="mt-8 flex flex-wrap justify-center gap-3">
            <Link href={CTAS.booking.url} className="glass-button glass-button--primary">
              {CTAS.booking.label}
            </Link>
            <Link href={CTAS.primary.url} className="glass-button">
              {CTAS.primary.label}
            </Link>
          </div>
        </div>
      </section>

      <GuidedByAgent
        name="Sales Agent"
        role="SALES_OPS // CLIENT BRIEFS"
        image="/agents/sales.png"
        accent="#F0B7A6"
        href="/diagnostics/ai-native-ops"
        cta="Audit Your Service-as-Software Potential →"
      >
        We are a Forward-Deployed AI-Native Systems Design Firm, not a product catalog. If you want to know where a Service-as-Software deployment would start for your firm, the AI-Native Ops Diagnostics is the fastest honest answer.
      </GuidedByAgent>
    </ContentShell>
  )
}
