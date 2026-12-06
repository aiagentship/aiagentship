import type { Metadata } from 'next'
import Link from 'next/link'
import { notFound } from 'next/navigation'
import { ContentShell } from '@/components/content-shell'
import { CopyCode } from '@/components/copy-code'
import { WORKFLOWS, getWorkflow } from '@/content/workflows'
import { BRAND, absoluteUrl } from '@/lib/offer'
import { serializeJsonLd } from '@/lib/site-discovery'
import { metadataForPage } from '@/lib/seo'

type Props = { params: Promise<{ slug: string }> }
export const dynamicParams = false
export const generateStaticParams = () => WORKFLOWS.map((w) => ({ slug: w.slug }))

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params
  const w = getWorkflow(slug)
  if (!w) return {}
  return metadataForPage(`${w.title} | ${BRAND.name}`, w.answer, `/workflows/${w.slug}`)
}

export default async function WorkflowPage({ params }: Props) {
  const { slug } = await params
  const w = getWorkflow(slug)
  if (!w) notFound()
  const auditHref = w.cta === '60s Document Workflow Audit' ? '/audits/document-workflow' : w.cta === '60s Company Brain Audit' ? '/audits/company-brain' : '/audits/company-harness'
  const url = absoluteUrl(`/workflows/${w.slug}`)
  const jsonLd = {
    '@context': 'https://schema.org',
    '@graph': [
      { '@type': 'HowTo', name: w.title, description: w.answer, step: [w.input, w.ingestion, w.reasoning, w.approval, w.output].map((name, i) => ({ '@type': 'HowToStep', position: i + 1, name })) },
      { '@type': 'TechArticle', headline: w.title, description: w.answer, url, keywords: w.badges, articleSection: w.pillar },
      { '@type': 'FAQPage', mainEntity: w.faqs.map((f) => ({ '@type': 'Question', name: f.q, acceptedAnswer: { '@type': 'Answer', text: f.a } })) },
      { '@type': 'BreadcrumbList', itemListElement: [{ '@type': 'ListItem', position: 1, name: 'Workflows', item: absoluteUrl('/workflows') }, { '@type': 'ListItem', position: 2, name: w.title, item: url }] },
    ],
  }

  return (
    <ContentShell>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: serializeJsonLd(jsonLd) }} />
      <header className="page-hero !px-0 !pt-0" aria-labelledby="workflow-h"><p className="text-[11px] font-semibold uppercase tracking-wide text-slate-500">{w.pillar}</p><h1 id="workflow-h" className="mt-3 max-w-4xl break-words">{w.title}</h1><p className="mt-5 max-w-3xl text-lg text-slate-600">{w.answer}</p></header>
      <section className="py-12 px-6" aria-labelledby="quick-h"><div className="mx-auto max-w-5xl rounded-2xl border border-slate-200 bg-white p-6 shadow-sm md:p-8"><span className="section-eyebrow">AEO Quick-Answer Box</span><h2 id="quick-h" className="mt-3">Direct answer</h2><p className="mt-3 text-[15px] leading-relaxed text-muted-foreground">{w.answer}</p></div></section>
      <section className="py-12 px-6"><div className="mx-auto max-w-7xl rounded-2xl border border-slate-200 bg-white p-6 shadow-sm md:p-8"><span className="section-eyebrow">Architecture Stack Badges</span><div className="mt-4 flex flex-wrap gap-2">{w.badges.map((b) => <span key={b} className="rounded-full border border-slate-200 bg-slate-50 px-3 py-1 text-[12px] font-semibold text-slate-600">{b}</span>)}</div><div className="mt-5 grid gap-4 md:grid-cols-2"><div className="rounded-xl border border-slate-200 bg-white p-4"><h3 className="text-sm font-semibold">Required Brain sources</h3><ul className="mt-2 space-y-1 text-[13px] text-muted-foreground">{w.brainSources.map((s) => <li key={s}>{s}</li>)}</ul></div><div className="rounded-xl border border-slate-200 bg-white p-4"><h3 className="text-sm font-semibold">Agent Factory SKILL.md · ADP · MCP</h3><p className="mt-2 text-[13px] text-muted-foreground">{w.skill}.md · {w.adp ? 'ADP parser' : 'Company Brain'} · {w.mcp.join(', ')}</p></div></div></div></section>
      <section className="py-12 px-6" aria-labelledby="pipeline-h"><div className="mx-auto max-w-7xl rounded-2xl border border-slate-200 bg-white p-6 shadow-sm md:p-8"><span className="section-eyebrow">Step-by-Step Execution Pipeline</span><h2 id="pipeline-h" className="mt-3">Input → Ingestion → Agent Reasoning → Slack & Telegram Approval Gate → Output</h2><ol className="mt-6 grid gap-4 md:grid-cols-5">{[w.input, w.ingestion, w.reasoning, w.approval, w.output].map((s, i) => <li key={i} className="rounded-xl border border-slate-200 bg-white p-4"><p className="font-mono text-[11px] text-slate-500">0{i + 1}</p><p className="mt-2 text-[13.5px] leading-relaxed text-muted-foreground">{s}</p></li>)}</ol></div></section>
      <section className="py-12 px-6" aria-labelledby="skill-h"><div className="mx-auto max-w-5xl rounded-2xl border border-slate-200 bg-white p-6 shadow-sm md:p-8"><span className="section-eyebrow">Sample SKILL.md / Prompt Spec Snippet</span><h2 id="skill-h" className="mt-3">Copyable governed spec</h2><CopyCode code={w.skillMd} label="Copy SKILL.md" /></div></section>
      <section className="py-12 px-6"><div className="mx-auto max-w-3xl rounded-2xl border border-slate-200 bg-white p-8 text-center shadow-lg"><h2>Map your Company Brain.</h2><Link href={auditHref} className="glass-button glass-button--primary mt-6">{w.cta} →</Link></div></section>
    </ContentShell>
  )
}
