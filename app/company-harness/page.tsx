import type { Metadata } from 'next'
import Link from 'next/link'
import { ContentShell } from '@/components/content-shell'
import { BOOKING_URL, BRAND } from '@/lib/offer'
import { metadataForPage } from '@/lib/seo'

export const metadata: Metadata = metadataForPage(
  `Company Harness | ${BRAND.name}`,
  'Company Harness infrastructure deploys department-wide AI Strategy Analysts on an owned Company Brain, Role-Specific Skills Packs, Governed MCP Tool Mesh, Sandboxed Agent Computer, and One-Click Approval Gates.',
  '/company-harness',
)

const analysts = [
  {
    title: 'Executive Strategy',
    body: 'Turns call transcripts, board decks, market intelligence, and firm frameworks into two-page decision drafts with assumptions, risks, owners, dates, and source citations. Evaluate output against clarity, correctness, completeness, calibration, and reviewer time saved.',
    tag: 'company-brain/frameworks.md',
  },
  {
    title: 'Sales & Revenue Strategy',
    body: 'Builds cited account trackers, pipeline diagnostics, objection maps, proposal strategy, and priced SOW drafts. Track qualified pipeline, cycle time, win rate, rework, and approval latency, not just text volume.',
    tag: 'skills/sales-strategy.md',
  },
  {
    title: 'Deal & Financial Diligence',
    body: 'Reconciles models, contracts, statements, filings, and data-room evidence; flags exceptions and tie-outs. Score precision, recall, citation accuracy, exception quality, and time to verified output.',
    tag: 'skills/diligence-pack.md',
  },
  {
    title: 'Operations & Client Delivery',
    body: 'Turns transcripts and meeting notes into project scope, workstream plans, briefs, owners, dates, and follow-up queues. Measure completion rate, handoff latency, rework, escalation rate, and cost per completed task.',
    tag: 'skills/operations-brief.md',
  },
]

const layers = [
  ['01. Company Brain (Your IP, Frameworks & Call Wisdom)', 'Permanent memory of SOPs, frameworks, pricing logic, transcripts, firm rules, prior decisions, and evidence.', 'company-brain/frameworks.md'],
  ['02. Strategy Skills Packs (SKILL.md)', 'Repeatable role instructions, rubrics, templates, examples, guardrails, approval thresholds, and handoffs for every agent.', 'skills/diligence-pack.md'],
  ['03. Governed MCP Tool Mesh', 'Permissioned connectors into Drive, Notion, Slack, transcripts, CRM, finance, project tools, and internal data with audit logs.', 'mcp-tools.yml'],
  ['04. Sandboxed Agent Computer', 'Private client-owned runtime for long-running, scheduled, browser, file, and cross-tool work outside employee laptops.', 'agent-computer.md'],
  ['05. One-Click Slack Approval Gates', 'Reviewable drafts with citations, confidence, changes, cost, and risk; approve, reject, or edit before external action.', 'approvals.md'],
]

export default function CompanyHarnessPage() {
  return (
    <ContentShell>
      <header className="page-hero !px-0 !pt-0">
        <span className="section-eyebrow">COMPANY HARNESS INFRASTRUCTURE · DEPARTMENT-WIDE AI STRATEGY ANALYSTS</span>
        <h1 className="mt-3 max-w-4xl">Start with one high-value workflow. Scale to a company-wide knowledge workforce.</h1>
        <p className="mt-6 max-w-3xl text-lg text-slate-600">
          We build the Company Harness that gives every department an AI Strategy Analyst trained on your firm&rsquo;s frameworks, call transcripts, and market intelligence, without adding $200k+ in monthly payroll.
        </p>
        <p className="mt-4 max-w-3xl text-[15px] text-muted-foreground">
          Start with one high-value workflow. Scale to a company-wide knowledge workforce. We build the Company Harness that gives every department an AI Strategy Analyst trained on your firm&rsquo;s frameworks, call transcripts, and market intelligence, without adding $200k+ in monthly payroll.
        </p>
        <div className="mt-7 flex flex-wrap gap-3">
          <Link href="/harness-audit" className="glass-button glass-button--primary">Take the 60s Company Harness Audit →</Link>
          <Link href={BOOKING_URL || 'https://cal.com'} className="glass-button">Book 15-Min Scoping Call</Link>
        </div>
      </header>

      <section className="!py-16" aria-labelledby="analysts-h">
        <div className="mx-auto max-w-7xl rounded-2xl border border-slate-200 bg-white p-6 shadow-sm md:p-10">
          <span className="section-eyebrow">AI Strategy Analyst Agents</span>
          <h2 id="analysts-h" className="mt-3">How One Company Harness Powers Every Department&rsquo;s Strategy Analyst</h2>
          <p className="mt-4 max-w-3xl text-muted-foreground">
            AI Departments, not AI Employees. One shared harness can run multiple role-specific analysts with different job descriptions, evidence standards, tool permissions, numeric checks, approval thresholds, and cost targets. Owned infrastructure, no lock-in.
          </p>
          <div className="mt-10 grid gap-6 md:grid-cols-2 lg:grid-cols-4">
            {analysts.map((a) => (
              <article key={a.title} className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm transition hover:-translate-y-1 hover:border-slate-900">
                <span className="rounded-md border border-slate-200 bg-slate-50 px-2 py-1 text-[11px] font-mono text-slate-600">{a.tag}</span>
                <h3 className="mt-4 text-lg font-semibold">{a.title}</h3>
                <p className="mt-3 text-[14px] leading-relaxed text-muted-foreground">{a.body}</p>
                <div aria-hidden="true" className="mt-5 rounded-xl border border-slate-200 bg-slate-50 p-3 font-mono text-[11px] text-slate-500">
                  Slack approval card: Approve · Edit · Reject
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="!py-16" aria-labelledby="layers-h">
        <div className="mx-auto max-w-7xl rounded-2xl border border-slate-200 bg-white p-6 shadow-sm md:p-10">
          <span className="section-eyebrow">7-Day Deployment</span>
          <h2 id="layers-h" className="mt-3">Inside the 5-Layer Company Harness Architecture</h2>
          <div className="mt-10 grid gap-6 md:grid-cols-2 lg:grid-cols-5">
            {layers.map(([title, body, tag]) => (
              <article key={title} className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
                <span className="font-mono text-[11px] text-slate-500">{tag}</span>
                <h3 className="mt-4 text-base font-semibold">{title}</h3>
                <p className="mt-3 text-[14px] leading-relaxed text-muted-foreground">{body}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="!py-16" aria-labelledby="expansion-h">
        <div className="mx-auto max-w-5xl rounded-2xl border border-slate-200 bg-white p-8 shadow-lg">
          <span className="section-eyebrow">Expansion Path</span>
          <h2 id="expansion-h" className="mt-3">Workflow 1 → Company-Wide Workforce → Phase 2 ADP</h2>
          <div className="mt-8 grid gap-6 md:grid-cols-3">
            <Step n="Week 1" title="Deploy your first high-value AI Strategy Analyst" body="$5,000. One workflow, cited outputs, approvals, evaluation rubric, and working harness. Measure cost per completed task and quality before expanding." />
            <Step n="Month 1" title="Expand across every department" body="$10,000. Reuse Company Brain and governed tools; add role-specific skills, agents, evaluations, and metrics. Compare output quality, latency, rework, and cost per completed task." />
            <Step n="Phase 2" title="Add high-volume PDF & financial tie-out harnesses" body="ADP Document Harness. Add /adp and /document-audit for bounding-box proof, PDF reconciliation, and financial evidence." />
          </div>
          <div className="mt-8 flex flex-wrap gap-3">
            <Link href="/adp" className="glass-button glass-button--primary">Explore ADP</Link>
            <Link href="/document-audit" className="glass-button">Run 60s Document Workflow Audit</Link>
          </div>
        </div>
      </section>
    </ContentShell>
  )
}

function Step({ n, title, body }: { n: string; title: string; body: string }) {
  return (
    <div className="rounded-xl border border-slate-200 bg-slate-50 p-5">
      <p className="text-[12px] font-semibold uppercase tracking-wide text-slate-500">{n}</p>
      <h3 className="mt-2 text-lg font-semibold">{title}</h3>
      <p className="mt-3 text-[14px] leading-relaxed text-muted-foreground">{body}</p>
    </div>
  )
}
