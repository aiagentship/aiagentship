import type { Metadata } from 'next'
import Link from 'next/link'
import { notFound } from 'next/navigation'
import { ContentShell } from '@/components/content-shell'
import { GUIDES, getGuide } from '@/content/guides'
import { BRAND, absoluteUrl } from '@/lib/offer'
import { serializeJsonLd } from '@/lib/site-discovery'
import { metadataForPage } from '@/lib/seo'

type Props = { params: Promise<{ slug: string }> }
export const dynamicParams = false
export const generateStaticParams = () => GUIDES.map((g) => ({ slug: g.slug }))

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params
  const g = getGuide(slug)
  if (!g) return {}
  return metadataForPage(`${g.title} | ${BRAND.name}`, g.answer, `/workflows/guides/${g.slug}`)
}

export default async function GuidePage({ params }: Props) {
  const { slug } = await params
  const g = getGuide(slug)
  if (!g) notFound()
  const url = absoluteUrl(`/workflows/guides/${g.slug}`)
  const jsonLd = { '@context': 'https://schema.org', '@graph': [{ '@type': 'TechArticle', headline: g.title, description: g.answer, url }, { '@type': 'FAQPage', mainEntity: [{ '@type': 'Question', name: g.title, acceptedAnswer: { '@type': 'Answer', text: g.answer } }] }, { '@type': 'BreadcrumbList', itemListElement: [{ '@type': 'ListItem', position: 1, name: 'Workflows', item: absoluteUrl('/workflows') }, { '@type': 'ListItem', position: 2, name: 'Guides', item: absoluteUrl('/workflows/guides') }, { '@type': 'ListItem', position: 3, name: g.title, item: url }] }] }

  return (
    <ContentShell>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: serializeJsonLd(jsonLd) }} />
      <header className="page-hero !px-0 !pt-0" aria-labelledby="guide-h"><span className="section-eyebrow">Long-form AEO/SEO Authority Article</span><h1 id="guide-h" className="mt-3 max-w-4xl break-words">{g.title}</h1><p className="mt-5 max-w-3xl text-lg text-slate-600">{g.answer}</p></header>
      <section className="py-12 px-6" aria-labelledby="answer-h"><div className="mx-auto max-w-5xl space-y-6 rounded-2xl border border-slate-200 bg-white p-6 shadow-sm md:p-10"><h2 id="answer-h" className="sr-only">Direct answer</h2><p className="text-[15px] leading-relaxed text-muted-foreground">{g.answer}</p>{g.body.map((p, i) => <p key={i} className="text-[15px] leading-relaxed text-muted-foreground">{p}</p>)}<div className="overflow-x-auto rounded-xl border border-slate-200"><table className="w-full text-left text-[13px]"><thead><tr className="border-b border-slate-200 bg-slate-50"><th className="p-3">Approach</th><th className="p-3">Meaning</th></tr></thead><tbody>{g.table.map((r) => <tr key={r.left} className="border-b border-slate-200"><td className="p-3 font-semibold">{r.left}</td><td className="p-3 text-muted-foreground">{r.right}</td></tr>)}</tbody></table></div><pre className="max-w-full overflow-x-auto whitespace-pre-wrap break-words rounded-xl border border-slate-200 bg-slate-50 p-4 font-mono text-[12px] text-slate-700">{g.architecture}</pre><Link href="/diagnostics/ai-native-ops" className="glass-button glass-button--primary">Audit Your Service-as-Software Potential →</Link></div></section>
    </ContentShell>
  )
}
