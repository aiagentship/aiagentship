import type { Metadata } from 'next'
import Link from 'next/link'
import { notFound } from 'next/navigation'
import { ContentShell } from '@/components/content-shell'
import { OrgDemoCard } from '@/components/ai-native-org/org-demo-card'
import { ORG_DEMOS, ORG_INDUSTRY_LABELS, getOrgDemo, orgDemosByIndustry } from '@/lib/ai-native-org'
import { BRAND, CTAS } from '@/lib/offer'
import { metadataForPage } from '@/lib/seo'

type Props = { params: Promise<{ slug: string }> }

export const dynamicParams = false
export const generateStaticParams = async () => ORG_DEMOS.map((demo) => ({ slug: demo.slug }))

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params
  const demo = getOrgDemo(slug)
  if (!demo) return {}
  return metadataForPage(
    `${demo.name} AI-Native Org Demo | ${BRAND.name}`,
    `${demo.summary} See the full workflow, agent team, company brain, stack, and guardrails for this demo.`,
    `/ai-native-org/${demo.slug}`,
  )
}

export default async function OrgDemoPage({ params }: Props) {
  const { slug } = await params
  const demo = getOrgDemo(slug)
  if (!demo) notFound()

  const related = orgDemosByIndustry(demo.industry)
    .filter((entry) => entry.slug !== demo.slug)
    .slice(0, 3)

  return (
    <ContentShell>
      <nav aria-label="Breadcrumb" className="text-[13px] text-text-dim">
        <Link href="/ai-native-org" className="hover:text-foreground">
          AI-Native Org Demos
        </Link>
        <span aria-hidden="true"> / </span>
        <span>{demo.name}</span>
      </nav>

      <header className="page-hero !px-0 !pt-6">
        <span className="glass-chip glass-chip--accent">{ORG_INDUSTRY_LABELS[demo.industry]}</span>
        <h1 className="mt-4">{demo.name}</h1>
        <p className="mt-3 max-w-3xl text-lg" style={{ color: 'var(--accent-ink)' }}>
          {demo.tagline}
        </p>
        <p className="mt-5 max-w-3xl text-[16px] leading-relaxed text-muted-foreground">{demo.summary}</p>
      </header>

      <section className="!py-8" aria-labelledby="workflow-h">
        <h2 id="workflow-h">How work moves</h2>
        <ol className="mt-6 grid gap-4 md:grid-cols-5">
          {demo.workflow.map((step, index) => (
            <li key={step} className="glass-panel p-5">
              <span className="process-num">{index + 1}</span>
              <p className="mt-4 text-[14px] leading-relaxed text-muted-foreground">{step}</p>
            </li>
          ))}
        </ol>
      </section>

      <section className="!py-8" aria-labelledby="agents-h">
        <h2 id="agents-h">The agent team</h2>
        <div className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {demo.agents.map((agent) => {
            const [name, ...rest] = agent.split(':')
            return (
              <div key={agent} className="glass-panel glass-interactive p-5">
                <p className="text-[15px] font-semibold">{name}</p>
                <p className="mt-2 text-[14px] leading-relaxed text-muted-foreground">{rest.join(':').trim()}</p>
              </div>
            )
          })}
        </div>
      </section>

      <section className="!py-8" aria-labelledby="brain-h">
        <h2 id="brain-h">What the company brain knows</h2>
        <div className="mt-6 flex flex-wrap gap-3">
          {demo.brain.map((item) => (
            <span key={item} className="glass-chip glass-chip--accent px-4 py-2 text-[13.5px]">
              {item}
            </span>
          ))}
        </div>
      </section>

      <section className="!py-8 grid gap-6 lg:grid-cols-2" aria-label="Stack and guardrails">
        <div className="glass-panel p-6 md:p-8">
          <h2 className="!text-xl">The stack</h2>
          <ul className="pricing-dots mt-5">
            {demo.stack.map((item) => (
              <li key={item} className="pricing-dots__item text-[15px] leading-relaxed text-muted-foreground">
                {item}
              </li>
            ))}
          </ul>
        </div>
        <div className="glass-panel p-6 md:p-8">
          <h2 className="!text-xl">Where humans stay in control</h2>
          <ul className="pricing-dots mt-5">
            {demo.guardrails.map((item) => (
              <li key={item} className="pricing-dots__item text-[15px] leading-relaxed text-muted-foreground">
                {item}
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="!py-8" aria-labelledby="outputs-h">
        <h2 id="outputs-h">What comes out</h2>
        <div className="mt-6 grid gap-4 sm:grid-cols-3">
          {demo.outputs.map((item) => (
            <div key={item} className="glass-panel p-5">
              <p className="text-[15px] leading-relaxed text-muted-foreground">{item}</p>
            </div>
          ))}
        </div>
      </section>

      {related.length > 0 && (
        <section className="!py-8" aria-labelledby="related-h">
          <h2 id="related-h">More {ORG_INDUSTRY_LABELS[demo.industry].toLowerCase()} demos</h2>
          <div className="mt-6 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {related.map((entry) => (
              <OrgDemoCard key={entry.slug} demo={entry} />
            ))}
          </div>
        </section>
      )}

      <section className="!pt-6">
        <div className="glass-panel glass-strong p-8 text-center md:p-12">
          <h2 className="mx-auto max-w-2xl">See the plan for your own company.</h2>
          <p className="mx-auto mt-4 max-w-xl text-[15.5px] leading-relaxed text-muted-foreground">
            The free AI-Native Ops Diagnostics reads your public pages and scores the internal systems that run your firm
            and the external, client-facing layer, with a start-here roadmap.
          </p>
          <div className="mt-7 flex flex-wrap items-center justify-center gap-3">
            <Link href={CTAS.primary.url} className="glass-button glass-button--primary">
              {CTAS.primary.label}
            </Link>
            <Link href="/ai-native-org" className="glass-button">
              Browse all demos
            </Link>
          </div>
        </div>
      </section>
    </ContentShell>
  )
}
