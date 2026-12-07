import Link from 'next/link'
import { HomepageAuditWidget } from '@/components/homepage-audit-widget'
import { CompanyHarnessFaq } from '@/components/company-harness-faq'
import { CompanyHarnessPillars } from '@/components/company-harness-pillars'
import { CalibrationLoop } from '@/components/calibration-loop'
import { AlertTriangle, ClipboardList, Search } from 'lucide-react'

const analysts = [
  {
    title: 'Operations & Project Management Expert',
    body: 'Reads signed SOWs, kickoff transcripts, and project threads to track milestones, catch scope creep, and draft client status briefs. Measure completion rate, unbilled scope caught, handoff latency, rework, escalation rate, and cost per completed task.',
    tag: 'skills / pm-operations-expert.md',
    badge: 'FLAGSHIP LAUNCH WORKFLOW · SERVICE FIRMS',
    uses: 'Company Brain + Agent Factory',
  },
  {
    title: 'Executive & Corporate Intelligence Expert',
    body: 'Synthesizes cross-department KPIs, board metrics, and market intelligence into two-page decision drafts in Slack. Evaluate clarity, correctness, completeness, calibration, citation quality, reviewer time saved, and cost per completed task.',
    tag: 'company-brain / exec-expert.md',
    uses: 'Company Brain + Agent Factory',
  },
  {
    title: 'Deal, RFP & Revenue Expert Agent',
    body: 'Turns 15-minute discovery calls, CRM data, and past proposals into cited account research trackers and priced SOWs. Track pipeline quality, win rate, cycle time, rework, approval latency, and cost per completed task.',
    tag: 'skills / sales-strategy.md',
    href: '/what-we-ship/company-brain',
    uses: 'Company Brain + Agent Factory',
  },
  {
    title: 'Financial Tie-Out & Diligence Expert (ADP)',
    body: 'Audits financial statements, invoices, and data rooms into verified diligence packs with clickable PDF bounding-box citations. Score numeric accuracy, tie-out quality, exception detection, citation accuracy, rework, and verified output time.',
    tag: 'skills / diligence-pack.md',
    uses: 'Company Brain + ADP',
  },
]

const harnessLayers = [
  ['01. Company Brain (Shared Knowledge Layer)', 'Permissioned, version-controlled Markdown and graph memory synced from Drive, Notion, and transcripts.', 'Zero context repetition; every agent operates from verified firm truth.'],
  ['02. Model Router, Precision RAG & Fine-Tuning', 'Combines governed hybrid retrieval over your live Company Brain with task-level routing across frontier models and domain-tuned open-weight models, using fine-tuning only where edge-case accuracy or unit economics justify it.', 'Grounded answers from live company truth, with specialist accuracy only where evaluation proves it pays.'],
  ['03. Sandboxed Agent Computer (Long-Running Runtime)', 'Isolated, client-owned Linux compute environments for multi-hour background research, code execution, and browser tasks.', 'Agents finish heavy analytical work without touching your local machines.'],
  ['04. The Agent Factory (Model + Brain Calibration Engine)', 'Meta-system that mints Domain-Trained Expert Agents by pairing domain-tuned models with industry-specific Company Brain schemas, SKILL.md playbooks, and HITL feedback loops.', 'Every approval or edit in Slack & Telegram sharpens both your Company Brain and your underlying model.'],
  ['05. Departmental Skills Packs (SKILL.md Playbooks)', 'Modular role instructions, pricing boundaries, escalation rules, and domain rubrics stored as plain text.', 'Predictable, repeatable outputs that follow your exact house style every time.'],
  ['06. Governed MCP Tool Mesh (Zero-Migration Connectors)', 'Read/write Model Context Protocol bridges into Slack & Telegram, Drive, CRM, ERP, and internal databases with full audit logs.', 'Agents work inside your existing stack with zero rip-and-replace migration.'],
  ['07. Deterministic Verification & FinOps Guardrails', 'Automated math checks, citation validators, rate limits, and per-task cost tracking.', 'Eliminates silent hallucinations and prevents runaway API bills.'],
  ['08. Slack & Telegram Approval Gates (Human-in-the-Loop)', 'One-click Approve, Edit, or Reject cards with clickable citations. Every human edit or rejection feeds directly back into the agent training loop.', 'Humans stay in command of every external email, SOW, or financial sign-off, and corrections make the next run sharper.'],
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
                SERVICE-AS-SOFTWARE · COMPANY BRAIN · FINE-TUNED EXPERT AGENTS
              </span>

              <h1 id="hero-h" className="hero-title mt-5 max-w-4xl text-3xl font-bold tracking-tight md:text-5xl">
                Generic AI writes MBA fluff. Give every agent a shared Company Brain, fine-tune them on your domain, and deploy Expert Agents across every department.
              </h1>

              <p className="hero-lede mt-5 max-w-3xl text-base text-slate-600 md:text-lg">
                Built for firms scaling Service-as-Software. Our Forward Deployed Operators embed into your stack to pair fine-tuned models with a governed Company Brain and sandboxed Harness, delivering verified, human-approved work in Slack and Telegram within 5-7 days.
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
                  'Service-as-Software Delivery',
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
              <HomepageAuditWidget />
            </div>
          </div>
        </div>
      </section>

      <CompanyHarnessPillars />

      <section className="py-20 px-6" aria-labelledby="calibration-h">
        <div className="mx-auto max-w-7xl rounded-2xl border border-slate-200 bg-white p-6 shadow-sm md:p-10">
          <span className="section-eyebrow">Task-and-Workflow Training Loops · HITL Calibration</span>
          <h2 id="calibration-h" className="mt-3">How We Build Domain-Trained Experts (The Calibration Loop)</h2>
          <p className="mt-3 max-w-4xl text-[15px] leading-relaxed text-muted-foreground">We either train agents on your existing domain knowledge or build domain-specific knowledge architectures from scratch, tailored to the exact task and workflow. Then the loop keeps improving them.</p>
          <CalibrationLoop />
        </div>
      </section>

      <section className="py-20 px-6" aria-labelledby="problem-h">
        <div className="mx-auto max-w-7xl rounded-2xl border border-slate-200 bg-white p-6 shadow-sm md:p-10">
          <span className="section-eyebrow">THE AI WORKFORCE ERA</span>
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
          <span className="section-eyebrow">Section 2 · DEPLOYED IN 5-7 DAYS</span>
          <h2 id="solution-h" className="mt-3">The Solution (Meet Your Domain-Trained Expert Agents)</h2>
          <h3 className="mt-3 text-lg font-semibold">Every Department Gets a Domain-Trained Expert Agent.</h3>
          <p className="mt-4 max-w-4xl text-[15px] leading-relaxed text-muted-foreground">
            We don’t give you a conversational agent. We deploy role-specific AI knowledge workers that execute complex, multi-step research and analysis directly inside your existing Slack and Drive stack.
          </p>
          <div className="mt-8 grid gap-6 md:grid-cols-3">
            <article className="rounded-xl border border-slate-900 bg-white p-6 shadow-sm">
              <span className="inline-block rounded-full border border-slate-200 bg-slate-50 px-2 py-1 text-[10px] font-semibold uppercase tracking-wide text-slate-500">Flagship service-firm wedge</span>
              <h3 className="mt-3 text-lg font-semibold">Card 1: The Project Management &amp; Delivery Expert Agent</h3>
              <p className="mt-3 text-[14px] leading-relaxed text-muted-foreground"><span className="font-semibold text-slate-700">The Job:</span> Reads signed SOWs, kickoff call transcripts, and daily Slack/Telegram threads. Automatically tracks milestones, flags out-of-scope client requests before margin leaks, and drafts weekly client status briefs.</p>
              <p className="mt-3 text-[14px] leading-relaxed text-muted-foreground"><span className="font-semibold text-slate-700">The Output:</span> Cited scope-creep alerts and ready-to-send client status reports delivered in Slack or Telegram. Your senior partners click Approve, Edit, or Reject in seconds.</p>
            </article>
            <article className="rounded-xl border border-slate-200 bg-white p-6 shadow-sm">
              <h3 className="text-lg font-semibold">Card 2: The Deal &amp; Sales Expert Agent</h3>
              <p className="mt-3 text-[14px] leading-relaxed text-muted-foreground"><span className="font-semibold text-slate-700">The Job:</span> Reads 50-page RFPs, cross-references them against your historical win/loss data, and drafts a fully cited Go/No-Go decision memo and pricing strategy.</p>
              <p className="mt-3 text-[14px] leading-relaxed text-muted-foreground"><span className="font-semibold text-slate-700">The Output:</span> RFP Go/No-Go memos and cited pricing SOWs delivered in Slack. Your partners click Approve or Request Revision.</p>
            </article>
            <article className="rounded-xl border border-slate-200 bg-white p-6 shadow-sm">
              <h3 className="text-lg font-semibold">Card 3: The Market Intelligence Expert Agent</h3>
              <p className="mt-3 text-[14px] leading-relaxed text-muted-foreground"><span className="font-semibold text-slate-700">The Job:</span> Scrapes competitor websites, reads dense industry reports, and tracks regulatory changes. It synthesizes findings into a weekly State of the Market briefing.</p>
              <p className="mt-3 text-[14px] leading-relaxed text-muted-foreground"><span className="font-semibold text-slate-700">The Output:</span> Competitor &amp; regulatory signal tracking in a structured Notion database, updated and summarized for your executive team every Monday morning.</p>
            </article>
          </div>
        </div>
      </section>

      <section className="py-20 px-6" aria-labelledby="departments-h">
        <div className="mx-auto max-w-7xl rounded-2xl border border-slate-200 bg-white p-6 shadow-sm md:p-10">
          <span className="section-eyebrow">One Company Harness. Every Department Equipped</span>
          <h2 id="departments-h" className="mt-3">4 Departmental Expert Agent Cards</h2>
          <p className="mt-4 max-w-3xl text-lg text-muted-foreground">AI Departments, not AI Employees. Every department starts with one high-value Domain-Trained Expert Agent workflow inside the Company Harness, then scales to a company-wide knowledge workforce.</p>
          <div className="mt-8 grid gap-6 md:grid-cols-2 lg:grid-cols-4">
            {analysts.map((a) => (
              <article key={a.title} className="rounded-xl border border-slate-200 bg-white p-6 shadow-sm transition hover:border-slate-900">
                <span className="rounded-md border border-slate-200 bg-slate-50 px-2 py-1 text-[11px] font-mono text-slate-600">{a.tag}</span>
                {'badge' in a && a.badge ? <span className="mt-3 block rounded-full border border-slate-900 bg-slate-900 px-2 py-1 text-center text-[10px] font-semibold text-white">{a.badge}</span> : null}
                <span className="mt-3 inline-block rounded-full border border-slate-200 bg-white px-2 py-1 text-[10px] font-semibold text-slate-500">Uses: {a.uses}</span>
                <span className="mt-2 inline-block rounded-full border border-slate-200 bg-white px-2 py-1 text-[10px] font-semibold text-slate-500">Eval: HITL Feedback Loop &amp; Edge-Case Accuracy</span>
                <h3 className="mt-4 text-lg font-semibold">{a.title}</h3>
                <p className="mt-3 text-[14px] leading-relaxed text-muted-foreground">{a.body}</p>
                {'href' in a && a.href ? <Link href={a.href} className="mt-4 inline-flex text-[13px] font-semibold text-slate-900 hover:underline">Deploy Company Brain →</Link> : null}
                <div aria-hidden="true" className="mt-5 rounded-xl border border-slate-200 bg-white p-3 font-mono text-[11px] text-slate-500">Slack & Telegram approval card: Approve · Edit · Reject</div>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="py-20 px-6" aria-labelledby="pm-before-after-h">
        <div className="mx-auto max-w-7xl rounded-2xl border border-slate-200 bg-white p-6 shadow-sm md:p-10">
          <span className="section-eyebrow">FLAGSHIP LAUNCH WORKFLOW · SERVICE FIRMS</span>
          <h2 id="pm-before-after-h" className="mt-3">Before vs. After: Project Management Expert Agent</h2>
          <div className="mt-8 grid gap-5 md:grid-cols-2">
            <article className="rounded-xl border border-slate-200 bg-white p-6 shadow-sm">
              <span className="inline-block rounded-full border border-slate-200 bg-slate-50 px-2 py-1 text-[10px] font-semibold uppercase tracking-wide text-slate-500">Before · Manual Service Delivery</span>
              <p className="mt-3 text-[14.5px] leading-relaxed text-muted-foreground">Senior PMs spend 10+ hrs/week chasing Slack threads, missing subtle scope creep in client calls, and manually writing Friday status updates.</p>
            </article>
            <article className="rounded-xl border border-slate-900 bg-white p-6 shadow-sm">
              <span className="inline-block rounded-full border border-slate-900 bg-slate-900 px-2 py-1 text-[10px] font-semibold uppercase tracking-wide text-white">After · Domain-Trained PM Expert Agent</span>
              <p className="mt-3 text-[14.5px] leading-relaxed text-muted-foreground">Connected to your Company Brain (signed SOW + pricing guardrails + call transcripts). Automatically detects a client’s unbilled feature request in Slack, cites Clause 4.2 of the SOW, drafts a polite change-order memo, and sends an Approve · Edit · Reject card to Slack or Telegram.</p>
              <div aria-hidden="true" className="mt-4 rounded-xl border border-slate-200 bg-slate-50 p-3 font-mono text-[11px] leading-relaxed text-slate-500">Slack / Telegram card<br />Scope-creep alert · SOW Clause 4.2<br />Change-order memo attached<br />[ Approve ] [ Edit ] [ Reject ]</div>
            </article>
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
