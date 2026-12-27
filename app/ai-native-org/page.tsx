import type { Metadata } from 'next'
import Link from 'next/link'
import { ContentShell } from '@/components/content-shell'
import { OrgLibrary } from '@/components/ai-native-org/org-library'
import { ORG_DEMOS, ORG_INDUSTRY_LABELS, ORG_INDUSTRIES } from '@/lib/ai-native-org'
import { VERTICAL_INDEX } from '@/content/workflows/icp-catalog'
import { BRAND, CTAS } from '@/lib/offer'
import { metadataForPage } from '@/lib/seo'

export const metadata: Metadata = metadataForPage(
  `AI-Native Org Demo Library | ${BRAND.name}`,
  'See what an AI-native organization looks like in your industry. Browse demo companies for agencies, consulting, accounting and legal firms, each with the full workflow, agent team, brain, stack, and guardrails.',
  '/ai-native-org',
)

const EXPLAINER = [
  {
    title: 'A whole company, not a conversational agent',
    body: 'Each demo is a full firm: how work moves, which agents handle which step, what the company brain knows, and where humans stay in control.',
  },
  {
    title: 'Grounded in your industry',
    body: 'An SEO agency and a tax firm do not run the same way. Every demo uses the real vocabulary, review loops, and deliverables of its own trade.',
  },
  {
    title: 'A mirror for your own build',
    body: 'Open any demo to see the workflow, agent team, stack, and guardrails laid out. Use it as the starting shape for your AI-Native Org.',
  },
]

export default function AiNativeOrgPage() {
  const industrySummary = ORG_INDUSTRIES.map((industry) => ({
    label: ORG_INDUSTRY_LABELS[industry],
    count: ORG_DEMOS.filter((demo) => demo.industry === industry).length,
  }))

  return (
    <ContentShell>
      <header className="page-hero !px-0 !pt-0 text-center">
        <span className="section-eyebrow">Demo library · {ORG_DEMOS.length} companies</span>
        <h1 className="mx-auto mt-3 max-w-3xl">AI-Native Org demos, industry by industry.</h1>
        <p className="mx-auto mt-6 max-w-2xl text-lg text-muted-foreground">
          Browse complete AI-native companies: agencies, consulting firms, accounting firms, and legal firms. Open any card
          for the full workflow, agent team, company brain, stack, guardrails, and outputs.
        </p>
        <div className="mt-6 flex flex-wrap justify-center gap-2 text-[12px] text-text-dim">
          {industrySummary.map((entry) => (
            <span key={entry.label} className="glass-chip">
              {entry.label}: {entry.count} demos
            </span>
          ))}
        </div>
      </header>

      <section className="!py-8 grid gap-6 md:grid-cols-3">
        {EXPLAINER.map((card) => (
          <div key={card.title} className="glass-panel p-6">
            <h2 className="!text-lg">{card.title}</h2>
            <p className="mt-3 text-[14.5px] leading-relaxed text-muted-foreground">{card.body}</p>
          </div>
        ))}
      </section>

      <OrgLibrary />

      <section className="!pt-6">
        <div className="glass-panel p-6 md:p-8">
          <h2 className="!text-xl">Who we serve</h2>
          <p className="mt-3 text-[14.5px] leading-relaxed text-muted-foreground">
            The same firms that need agentic document processing: consulting, agencies, accounting, legal, and the rest of
            our industry list. See all {VERTICAL_INDEX.length} verticals.
          </p>
          <div className="mt-4">
            <Link href="/who-we-serve" className="glass-button">Who We Serve</Link>
          </div>
        </div>
      </section>

      <section className="!pt-6">
        <div className="glass-panel glass-strong p-8 text-center md:p-12">
          <h2 className="mx-auto max-w-2xl">Want this shape for your own company?</h2>
          <p className="mx-auto mt-4 max-w-xl text-[15.5px] leading-relaxed text-muted-foreground">
            Start with the free AI-Native Ops Diagnostics. It scores the internal systems that run your firm and the
            external, client-facing layer, then names the first system to deploy.
          </p>
          <div className="mt-7 flex flex-wrap items-center justify-center gap-3">
            <Link href={CTAS.primary.url} className="glass-button glass-button--primary">
              {CTAS.primary.label}
            </Link>
            <Link href="/pricing" className="glass-button">
              See pricing
            </Link>
          </div>
        </div>
      </section>
    </ContentShell>
  )
}
