import type { Metadata } from 'next'
import Link from 'next/link'
import { ContentShell } from '@/components/content-shell'
import { GUIDES } from '@/content/guides'
import { BRAND } from '@/lib/offer'
import { metadataForPage } from '@/lib/seo'

export const metadata: Metadata = metadataForPage(`Workflow Guides | ${BRAND.name}`, '8 long-form technical guides on Company Brain, Agent Factory, ADP, bounding-box citations, SKILL.md, Slack & Telegram approval, zero migration.', '/workflows/guides')

export default function GuidesIndexPage() {
  return <ContentShell><header className="page-hero !px-0 !pt-0" aria-labelledby="guides-h"><h1 id="guides-h">Workflow Guides</h1></header><section className="py-12 px-6"><div className="mx-auto max-w-5xl grid gap-4">{GUIDES.map((g) => <Link key={g.slug} href={`/workflows/guides/${g.slug}`} className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm hover:border-slate-900"><h2 className="text-lg font-semibold">{g.title}</h2><p className="mt-2 text-[14px] leading-relaxed text-muted-foreground">{g.answer}</p></Link>)}</div></section></ContentShell>
}
