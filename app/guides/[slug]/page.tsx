import type { Metadata } from 'next'
import Link from 'next/link'
import { notFound } from 'next/navigation'
import { ContentShell } from '@/components/content-shell'
import { InlineText } from '@/components/guides/inline-text'
import { BRAND, CTAS } from '@/lib/offer'
import { metadataForPage } from '@/lib/seo'
import { serializeJsonLd, absoluteUrl } from '@/lib/site-discovery'
import { ARTICLES, getArticle, headingId, relatedArticles } from '@/lib/articles/registry'

type Props = { params: Promise<{ slug: string }> }

export const dynamicParams = false
export const generateStaticParams = async () => ARTICLES.map((article) => ({ slug: article.slug }))

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params
  const article = getArticle(slug)
  if (!article) return {}
  return metadataForPage(`${article.title} | ${BRAND.name}`, article.description, `/guides/${article.slug}`, true, {
    published: article.published,
    modified: article.updated,
  })
}

const formatDate = (iso: string) =>
  new Date(`${iso}T00:00:00`).toLocaleDateString('en-US', { year: 'numeric', month: 'long', day: 'numeric' })

export default async function GuidePage({ params }: Props) {
  const { slug } = await params
  const article = getArticle(slug)
  if (!article) notFound()

  const url = absoluteUrl(`/guides/${article.slug}`)
  const jsonLd = [
    {
      '@context': 'https://schema.org',
      '@type': 'BlogPosting',
      headline: article.title,
      description: article.answer,
      url,
      mainEntityOfPage: { '@type': 'WebPage', '@id': url },
      datePublished: article.published,
      dateModified: article.updated,
      inLanguage: 'en',
      keywords: article.keywords.join(', '),
      articleSection: article.category,
      author: { '@type': 'Organization', name: BRAND.name, url: absoluteUrl('/about') },
      publisher: { '@type': 'Organization', name: BRAND.name, url: absoluteUrl('/') },
      isPartOf: { '@type': 'Blog', name: `${BRAND.name} Guides`, url: absoluteUrl('/guides') },
    },
    {
      '@context': 'https://schema.org',
      '@type': 'FAQPage',
      mainEntity: article.faqs.map((faq) => ({
        '@type': 'Question',
        name: faq.q,
        acceptedAnswer: { '@type': 'Answer', text: faq.a },
      })),
    },
    {
      '@context': 'https://schema.org',
      '@type': 'BreadcrumbList',
      itemListElement: [
        { '@type': 'ListItem', position: 1, name: 'Home', item: absoluteUrl('/') },
        { '@type': 'ListItem', position: 2, name: 'Guides', item: absoluteUrl('/guides') },
        { '@type': 'ListItem', position: 3, name: article.title, item: url },
      ],
    },
  ]

  const cta =
    article.cta === 'booking'
      ? { primary: CTAS.booking, secondary: CTAS.primary }
      : article.cta === 'build'
        ? { primary: CTAS.sprint, secondary: CTAS.booking }
        : { primary: CTAS.auditRun, secondary: CTAS.booking }

  const related = relatedArticles(article)

  return (
    <ContentShell>
      {jsonLd.map((value) => (
        <script key={value['@type']} type="application/ld+json" dangerouslySetInnerHTML={{ __html: serializeJsonLd(value) }} />
      ))}

      <article className="mx-auto max-w-3xl">
        <nav aria-label="Breadcrumb" className="flex flex-wrap items-center gap-2 text-[13px] text-text-dim">
          <Link href="/" className="hover:text-foreground">Home</Link>
          <span aria-hidden="true">/</span>
          <Link href="/guides" className="hover:text-foreground">Guides</Link>
          <span aria-hidden="true">/</span>
          <span>{article.category}</span>
        </nav>

        <header className="mt-5">
          <div className="flex flex-wrap items-center gap-3 text-[12.5px] font-medium text-text-dim">
            <span className="glass-chip">{article.category}</span>
            <span>Updated {formatDate(article.updated)}</span>
            <span aria-hidden="true">·</span>
            <span>{article.readingTime}</span>
          </div>
          <h1 className="mt-4">{article.title}</h1>
          <p className="mt-5 text-lg leading-relaxed text-muted-foreground">{article.answer}</p>
        </header>

        <section className="glass-panel mt-8 p-6" aria-labelledby="takeaways-h">
          <h2 id="takeaways-h" className="!text-[16px] font-semibold">Key takeaways</h2>
          <ul className="mt-4 space-y-2.5">
            {article.takeaways.map((item) => (
              <li key={item} className="deliverable">
                <span className="deliverable-check" aria-hidden="true">
                  <svg width="12" height="12" viewBox="0 0 12 12" fill="none">
                    <path d="M2.5 6.5l2.5 2.5 4.5-5" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
                  </svg>
                </span>
                <span className="text-[14.5px] leading-relaxed"><InlineText text={item} /></span>
              </li>
            ))}
          </ul>
        </section>

        <div className="mt-10 space-y-9">
          {article.sections.map((section) => (
            <section key={section.h2} aria-labelledby={headingId(section.h2)}>
              <h2 id={headingId(section.h2)} className="!text-2xl">{section.h2}</h2>
              <div className="mt-4 space-y-4">
                {section.paragraphs.map((paragraph) => (
                  <p key={paragraph.slice(0, 48)} className="text-[16.5px] leading-relaxed text-muted-foreground">
                    <InlineText text={paragraph} />
                  </p>
                ))}
              </div>
              {section.list && (
                <ul className="mt-4 space-y-2.5">
                  {section.list.map((item) => (
                    <li key={item.slice(0, 48)} className="deliverable">
                      <span className="deliverable-check" aria-hidden="true">
                        <svg width="12" height="12" viewBox="0 0 12 12" fill="none">
                          <path d="M2.5 6.5l2.5 2.5 4.5-5" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
                        </svg>
                      </span>
                      <span className="text-[15px] leading-relaxed"><InlineText text={item} /></span>
                    </li>
                  ))}
                </ul>
              )}
            </section>
          ))}
        </div>

        <section className="mt-10" aria-labelledby="guide-faq-h">
          <h2 id="guide-faq-h" className="!text-2xl">Frequently asked questions</h2>
          <div className="mt-5 space-y-3">
            {article.faqs.map((faq) => (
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

        <section className="glass-panel glass-strong mt-10 p-8 text-center">
          <h2 className="!text-2xl">Put this guide to work on your site.</h2>
          <p className="mx-auto mt-3 max-w-lg text-[15px] leading-relaxed text-muted-foreground">
            Run the free audit for an instant score and prioritized fix list, or book 15-minute scoping call and we
            scope the work for you.
          </p>
          <div className="mt-6 flex flex-wrap items-center justify-center gap-3">
            <Link href={cta.primary.url} className="glass-button glass-button--primary">{cta.primary.label}</Link>
            <Link href={cta.secondary.url} className="glass-button">{cta.secondary.label}</Link>
          </div>
          <p className="mt-5 text-[12.5px] text-text-dim">
            We do not guarantee AI citations, rankings, traffic, leads, revenue, or purchases.
          </p>
        </section>

        {related.length > 0 && (
          <section className="mt-10" aria-labelledby="related-h">
            <h2 id="related-h" className="!text-2xl">Related guides</h2>
            <div className="mt-5 grid gap-4 sm:grid-cols-2">
              {related.map((item) => (
                <Link key={item.slug} href={`/guides/${item.slug}`} className="glass-panel glass-interactive p-5">
                  <p className="text-[12px] font-medium text-text-dim">{item.category} · {item.readingTime}</p>
                  <p className="mt-2 font-semibold leading-snug">{item.title}</p>
                  <p className="mt-2 text-[13.5px] leading-relaxed text-muted-foreground">{item.description}</p>
                </Link>
              ))}
            </div>
          </section>
        )}
      </article>
    </ContentShell>
  )
}
