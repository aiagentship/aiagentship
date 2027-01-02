import type { Metadata } from 'next'
import Link from 'next/link'
import { ContentShell } from '@/components/content-shell'
import { BRAND } from '@/lib/offer'
import { metadataForPage } from '@/lib/seo'
import { AI_DEPARTMENTS } from '@/content/departments'
import { AGENT_USE_CASES } from '@/content/agent-factory'

export const metadata: Metadata = metadataForPage(
  `Company Harness | ${BRAND.name}`,
  'AI Agentship builds Service-as-Software delivery: Forward-Deployed Architects fine-tune models and deploy Domain-Trained Expert Agents on an owned Company Brain inside an 8-Layer Company Harness and Agent Factory, with Model Router, sandboxed compute, governed MCP, ADP, and Slack & Telegram HITL calibration.',
  '/company-harness',
)

const analysts = [
  {
    title: 'Executive & Corporate Intelligence Expert',
    body: 'Turns call transcripts, board decks, market intelligence, and firm frameworks into two-page decision drafts with assumptions, risks, owners, dates, and source citations. Evaluate output against clarity, correctness, completeness, calibration, and reviewer time saved.',
    tag: 'company-brain/frameworks.md',
  },
  {
    title: 'Deal, RFP & Revenue Expert Agent',
    body: 'Builds cited account trackers, pipeline diagnostics, objection maps, proposal strategy, and priced SOW drafts. Track qualified pipeline, cycle time, win rate, rework, and approval latency, not just text volume.',
    tag: 'skills/sales-strategy.md',
  },
  {
    title: 'Financial Tie-Out & Diligence Expert (ADP)',
    body: 'Reconciles models, contracts, statements, filings, and data-room evidence; flags exceptions and tie-outs. Score precision, recall, citation accuracy, exception quality, and time to verified output.',
    tag: 'skills/diligence-pack.md',
  },
  {
    title: 'Operations & Scope Governance Expert',
    body: 'Turns transcripts and meeting notes into project scope, workstream plans, briefs, owners, dates, and follow-up queues. Measure completion rate, handoff latency, rework, escalation rate, and cost per completed task.',
    tag: 'skills/operations-brief.md',
  },
]

const layers = [
  ['01. Company Brain (Shared Knowledge Layer)', 'Permissioned, version-controlled Markdown and graph memory synced from Drive, Notion, Slack & Telegram, and transcripts.', 'company-brain/frameworks.md'],
  ['02. Model Router, Precision RAG & Fine-Tuning', 'Combines governed hybrid retrieval over your live Company Brain with task-level routing across frontier models and domain-tuned open-weight models, using fine-tuning only where edge-case accuracy or unit economics justify it.', 'precision-rag.md'],
  ['03. Sandboxed Agent Computer (Long-Running Runtime)', 'Isolated, client-owned Linux compute environments for multi-hour background research, code execution, and browser tasks.', 'agent-computer.md'],
  ['04. The Agent Factory (Model + Brain Calibration Engine)', 'Pairs domain-tuned models with Company Brain schemas, SKILL.md playbooks, and HITL feedback loops to mint and recalibrate Expert Agents.', 'agent-factory.md'],
  ['05. Departmental Skills Packs (SKILL.md Playbooks)', 'Modular role instructions, pricing boundaries, escalation rules, and domain rubrics stored as plain text.', 'skills/diligence-pack.md'],
  ['06. Governed MCP Tool Mesh (Zero-Migration Connectors)', 'Read/write Model Context Protocol bridges into Slack & Telegram, Drive, CRM, ERP, and internal databases with full audit logs.', 'mcp-tools.yml'],
  ['07. Deterministic Verification & FinOps Guardrails', 'Automated math checks, citation validators, rate limits, and per-task cost tracking.', 'verification-finops.md'],
  ['08. Slack & Telegram Approval Gates (Human-in-the-Loop)', 'One-click Approve, Edit, or Reject cards with clickable citations. Every edit or rejection feeds the agent training loop.', 'approvals.md'],
]

export default function CompanyHarnessPage() {
  return (
    <ContentShell>
      <header className="page-hero page-hero--center !px-0 !pt-0">
        <span className="section-eyebrow">PILLAR 02 · AGENT FACTORY HARNESS · FORWARD DEPLOYED OPERATORS</span>
        <h1 className="mt-3 max-w-4xl">Start with one high-value workflow. Scale to a company-wide knowledge workforce.</h1>
        <p className="mt-6 max-w-3xl text-lg text-slate-600">
          We build the Company Harness that gives every department a Domain-Trained Expert Agent trained on your firm&rsquo;s frameworks, call transcripts, and market intelligence, without adding payroll.
        </p>
        <p className="mt-4 max-w-3xl text-[15px] text-muted-foreground">
          One shared Company Brain, a Model Router across frontier and private open models, sandboxed compute, an Agent Factory that mints and evaluates departmental analysts, governed MCP tools, deterministic verification, and Slack or Telegram approval gates. Agentic Document Processing stays a separate pillar.
        </p>
        <div className="mt-7 flex flex-wrap gap-3">
          <Link href="/diagnostics/ai-native-ops" className="glass-button glass-button--primary">Audit Your Service-as-Software Potential →</Link>
          <Link href="/what-we-ship/company-harness" className="glass-button">Explore the Company Harness →</Link>
        </div>
      </header>

      <section className="!py-16" aria-labelledby="analysts-h">
        <div className="mx-auto max-w-7xl rounded-2xl border border-slate-200 bg-white p-6 shadow-sm md:p-10">
          <span className="section-eyebrow">Domain-Trained Expert Agents</span>
          <h2 id="analysts-h" className="mt-3">How One Company Harness Powers Every Department&rsquo;s Domain-Trained Expert Agent</h2>
          <p className="mt-4 max-w-3xl text-muted-foreground">
            AI Departments, not AI Employees. One shared harness can run multiple role-specific analysts with different job descriptions, evidence standards, tool permissions, numeric checks, approval thresholds, and cost targets. Owned infrastructure, no lock-in.
          </p>
          <div className="mt-6 flex flex-wrap gap-3">
            <Link href="/ai-departments" className="glass-button">Explore all {AI_DEPARTMENTS.length} AI Departments →</Link>
            <Link href="/agent-factory" className="glass-button">Browse {AGENT_USE_CASES.length} Agent Factory Use Cases →</Link>
          </div>
          <div className="mt-10 grid gap-6 md:grid-cols-2 lg:grid-cols-4">
            {analysts.map((a) => (
              <article key={a.title} className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm transition hover:-translate-y-1 hover:border-slate-900">
                <span className="rounded-md border border-slate-200 bg-slate-50 px-2 py-1 text-[11px] font-mono text-slate-600">{a.tag}</span>
                <h3 className="mt-4 text-lg font-semibold">{a.title}</h3>
                <p className="mt-3 text-[14px] leading-relaxed text-muted-foreground">{a.body}</p>
                <div aria-hidden="true" className="mt-5 rounded-xl border border-slate-200 bg-slate-50 p-3 font-mono text-[11px] text-slate-500">
                  Slack & Telegram approval card: Approve · Edit · Reject
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="!py-16" aria-labelledby="layers-h">
        <div className="mx-auto max-w-7xl rounded-2xl border border-slate-200 bg-white p-6 shadow-sm md:p-10">
          <span className="section-eyebrow">5-Day AI-Native Service Firm Sprint</span>
          <h2 id="layers-h" className="mt-3">Inside the 8-Layer Company Harness Architecture</h2>
          <div className="mt-10 grid gap-6 md:grid-cols-2 lg:grid-cols-4">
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
            <Step n="Week 1" title="Deploy your first high-value Domain-Trained Expert Agent" body="One workflow, cited outputs, approvals, evaluation rubric, and working harness. Pricing is on the Pricing page. Measure cost per completed task and quality before expanding." />
            <Step n="Month 1" title="Expand across every department" body="Reuse Company Brain and governed tools; add role-specific skills, agents, evaluations, and metrics. Compare output quality, latency, rework, and cost per completed task." />
            <Step n="Phase 2" title="Add high-volume PDF & financial tie-out harnesses" body="ADP Document Harness. Add /adp for bounding box proof, PDF reconciliation, and financial evidence." />
          </div>
          <div className="mt-8 flex flex-wrap gap-3">
            <Link href="/adp" className="glass-button glass-button--primary">Explore ADP</Link>
            <Link href="/diagnostics/ai-native-ops" className="glass-button">Audit Your Service-as-Software Potential →</Link>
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
