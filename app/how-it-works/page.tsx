import type { Metadata } from 'next'
import { ContentShell } from '@/components/content-shell'
import { BRAND } from '@/lib/offer'
import { metadataForPage } from '@/lib/seo'

export const metadata: Metadata = metadataForPage(`How It Works | ${BRAND.name}`, '5-7 day Company Brain and Company Harness delivery. Forward-deployed engineering inside your stack. Zero rip-and-replace. Slack & Telegram approval.', '/how-it-works')

const steps = [
  ['Day 1-2', 'Audit & Connectors', 'Map sources, scope access, connect Drive, Notion, Slack & Telegram, transcripts, PDFs, spreadsheets.'],
  ['Day 3-4', 'Structure & Permissions', 'Build permissioned Company Brain markdown/graph, SKILL.md playbooks, schemas, rules, owners, confidentiality.'],
  ['Day 5-7', 'Live Rollout', 'Wire governed MCP, Agent Factory, sandboxed compute, verification, Slack & Telegram approval, evaluate, handoff.'],
]

export default function HowItWorksPage() {
  return (
    <ContentShell>
      <header className="page-hero !px-0 !pt-0"><span className="section-eyebrow">How It Works</span><h1 className="mt-3">5-7 days. Forward-deployed inside your stack.</h1><p className="mt-5 max-w-3xl text-lg text-muted-foreground">Forward-Deployed Engineering. We build inside your existing tools with zero rip-and-replace. No data migration. No need to replace Drive, Notion, Slack, Telegram, CRM, ERP, or existing workflows.</p></header>
      <section className="py-16 px-6"><div className="mx-auto max-w-7xl rounded-2xl border border-slate-200 bg-white p-6 shadow-sm md:p-10"><div className="grid gap-4 md:grid-cols-3">{steps.map(([n, title, body]) => <article key={n} className="rounded-xl border border-slate-200 bg-white p-5 shadow-sm"><p className="font-mono text-[12px] text-slate-500">{n}</p><h2 className="mt-2 text-lg font-semibold">{title}</h2><p className="mt-3 text-[14px] leading-relaxed text-muted-foreground">{body}</p></article>)}</div></div></section>
      <section className="py-16 px-6"><div className="mx-auto max-w-3xl rounded-2xl border border-slate-200 bg-white p-8 text-center shadow-lg"><h2>Approve high-stakes actions in Slack or Telegram.</h2><p className="mt-3 text-muted-foreground">Cited drafts, verified tie-outs, confidence, cost, risk. Approve, edit, or reject before external action.</p></div></section>
    </ContentShell>
  )
}
