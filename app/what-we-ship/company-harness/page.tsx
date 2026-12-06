import type { Metadata } from 'next'
import Link from 'next/link'
import { ContentShell } from '@/components/content-shell'
import { SlackApprovalCard } from '@/components/slack-approval-card'
import { BRAND } from '@/lib/offer'
import { metadataForPage } from '@/lib/seo'

export const metadata: Metadata = metadataForPage(
  `Company Harness & Agent Factory | ${BRAND.name}`,
  'Company Harness & Agent Factory. Sandboxed compute, MCP tool mesh, Agent Factory, SKILL.md, ADP, Slack approval. 6-layer architecture. 60s Company Harness & Agent Factory Audit.',
  '/what-we-ship/company-harness',
)

const layers = [
  ['01. Company Brain (Shared Knowledge Layer)', 'Shared institutional knowledge, SOPs, transcripts, pricing, past deals, frameworks, permissions, version control.'],
  ['02. The Agent Factory (Role Minting, Rubrics & Eval Engine)', 'Mint, test, version, evaluate, and deploy department-specific AI Strategy Analysts from SKILL.md specs and Company Brain context.'],
  ['03. Departmental Skills Packs (SKILL.md Playbooks)', 'Repeatable instructions, examples, guardrails, approval thresholds, handoffs, and deterministic rubrics.'],
  ['04. Agentic Document Processing (Human-Grade Visual Parsing)', 'Read messy PDFs, scans, tables, contracts, invoices, data rooms, and attach clickable bounding-box citations.'],
  ['05. Governed MCP Tool Mesh & Sandboxed Agent Computer', 'Scoped tools, audit logs, private long-running compute, scheduled jobs, browser work, and safe execution.'],
  ['06. Monochrome Slack Approval Gates', 'Approve, edit, or reject high-stakes actions with cited drafts, verified tie-outs, confidence, cost, and risk.'],
]

export default function CompanyHarnessProductPage() {
  return (
    <ContentShell>
      <header className="page-hero !px-0 !pt-0" aria-labelledby="harness-product-h"><span className="section-eyebrow">LAYER 02 · CORE RUNTIME</span><h1 id="harness-product-h" className="mt-3 max-w-4xl">The Company Harness & Agent Factory: Turn Shared Knowledge into Autonomous AI Departments.</h1><p className="mt-5 max-w-3xl text-lg text-slate-600">Sandboxed compute, MCP connectors, Slack approval gates, and an Agent Factory inside a governed Company Harness. You do not buy brittle single-purpose bots; you install an Agent Factory that mints, evaluates, governs, and deploys role-specific AI Strategy Analysts across every department on demand.</p></header>
      <section className="py-16 px-6" aria-labelledby="factory-h"><div className="mx-auto max-w-7xl rounded-2xl border border-slate-200 bg-white p-6 shadow-sm md:p-10"><span className="section-eyebrow">The Agent Factory Concept</span><h2 id="factory-h" className="mt-3">Instead of buying single-purpose SaaS bots, install an Agent Factory inside private sandboxed compute.</h2><p className="mt-4 max-w-4xl text-[15px] leading-relaxed text-muted-foreground">New Strategy Analysts are minted from SKILL.md specs, tested against deterministic rubrics, governed by shared Company Brain context and MCP permissions, and deployed to Slack in hours. Evaluation, versioning, escalation, and cost tracking are part of the runtime.</p></div></section>
      <section className="py-16 px-6" aria-labelledby="architecture-h"><div className="mx-auto max-w-7xl rounded-2xl border border-slate-200 bg-white p-6 shadow-sm md:p-10"><span className="section-eyebrow">6-Layer Architecture Deep Dive</span><h2 id="architecture-h" className="mt-3">Interactive accordion.</h2><div className="mt-6 space-y-3">{layers.map(([title, body]) => <details key={title} className="rounded-xl border border-slate-200 bg-white p-4 shadow-sm"><summary className="cursor-pointer font-semibold text-slate-900">{title}</summary><p className="mt-3 text-[14px] leading-relaxed text-muted-foreground">{body}</p></details>)}</div></div></section>
      <section className="py-16 px-6" aria-labelledby="slack-h"><div className="mx-auto max-w-7xl rounded-2xl border border-slate-200 bg-white p-6 shadow-sm md:p-10"><span className="section-eyebrow">Live Slack Approval Card Mockup</span><h2 id="slack-h" className="mt-3">Interactive preview. Click Approve, Edit, or Reject.</h2><p className="mt-3 max-w-3xl text-[14.5px] leading-relaxed text-muted-foreground">Sample Strategy Analyst memo with clickable citations. Nothing external sends before human approval.</p><SlackApprovalCard /></div></section>
      <section className="py-16 px-6"><div className="mx-auto max-w-3xl rounded-2xl border border-slate-200 bg-white p-8 text-center shadow-lg"><h2>Map your Agent Factory.</h2><Link href="/audits/company-harness" className="glass-button glass-button--primary mt-6">Run the 60s Company Harness Audit →</Link></div></section>
    </ContentShell>
  )
}
