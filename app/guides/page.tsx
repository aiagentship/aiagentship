import type { Metadata } from 'next'
import Link from 'next/link'
import { ContentShell } from '@/components/content-shell'
import { BRAND, CTAS, GUARDRAILS } from '@/lib/offer'
import { metadataForPage } from '@/lib/seo'
import { ARTICLES, GUIDE_CATEGORIES, articlesByCategory } from '@/lib/articles/registry'
import { serializeJsonLd, absoluteUrl } from '@/lib/site-discovery'
import { GuidedByAgent } from '@/components/guided-by-agent'

const HUB_DESCRIPTION =
  'Answer-first playbooks for AI-native organizations: company brains, agent workforces, org readiness, workflow triage (eliminate, automate, augment, keep human), llms.txt, AI crawlers, schema, MCP, and AEO.'

export const metadata: Metadata = metadataForPage(
  `Guides | ${BRAND.name}`,
  HUB_DESCRIPTION,
  '/guides',
)

const hubJsonLd = {
  '@context': 'https://schema.org',
  '@type': 'CollectionPage',
  name: `Guides | ${BRAND.name}`,
  description: HUB_DESCRIPTION,
  url: absoluteUrl('/guides'),
  inLanguage: 'en',
  hasPart: {
    '@type': 'ItemList',
    itemListElement: ARTICLES.map((article, index) => ({
      '@type': 'ListItem',
      position: index + 1,
      item: {
        '@type': 'BlogPosting',
        headline: article.title,
        description: article.description,
        url: absoluteUrl(`/guides/${article.slug}`),
        datePublished: article.published,
        dateModified: article.updated,
        articleSection: article.category,
        author: { '@type': 'Organization', name: BRAND.name, url: absoluteUrl('/') },
        publisher: { '@type': 'Organization', name: BRAND.name, url: absoluteUrl('/') },
      },
    })),
  },
}

export default function GuidesPage() {
  return (
    <ContentShell>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: serializeJsonLd(hubJsonLd) }} />
      <header className="page-hero !px-0 !pt-0">
        <span className="section-eyebrow">Guides</span>
        <h1 className="mt-3">Playbooks for building AI-native organizations.</h1>
        <p className="mt-6 max-w-2xl text-lg text-muted-foreground">
          {HUB_DESCRIPTION} Each guide opens with a direct answer, then the steps, checks, and copy you need to act.
          Written by AI Agentship for founders and operators building AI-native organizations.
        </p>
        <div className="mt-8 flex flex-wrap gap-3">
          <Link href={CTAS.auditRun.url} className="glass-button glass-button--primary">
            {CTAS.auditRun.label}
          </Link>
          <Link href={CTAS.booking.url} className="glass-button">
            {CTAS.booking.label}
          </Link>
        </div>
      </header>

      {GUIDE_CATEGORIES.map((category) => {
        const articles = articlesByCategory(category)
        if (articles.length === 0) return null
        return (
          <section key={category} className="!py-8">
            <div className="flex items-baseline justify-between gap-4">
              <h2 className="!text-2xl">{category}</h2>
              <span className="text-[13px] text-text-dim">{articles.length} guide{articles.length === 1 ? '' : 's'}</span>
            </div>
            <div className="mt-6 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
              {articles.map((article) => (
                <Link key={article.slug} href={`/guides/${article.slug}`} className="glass-panel glass-interactive flex flex-col p-7">
                  <div className="flex items-center justify-between gap-3 text-[12px] font-medium text-text-dim">
                    <span className="glass-chip">{article.category}</span>
                    <span>{article.readingTime}</span>
                  </div>
                  <h3 className="mt-4 text-lg font-semibold leading-snug">{article.title}</h3>
                  <p className="mt-3 flex-1 text-[14.5px] leading-relaxed text-muted-foreground">{article.description}</p>
                  <p className="mt-4 text-[12.5px] text-text-dim">
                    Updated{' '}
                    {new Date(`${article.updated}T00:00:00`).toLocaleDateString('en-US', {
                      year: 'numeric',
                      month: 'short',
                      day: 'numeric',
                    })}
                  </p>
                </Link>
              ))}
            </div>
          </section>
        )
      })}

      <section className="!py-12">
        <div className="glass-panel glass-strong p-10 text-center">
          <h2>Measure your own site before you optimize it.</h2>
          <p className="mx-auto mt-4 max-w-xl text-muted-foreground">
            The free AI-Native Website Audit runs the checks in these guides against your site in about 30
            seconds: score, findings, and a prioritized fix list with copy-ready code.
          </p>
          <div className="mt-6 flex flex-wrap items-center justify-center gap-3">
            <Link href="/diagnostics/ai-native-website" className="glass-button glass-button--primary">
              Run the free AI-Native Website Audit
            </Link>
            <Link href={CTAS.booking.url} className="glass-button">
              {CTAS.booking.label}
            </Link>
          </div>
          <p className="mt-5 text-[12.5px] text-text-dim">
            {GUARDRAILS.neverClaim.slice(0, 3).join(' · ')}. We never claim these.
          </p>
        </div>
      </section>

      <GuidedByAgent
        name="Marketing Agent"
        role="MARKETING // BRAND + CONTENT"
        image="/agents/marketing.png"
        accent="#8FD9C0"
        href="/agent-factory"
        cta="Explore Agent Factory Use Cases →"
      >
        The Marketing Agent keeps this library on-message: answer-first, no invented statistics, and no guarantee language. If a guide raises a workflow question, the Agent Factory catalog shows where an Expert Agent could run it.
      </GuidedByAgent>
    </ContentShell>
  )
}
