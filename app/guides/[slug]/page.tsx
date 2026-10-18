import Link from 'next/link'
import { notFound } from 'next/navigation'
import { SITE_GUIDES, guideDates, relatedGuides } from '@/lib/site-guides'
import { ContentShell } from '@/components/content-shell'
import { metadataForPage } from '@/lib/seo'
import { absoluteUrl, serializeJsonLd } from '@/lib/site-discovery'
import { SITE_CTA_URL, SITE_CTA_LABEL } from '@/lib/site-content'
export const dynamicParams = false
export function generateStaticParams() { return SITE_GUIDES.map(guide => ({ slug: guide.slug })) }
export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params
  const guide = SITE_GUIDES.find(item => item.slug === slug)
  return guide ? metadataForPage(guide.title + ' | AI Agentship', guide.description, '/guides/' + slug, true, guideDates(guide)) : { title: 'Guide not found | AI Agentship', robots: { index: false } }
}
export default async function GuidePage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params
  const guide = SITE_GUIDES.find(item => item.slug === slug)
  if (!guide) notFound()
  const dates = guideDates(guide)
  const schema = { '@context': 'https://schema.org', '@graph': [
    { '@type': 'Article', '@id': absoluteUrl('/guides/' + slug + '#article'), headline: guide.title, description: guide.description, articleBody: [guide.answer, ...guide.sections.flatMap(section => section.paragraphs)].join('\n\n'), datePublished: dates.published, dateModified: dates.modified, inLanguage: 'en', mainEntityOfPage: absoluteUrl('/guides/' + slug), image: absoluteUrl('/opengraph-image'), citation: guide.sources?.map(source => source.url), author: { '@type': 'Organization', name: 'AI Agentship', url: absoluteUrl() }, publisher: { '@type': 'Organization', name: 'AI Agentship', logo: { '@type': 'ImageObject', url: absoluteUrl('/logo.png') } } },
    { '@type': 'BreadcrumbList', itemListElement: [{ '@type': 'ListItem', position: 1, name: 'Home', item: absoluteUrl() }, { '@type': 'ListItem', position: 2, name: 'Guides', item: absoluteUrl('/guides') }, { '@type': 'ListItem', position: 3, name: guide.title, item: absoluteUrl('/guides/' + slug) }] },
  ] }
  return <ContentShell><script type="application/ld+json" dangerouslySetInnerHTML={{ __html: serializeJsonLd(schema) }} /><article className="max-w-4xl mx-auto"><nav aria-label="Breadcrumb" className="text-sm text-muted-foreground mb-8"><Link href="/">Home</Link><span aria-hidden="true"> / </span><Link href="/guides">Guides</Link></nav><p className="section-eyebrow mb-5">Practical FDO guide</p><h1 className="text-4xl sm:text-6xl font-semibold tracking-tight">{guide.title}</h1><p className="text-lg leading-relaxed mt-8 glass-inset p-6 sm:p-8">{guide.answer}</p><p className="text-sm text-muted-foreground mt-5">By AI Agentship · Published <time dateTime={dates.published}>{dates.published}</time> · Updated <time dateTime={dates.modified}>{dates.modified}</time></p><nav aria-label="On this page" className="glass-panel p-6 mt-8"><p className="font-semibold mb-3">In this guide</p><ul className="space-y-2">{guide.sections.map(section => <li key={section.id}><a className="text-accent underline underline-offset-4" href={'#' + section.id}>{section.title}</a></li>)}</ul></nav>{guide.sections.map(section => <section id={section.id} key={section.id} className="!py-8 scroll-mt-28"><h2 className="!text-2xl sm:!text-3xl mb-5">{section.title}</h2>{section.paragraphs.map(paragraph => <p key={paragraph} className="text-muted-foreground leading-relaxed mt-4">{paragraph}</p>)}</section>)}<section className="glass-inset p-6 sm:p-8 !mt-5"><h2 className="!text-2xl mb-5">Implementation checklist</h2><ol className="list-decimal pl-5 space-y-3">{guide.checklist.map(item => <li key={item}>{item}</li>)}</ol></section>{guide.sources?.length ? <section className="!py-8"><h2 className="!text-2xl mb-5">Sources and further reading</h2><ul className="space-y-3">{guide.sources.map(source => <li key={source.url}><a className="text-accent underline underline-offset-4" href={source.url}>{source.title}</a></li>)}</ul></section> : null}<div className="flex flex-wrap gap-3 mt-8"><a href={SITE_CTA_URL} target="_blank" rel="noopener noreferrer" className="glass-button glass-button--primary">{SITE_CTA_LABEL}</a><Link href="/#pricing" className="glass-button">Explore plans and support</Link><a href={'/guides/' + slug + '.md'} className="glass-button">Read as Markdown</a></div><aside className="mt-12"><h2 className="!text-2xl mb-5">Keep learning</h2><ul className="space-y-3">{relatedGuides(guide).map(item => <li key={item.slug}><Link className="text-accent underline underline-offset-4" href={'/guides/' + item.slug}>{item.title}</Link></li>)}</ul></aside></article></ContentShell>
}
