import type { Metadata } from 'next'
import Link from 'next/link'
import { ContentShell } from '@/components/content-shell'
import { SlackApprovalCard } from '@/components/slack-approval-card'
import { AgentFactorySimulator } from '@/components/agent-factory-simulator'
import { CalibrationLoop } from '@/components/calibration-loop'
import { ProblemOutcome } from '@/components/problem-outcome'
import { BRAND } from '@/lib/offer'
import { metadataForPage } from '@/lib/seo'

export const metadata: Metadata = metadataForPage(
  `Company Harness & Agent Factory | ${BRAND.name}`,
  'Company Harness & Agent Factory. Sandboxed Agent Computer, Model Router, MCP, Agent Factory, SKILL.md, deterministic verification, Slack & Telegram. 8-layer architecture. 60s Company Harness & Agent Factory Audit.',
  '/what-we-ship/company-harness',
)

const layers = [
  ['01. Company Brain (Shared Knowledge Layer)', 'Permissioned, version-controlled Markdown & graph memory synced from Drive, Notion, Slack & Telegram, and transcripts.', 'Zero context repetition; every agent operates from verified firm truth.'],
  ['02. Model Router, Precision RAG & Fine-Tuning', 'Combines governed hybrid retrieval over your live Company Brain with task-level routing across frontier models and domain-tuned open-weight models, using fine-tuning only where edge-case accuracy or unit economics justify it.', 'Grounded answers from live company truth, with specialist accuracy only where evaluation proves it pays.'],
  ['03. Sandboxed Agent Computer (Long-Running Runtime)', 'Isolated, client-owned Linux compute environments for multi-hour background research, code execution, and browser tasks.', 'Agents finish heavy analytical work without touching your local machines.'],
  ['04. The Agent Factory (Model + Brain Calibration Engine)', 'Meta-system that mints Domain-Trained Expert Agents by pairing domain-tuned models with industry-specific Company Brain schemas, SKILL.md playbooks, and HITL feedback loops.', 'Every approval or edit in Slack & Telegram sharpens both your Company Brain and your underlying model.'],
  ['05. Departmental Skills Packs (SKILL.md Playbooks)', 'Modular role instructions, pricing boundaries, escalation rules, and domain rubrics stored as plain text.', 'Predictable, repeatable outputs that follow your exact house style every time.'],
  ['06. Governed MCP Tool Mesh (Zero-Migration Connectors)', 'Read/write Model Context Protocol bridges into Slack & Telegram, Drive, CRM, ERP, and internal databases with full audit logs.', 'Agents work inside your existing stack with zero rip-and-replace migration.'],
  ['07. Deterministic Verification & FinOps Guardrails', 'Automated math checks, citation validators, rate limits, and per-task cost tracking.', 'Eliminates silent hallucinations and prevents runaway API bills.'],
  ['08. Slack & Telegram Approval Gates (Human-in-the-Loop)', 'One-click Approve, Edit, or Reject cards with clickable citations. Every human edit or rejection feeds directly back into the agent training loop.', 'Humans stay in command of every external email, SOW, or financial sign-off, and corrections make the next run sharper.'],
] as const

export default function CompanyHarnessProductPage() {
  return (
    <ContentShell>
      <header className="page-hero !px-0 !pt-0" aria-labelledby="harness-product-h"><span className="section-eyebrow">PILLAR 02 · CORE RUNTIME</span><h1 id="harness-product-h" className="mt-3 max-w-4xl">The Company Harness & Agent Factory: Turn Shared Knowledge into Autonomous AI Departments.</h1><p className="mt-5 max-w-3xl text-lg text-slate-600">Sandboxed compute, Model Router, MCP connectors, Slack & Telegram approval gates, and an Agent Factory inside a governed Company Harness. You do not buy brittle single-purpose bots; you install an Agent Factory that mints, evaluates, governs, and deploys role-specific Domain-Trained Expert Agents across every department on demand. Agentic Document Processing remains a separate pillar.</p><div className="mt-7 flex flex-wrap gap-3"><Link href="/diagnostics/ai-native-ops" className="glass-button glass-button--primary">Audit Your Service-as-Software Potential →</Link><Link href="/agent-factory" className="glass-button">Browse 100 Agent Factory Use Cases →</Link><Link href="/ai-departments" className="glass-button">Explore AI Departments →</Link></div></header>
      <section className="py-16 px-6" aria-labelledby="factory-h"><div className="mx-auto max-w-7xl rounded-2xl border border-slate-200 bg-white p-6 shadow-sm md:p-10"><span className="section-eyebrow">The Agent Factory Concept</span><h2 id="factory-h" className="mt-3">Instead of buying single-purpose point tools, install an Agent Factory inside private sandboxed compute.</h2><p className="mt-4 max-w-4xl text-[15px] leading-relaxed text-muted-foreground">New Domain-Trained Expert Agents are minted from SKILL.md specs, tested against deterministic rubrics, governed by shared Company Brain context and MCP permissions, and deployed to Slack or Telegram in hours. Evaluation, versioning, escalation, and cost tracking are part of the runtime.</p></div></section>
      <ProblemOutcome
        problemTitle="You bought tools, but nobody owns the workflow between them."
        problemBody="Agents run without a runtime, approvals happen in email, and nothing captures what the human changed. Each new department role is rebuilt from scratch."
        problems={[
          'Bots without sandboxed compute, scoped tools, or audit logs.',
          'Approvals scattered across email, chat, and someone’s memory.',
          'No evaluation or cost control, so nobody knows what a task really costs.',
          'Every new role restarts the same prompt and permission work.',
        ]}
        outcomeTitle="An Agent Factory that mints, evaluates, and retrains experts."
        outcomeBody="The 8-Layer Harness supplies Model Router, Precision RAG, fine-tuning only where justified, sandboxed compute, governed MCP tools, deterministic checks, FinOps guardrails, and Slack or Telegram approval gates."
        outcomes={[
          'New department experts ship in hours, not hiring cycles.',
          'Every approval, edit, or rejection becomes training data.',
          'Cost per completed task is visible and owned.',
          'Humans stay in command of every external action.',
        ]}
      />

      <section className="py-16 px-6" aria-labelledby="training-loop-h"><div className="mx-auto max-w-7xl rounded-2xl border border-slate-200 bg-white p-6 shadow-sm md:p-10"><span className="section-eyebrow">Task-Based Training &amp; HITL Feedback Loop</span><h2 id="training-loop-h" className="mt-3">How edits in Slack or Telegram update SKILL.md playbooks and golden eval sets.</h2><CalibrationLoop /></div></section>
      <section className="py-16 px-6" aria-labelledby="simulator-h"><div className="mx-auto max-w-7xl rounded-2xl border border-slate-200 bg-white p-6 shadow-sm md:p-10"><span className="section-eyebrow">Interactive Agent Factory Minting Simulator</span><h2 id="simulator-h" className="mt-3">Company Brain + SKILL.md + Model Router → minted analyst → approval card.</h2><AgentFactorySimulator /></div></section>
      <section className="py-16 px-6" aria-labelledby="architecture-h"><div className="mx-auto max-w-7xl rounded-2xl border border-slate-200 bg-white p-6 shadow-sm md:p-10"><span className="section-eyebrow">8-Layer Architecture Deep Dive</span><h2 id="architecture-h" className="mt-3">Outcome-driven 4x2 grid. No ADP inside the Harness stack.</h2><div className="mt-6 grid gap-4 md:grid-cols-2 lg:grid-cols-4">{layers.map(([title, body, outcome]) => <details key={title} className="rounded-xl border border-slate-200 bg-white p-4 shadow-sm"><summary className="cursor-pointer font-semibold text-slate-900">{title}</summary><p className="mt-3 text-[14px] leading-relaxed text-muted-foreground">{body}</p><p className="mt-3 text-[13px] font-semibold text-slate-700"><span className="block text-[11px] uppercase tracking-wide text-slate-500">Outcome</span>{outcome}</p></details>)}</div></div></section>
      <section className="py-16 px-6" aria-labelledby="slack-h"><div className="mx-auto max-w-7xl rounded-2xl border border-slate-200 bg-white p-6 shadow-sm md:p-10"><span className="section-eyebrow">Live Slack &amp; Telegram Approval Card Mockup</span><h2 id="slack-h" className="mt-3">Interactive preview. Click Approve, Edit, or Reject.</h2><p className="mt-3 max-w-3xl text-[14.5px] leading-relaxed text-muted-foreground">Sample Domain-Trained Expert Agent memo with clickable citations. Nothing external sends before human approval.</p><SlackApprovalCard /></div></section>
      <section className="py-16 px-6"><div className="mx-auto max-w-3xl rounded-2xl border border-slate-200 bg-white p-8 text-center shadow-lg"><h2>Map your Agent Factory.</h2><Link href="/diagnostics/ai-native-ops" className="glass-button glass-button--primary mt-6">Audit Your Service-as-Software Potential →</Link></div></section>
    </ContentShell>
  )
}
