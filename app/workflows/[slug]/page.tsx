import type { Metadata } from 'next'
import Link from 'next/link'
import { notFound } from 'next/navigation'
import { ContentShell } from '@/components/content-shell'
import { CopyCode } from '@/components/copy-code'
import { WORKFLOWS, getWorkflow } from '@/content/workflows'
import { BRAND, absoluteUrl } from '@/lib/offer'
import { serializeJsonLd } from '@/lib/site-discovery'
import { metadataForPage } from '@/lib/seo'

const INDUSTRY_SLUG: Record<string, string> = {
  'PE / VC': 'pe-vc-deal-teams',
  'Accounting & Audit': 'accounting-tax-audit',
  'Consulting & Agencies': 'consulting-advisory',
  'Legal & Compliance': 'legal-compliance',
  'B2B Revenue': 'b2b-sales-revops',
}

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
  const related = [...WORKFLOWS.filter((x) => x.slug !== w.slug && x.pillar === w.pillar), ...WORKFLOWS.filter((x) => x.slug !== w.slug && x.pillar !== w.pillar)].slice(0, 3)
  const rubric = ['Job completion against the stated output', 'Numeric accuracy and reconciled totals', 'Citation precision and source-region correctness', 'Evidence completeness and calibration', 'Rework and reviewer time', 'Approval latency and escalation rate', 'Cost per completed task']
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
      <section className="py-12 px-6" aria-labelledby="pipeline-h"><div className="mx-auto max-w-7xl rounded-2xl border border-slate-200 bg-white p-6 shadow-sm md:p-8"><span className="section-eyebrow">Step-by-Step Execution Pipeline</span><h2 id="pipeline-h" className="mt-3">Input → Ingestion → Agent Reasoning → Slack & Telegram Approval Gate → Output</h2><ol className="mt-6 grid gap-4 md:grid-cols-5">{[w.input, w.ingestion, w.reasoning, w.approval, w.output].map((s, i) => <li key={i} className="rounded-xl border border-slate-200 bg-white p-4"><p className="font-mono text-[11px] text-slate-500">0{i + 1}</p><p className="mt-2 text-[13.5px] leading-relaxed text-muted-foreground">{s}</p></li>)}</ol>
          <div className="mt-6 rounded-xl border border-slate-200 bg-slate-50 p-4">
            <p className="text-[11px] font-semibold uppercase tracking-wide text-slate-500">Training &amp; Feedback Loop</p>
            <p className="mt-2 text-[13.5px] leading-relaxed text-muted-foreground">Every HITL decision on <code>{w.skill}.md</code> is captured: approval, edit, rejection, exception flag, and edge-case override feed the Company Brain and the golden evaluation set. The next run is calibrated against those examples.</p>
          </div></div></section>
      <section className="py-12 px-6" aria-labelledby="skill-h"><div className="mx-auto max-w-5xl rounded-2xl border border-slate-200 bg-white p-6 shadow-sm md:p-8"><span className="section-eyebrow">Sample SKILL.md / Prompt Spec Snippet</span><h2 id="skill-h" className="mt-3">Copyable governed spec</h2><CopyCode code={w.skillMd} label="Copy SKILL.md" /></div></section>
      <section className="py-12 px-6" aria-labelledby="audience-h"><div className="mx-auto max-w-7xl rounded-2xl border border-slate-200 bg-white p-6 shadow-sm md:p-8"><span className="section-eyebrow">Who This Is For</span><h2 id="audience-h" className="mt-3">Built for teams where the output has to survive scrutiny.</h2><div className="mt-5 flex flex-wrap gap-2">{w.industries.map((industry) => <Link key={industry} href={INDUSTRY_SLUG[industry] ? `/who-we-serve/${INDUSTRY_SLUG[industry]}` : '/who-we-serve'} className="rounded-full border border-slate-200 bg-slate-50 px-3 py-1 text-[12px] font-semibold text-slate-600 hover:border-slate-900">{industry}</Link>)}</div><p className="mt-4 max-w-4xl text-[14.5px] leading-relaxed text-muted-foreground">Operators get a cited draft, not a blank page. Reviewers get source regions and reconciled numbers, not a wall of confident prose. Owners keep permissions, approval, and cost control.</p></div></section>
      <section className="py-12 px-6" aria-labelledby="rubric-h"><div className="mx-auto max-w-7xl rounded-2xl border border-slate-200 bg-white p-6 shadow-sm md:p-8"><span className="section-eyebrow">Evaluation Rubric</span><h2 id="rubric-h" className="mt-3">How we judge the agent, not just the text.</h2><ul className="mt-5 grid gap-2 text-[14px] leading-relaxed text-muted-foreground sm:grid-cols-2">{rubric.map((r) => <li key={r} className="rounded-xl border border-slate-200 bg-slate-50 px-4 py-3">{r}</li>)}</ul></div></section>
      <section className="py-12 px-6" aria-labelledby="gate-h"><div className="mx-auto max-w-7xl rounded-2xl border border-slate-200 bg-white p-6 shadow-sm md:p-8"><span className="section-eyebrow">Human-in-the-Loop Gate</span><h2 id="gate-h" className="mt-3">Nothing external leaves without approval in Slack or Telegram.</h2><div className="mt-5 grid gap-4 md:grid-cols-2"><div className="rounded-xl border border-slate-200 bg-slate-50 p-4"><p className="text-[12px] font-semibold text-slate-700">Approval card contains</p><ul className="mt-2 space-y-1 text-[13px] text-muted-foreground"><li>Cited draft and exact source citations</li><li>Verified numbers, tie-outs, and flagged exceptions</li><li>Confidence, assumptions, cost, and risk</li><li>Approve · Edit · Reject controls</li></ul></div><div className="rounded-xl border border-slate-200 bg-white p-4"><p className="text-[12px] font-semibold text-slate-700">Guardrails</p><ul className="mt-2 space-y-1 text-[13px] text-muted-foreground"><li>No invented totals or citations</li><li>Source version and page region retained</li><li>Scoped permissions and audit logs</li><li>Escalation when evidence is missing</li></ul></div></div></div></section>
      <section className="py-12 px-6" aria-labelledby="workflow-faq-h"><div className="mx-auto max-w-5xl rounded-2xl border border-slate-200 bg-white p-6 shadow-sm md:p-8"><span className="section-eyebrow">FAQ</span><h2 id="workflow-faq-h" className="mt-3">Common questions.</h2><div className="mt-5 space-y-3">{w.faqs.map((f) => <details key={f.q} className="rounded-xl border border-slate-200 bg-white p-4"><summary className="cursor-pointer font-semibold text-slate-900">{f.q}</summary><p className="mt-2 text-[14px] leading-relaxed text-muted-foreground">{f.a}</p></details>)}</div></div></section>
      <section className="py-12 px-6" aria-labelledby="related-h"><div className="mx-auto max-w-7xl rounded-2xl border border-slate-200 bg-white p-6 shadow-sm md:p-8"><span className="section-eyebrow">Related Workflows</span><h2 id="related-h" className="mt-3">Keep exploring.</h2><div className="mt-5 grid gap-4 md:grid-cols-3">{related.map((r) => <Link key={r.slug} href={`/workflows/${r.slug}`} className="rounded-xl border border-slate-200 bg-white p-4 hover:border-slate-900"><p className="text-[11px] font-semibold uppercase tracking-wide text-slate-500">{r.pillar}</p><p className="mt-1 text-sm font-semibold">{r.title}</p></Link>)}</div></div></section>
      <section className="py-12 px-6"><div className="mx-auto max-w-3xl rounded-2xl border border-slate-200 bg-white p-8 text-center shadow-lg"><h2>Map your Company Brain.</h2><p className="mt-3 text-muted-foreground">Start with one high-value workflow. Scale to a company-wide knowledge workforce.</p><Link href={auditHref} className="glass-button glass-button--primary mt-6">{w.cta} →</Link></div></section>
    </ContentShell>
  )
}
