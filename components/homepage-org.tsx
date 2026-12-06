import Link from 'next/link'
import { CompanyHarnessAuditQuiz } from '@/components/company-harness-audit-quiz'
import { CompanyHarnessFaq } from '@/components/company-harness-faq'
import { CompanyHarnessPillars } from '@/components/company-harness-pillars'
import { AlertTriangle, ClipboardList, Search } from 'lucide-react'

const analysts = [
  {
    title: 'Executive & Corporate Strategy Analyst',
    body: 'Synthesizes cross-department KPIs, board metrics, and market intelligence into two-page decision drafts in Slack. Evaluate clarity, correctness, completeness, calibration, citation quality, reviewer time saved, and cost per completed task.',
    tag: 'company-brain / strategy-analyst.md',
    uses: 'Company Brain + Agent Factory',
  },
  {
    title: 'Sales & Revenue Strategy Analyst',
    body: 'Turns 15-minute discovery calls, CRM data, and past proposals into cited account research trackers and priced SOWs. Track pipeline quality, win rate, cycle time, rework, approval latency, and cost per completed task.',
    tag: 'skills / sales-strategy.md',
    href: '/what-we-ship/company-brain',
    uses: 'Company Brain + Agent Factory',
  },
  {
    title: 'Deal, Finance & Diligence Analyst (ADP Module)',
    body: 'Audits financial statements, invoices, and data rooms into verified diligence packs with clickable PDF bounding-box citations. Score numeric accuracy, tie-out quality, exception detection, citation accuracy, rework, and verified output time.',
    tag: 'skills / diligence-pack.md',
    uses: 'Company Brain + ADP',
  },
  {
    title: 'Client Delivery & Operations Analyst',
    body: 'Maps call transcripts and SOPs into project scopes, risk trackers, and client readiness briefs automatically. Measure completion rate, handoff latency, rework, escalation rate, customer outcomes, and cost per completed task.',
    tag: 'skills / operations-brief.md',
    uses: 'Company Brain + Agent Factory',
  },
]

const harnessLayers = [
  ['01. Company Brain (Shared Knowledge Layer)', 'Permissioned, version-controlled Markdown and graph memory synced from Drive, Notion, and transcripts.', 'Zero context repetition; every agent operates from verified firm truth.'],
  ['02. Model Router (Frontier & Private Open Models)', 'Task-level routing across Claude, GPT, Gemini, and self-hosted open-weight models with strict token budgets.', 'Maximum reasoning accuracy on complex strategy while cutting inference spend.'],
  ['03. Sandboxed Agent Computer (Long-Running Runtime)', 'Isolated, client-owned Linux compute environments for multi-hour background research, code execution, and browser tasks.', 'Agents finish heavy analytical work without touching your local machines.'],
  ['04. The Agent Factory (Role Minting & Eval Engine)', 'Meta-system that mints, benchmarks, and versions new departmental Strategy Analysts against deterministic rubrics.', 'Spin up new department analysts in hours instead of hiring high-cost headcount.'],
  ['05. Departmental Skills Packs (SKILL.md Playbooks)', 'Modular role instructions, pricing boundaries, escalation rules, and domain rubrics stored as plain text.', 'Predictable, repeatable outputs that follow your exact house style every time.'],
  ['06. Governed MCP Tool Mesh (Zero-Migration Connectors)', 'Read/write Model Context Protocol bridges into Slack & Telegram, Drive, CRM, ERP, and internal databases with full audit logs.', 'Agents work inside your existing stack with zero rip-and-replace migration.'],
  ['07. Deterministic Verification & FinOps Guardrails', 'Automated math checks, citation validators, rate limits, and per-task cost tracking.', 'Eliminates silent hallucinations and prevents runaway API bills.'],
  ['08. Slack & Telegram Approval Gates (Human-in-the-Loop)', 'One-click Approve, Edit, or Reject cards delivered in Slack or Telegram with clickable source citations and confidence scores.', 'Humans stay 100% in command of every external email, SOW, or financial sign-off.'],
]

export function HomepageOrg() {
  return (
    <main id="main-content" tabIndex={-1}>
      <section className="hero-section" aria-labelledby="hero-h">
        <div className="mx-auto max-w-7xl">
          <div className="grid items-center gap-10 lg:grid-cols-[1.05fr_.95fr] lg:gap-14">
            <div className="hero-copy rounded-2xl border border-slate-200 bg-white p-6 shadow-sm md:p-10">
              <span className="layer-tag">
                <span className="layer-dot" />
                COMPANY BRAIN · AGENT FACTORY HARNESS · AGENTIC DOCUMENT PROCESSING
              </span>

              <h1 id="hero-h" className="hero-title mt-5 max-w-4xl text-3xl font-bold tracking-tight md:text-5xl">
                Generic AI writes MBA fluff. Give every agent a shared Company Brain, and deploy an Agent Factory across every department.
              </h1>

              <p className="hero-lede mt-5 max-w-3xl text-base text-slate-600 md:text-lg">
                We deploy your governed Company Brain and sandboxed Company Harness on top of Drive, Notion, and Slack, delivering cited, audit-ready decision drafts directly to Slack or Telegram in 5-7 days.
              </p>

              <div className="mt-5 flex flex-wrap gap-3">
                <Link href="/audits/company-brain" className="glass-button glass-button--primary">
                  Build My Company Brain Blueprint (60s Audit) →
                </Link>
                <Link href="/workflows" className="glass-button">
                  Browse Production Workflows →
                </Link>
              </div>

              <div className="mt-6 flex flex-wrap gap-2" aria-label="Proof">
                {[
                  'Live in 5-7 Days',
                  'Shared Agent Knowledge',
                  'Agent Factory Runtime',
                  'Bounding-Box PDF Citations',
                  '100% Client-Owned Stack',
                ].map((pill) => (
                  <span key={pill} className="glass-chip rounded-full border border-slate-200 bg-white px-3 py-1 text-[12px] font-semibold text-slate-600">
                    {pill}
                  </span>
                ))}
              </div>
            </div>

            <div id="harness-audit" className="hero-visual-wrap scroll-mt-24">
              <CompanyHarnessAuditQuiz compact />
            </div>
          </div>
        </div>
      </section>

      <CompanyHarnessPillars />

      <section className="py-20 px-6" aria-labelledby="problem-h">
        <div className="mx-auto max-w-7xl rounded-2xl border border-slate-200 bg-white p-6 shadow-sm md:p-10">
          <span className="section-eyebrow">THE 2027 REALITY CHECK</span>
          <h2 id="problem-h" className="mt-3">The Problem (Why Generic AI Fails)</h2>
          <h3 className="mt-3 text-lg font-semibold">Raw AI Guesses. Your Business Needs Truth.</h3>
          <p className="mt-4 max-w-4xl text-[15px] leading-relaxed text-muted-foreground">
            Buying a few ChatGPT seats didn’t automate your firm; it just replaced clicking software with typing prompts. When your team asks a generic AI for strategy, they get three things:
          </p>
          <div className="mt-8 grid gap-6 md:grid-cols-3">
            <article className="rounded-xl border border-slate-200 bg-white p-6 shadow-sm">
              <span className="inline-flex h-10 w-10 items-center justify-center rounded-xl border border-slate-200 bg-slate-50 text-slate-700"><Search size={18} aria-hidden="true" /></span>
              <h3 className="mt-4 text-lg font-semibold">The Context Gap</h3>
              <p className="mt-3 text-[14.5px] leading-relaxed text-muted-foreground">Generic AI doesn’t know your firm’s proprietary frameworks, your past winning deals, or your pricing boundaries. It writes plausible-sounding fluff that falls apart on scrutiny.</p>
            </article>
            <article className="rounded-xl border border-slate-200 bg-white p-6 shadow-sm">
              <span className="inline-flex h-10 w-10 items-center justify-center rounded-xl border border-slate-200 bg-slate-50 text-slate-700"><AlertTriangle size={18} aria-hidden="true" /></span>
              <h3 className="mt-4 text-lg font-semibold">The Hallucination Trap</h3>
              <p className="mt-3 text-[14.5px] leading-relaxed text-muted-foreground">Raw models invent citations, break on complex tables, and confidently state wrong numbers. Without deterministic checks, trusting AI is a massive liability.</p>
            </article>
            <article className="rounded-xl border border-slate-200 bg-white p-6 shadow-sm">
              <span className="inline-flex h-10 w-10 items-center justify-center rounded-xl border border-slate-200 bg-slate-50 text-slate-700"><ClipboardList size={18} aria-hidden="true" /></span>
              <h3 className="mt-4 text-lg font-semibold">The Manual Bottleneck</h3>
              <p className="mt-3 text-[14.5px] leading-relaxed text-muted-foreground">Your highest-paid experts are still downloading PDFs, copy-pasting prompts, and manually formatting output into slide decks. The AI isn’t doing the work; it’s just giving them homework.</p>
            </article>
          </div>
        </div>
      </section>

      <section className="py-20 px-6" aria-labelledby="solution-h">
        <div className="mx-auto max-w-7xl rounded-2xl border border-slate-200 bg-white p-6 shadow-sm md:p-10">
          <span className="section-eyebrow">Section 2 · DEPLOYED IN 7 DAYS</span>
          <h2 id="solution-h" className="mt-3">The Solution (Meet Your AI Strategy Analysts)</h2>
          <h3 className="mt-3 text-lg font-semibold">Every Department Gets an AI Strategy Analyst.</h3>
          <p className="mt-4 max-w-4xl text-[15px] leading-relaxed text-muted-foreground">
            We don’t give you a conversational agent. We deploy role-specific AI knowledge workers that execute complex, multi-step research and analysis directly inside your existing Slack and Drive stack.
          </p>
          <div className="mt-8 grid gap-6 md:grid-cols-3">
            <article className="rounded-xl border border-slate-200 bg-white p-6 shadow-sm">
              <h3 className="text-lg font-semibold">Card 1: The Deal &amp; Sales Analyst</h3>
              <p className="mt-3 text-[14px] leading-relaxed text-muted-foreground"><span className="font-semibold text-slate-700">The Job:</span> Reads 50-page RFPs, cross-references them against your historical win/loss data, and drafts a fully cited Go/No-Go decision memo and pricing strategy.</p>
              <p className="mt-3 text-[14px] leading-relaxed text-muted-foreground"><span className="font-semibold text-slate-700">The Output:</span> Delivered in Slack in 3 minutes. Your partners just click Approve or Request Revision.</p>
            </article>
            <article className="rounded-xl border border-slate-200 bg-white p-6 shadow-sm">
              <h3 className="text-lg font-semibold">Card 2: The Market Intelligence Analyst</h3>
              <p className="mt-3 text-[14px] leading-relaxed text-muted-foreground"><span className="font-semibold text-slate-700">The Job:</span> Scrapes competitor websites, reads dense industry reports, and tracks regulatory changes. It synthesizes findings into a weekly State of the Market briefing.</p>
              <p className="mt-3 text-[14px] leading-relaxed text-muted-foreground"><span className="font-semibold text-slate-700">The Output:</span> A structured Notion database of market signals, automatically updated and summarized for your executive team every Monday morning.</p>
            </article>
            <article className="rounded-xl border border-slate-200 bg-white p-6 shadow-sm">
              <h3 className="text-lg font-semibold">Card 3: The Operations &amp; Delivery Analyst</h3>
              <p className="mt-3 text-[14px] leading-relaxed text-muted-foreground"><span className="font-semibold text-slate-700">The Job:</span> Reads messy client onboarding transcripts and project update threads. It identifies scope creep risks, flags stalled deliverables, and drafts the weekly client status report.</p>
              <p className="mt-3 text-[14px] leading-relaxed text-muted-foreground"><span className="font-semibold text-slate-700">The Output:</span> Zero manual data entry. Your human PMs spend their time managing relationships, not updating Jira tickets.</p>
            </article>
          </div>
        </div>
      </section>

      <section className="py-20 px-6" aria-labelledby="departments-h">
        <div className="mx-auto max-w-7xl rounded-2xl border border-slate-200 bg-white p-6 shadow-sm md:p-10">
          <span className="section-eyebrow">One Company Harness. Every Department Equipped</span>
          <h2 id="departments-h" className="mt-3">4 Departmental Analyst Cards</h2>
          <p className="mt-4 max-w-3xl text-lg text-muted-foreground">AI Departments, not AI Employees. Every department starts with one high-value AI Strategy Analyst workflow inside the Company Harness, then scales to a company-wide knowledge workforce.</p>
          <div className="mt-8 grid gap-6 md:grid-cols-2 lg:grid-cols-4">
            {analysts.map((a) => (
              <article key={a.title} className="rounded-xl border border-slate-200 bg-white p-6 shadow-sm transition hover:border-slate-900">
                <span className="rounded-md border border-slate-200 bg-slate-50 px-2 py-1 text-[11px] font-mono text-slate-600">{a.tag}</span>
                <span className="mt-3 inline-block rounded-full border border-slate-200 bg-white px-2 py-1 text-[10px] font-semibold text-slate-500">Uses: {a.uses}</span>
                <h3 className="mt-4 text-lg font-semibold">{a.title}</h3>
                <p className="mt-3 text-[14px] leading-relaxed text-muted-foreground">{a.body}</p>
                {'href' in a && a.href ? <Link href={a.href} className="mt-4 inline-flex text-[13px] font-semibold text-slate-900 hover:underline">Deploy Company Brain →</Link> : null}
                <div aria-hidden="true" className="mt-5 rounded-xl border border-slate-200 bg-white p-3 font-mono text-[11px] text-slate-500">Slack & Telegram approval card: Approve · Edit · Reject</div>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="py-20 px-6" aria-labelledby="factory-band-h">
        <div className="mx-auto grid max-w-7xl gap-4 md:grid-cols-2">
          <Link href="/agent-factory" className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm transition-colors hover:border-slate-900 md:p-8">
            <span className="section-eyebrow">Agent Factory</span>
            <h2 id="factory-band-h" className="mt-3 text-2xl font-semibold">100 use cases. 25 departments.</h2>
            <p className="mt-3 text-[14.5px] leading-relaxed text-muted-foreground">Browse every minted analyst role with its job, Company Brain sources, tools, output, approval gate, and evaluation metric.</p>
            <span className="mt-4 inline-flex text-[13px] font-semibold text-slate-900">Explore the Agent Factory →</span>
          </Link>
          <Link href="/ai-departments" className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm transition-colors hover:border-slate-900 md:p-8">
            <span className="section-eyebrow">AI Departments</span>
            <h2 className="mt-3 text-2xl font-semibold">Every department, one Harness.</h2>
            <p className="mt-3 text-[14.5px] leading-relaxed text-muted-foreground">From leadership to QA, see what each department owns, which analysts get minted, and how its work is evaluated.</p>
            <span className="mt-4 inline-flex text-[13px] font-semibold text-slate-900">See AI Departments →</span>
          </Link>
        </div>
      </section>

      <section className="py-20 px-6" aria-labelledby="harness-layers-h">
        <div className="mx-auto max-w-7xl rounded-2xl border border-slate-200 bg-white p-6 shadow-sm md:p-10">
          <span className="section-eyebrow">Under the Hood: The 8-Layer Company Harness (Installed in 5-7 Days)</span>
          <h2 id="harness-layers-h" className="mt-3">Inside the 8-Layer Company Harness Architecture</h2>
          <div className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {harnessLayers.map(([title, body, outcome]) => (
              <article key={title} className="rounded-xl border border-slate-200 bg-white p-6 shadow-sm">
                <h3 className="text-base font-semibold">{title}</h3>
                <p className="mt-3 text-[14px] leading-relaxed text-muted-foreground">{body}</p>
                <p className="mt-3 text-[13px] font-semibold leading-relaxed text-slate-700"><span className="mb-1 block text-[10px] uppercase tracking-wide text-slate-500">Outcome</span>{outcome}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <CompanyHarnessFaq />
    </main>
  )
}
