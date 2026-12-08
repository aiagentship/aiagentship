import type { CSSProperties } from 'react'
import Link from 'next/link'
import { HomepageAuditWidget } from '@/components/homepage-audit-widget'
import { AgentWorkforceShowcase } from '@/components/agent-workforce-showcase'
import { ArchitectureSpotlight } from '@/components/architecture-spotlight'
import { WhyChooseUs } from '@/components/why-choose-us'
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
    title: 'HR & Talent Operations Expert',
    body: 'Screens candidates against structured criteria, validates pre-joining documents, runs onboarding checklists, and drafts cited performance summaries. Measure time to hire, onboarding completion, review quality, and escalation accuracy.',
    tag: 'skills / hr-talent-operations-expert.md',
    uses: 'Company Brain + Agent Factory',
  },
  {
    title: 'Accounting & Capital Allocation Expert',
    body: 'Reconciles invoices and expenses with deterministic math checks, links delivery hours to talent cost, and models runway and ROI. Score tie-out accuracy, margin detection, citation quality, and sign-off latency.',
    tag: 'skills / accounting-capital-expert.md',
    uses: 'Company Brain + Agent Factory + ADP',
  },
  {
    title: 'Executive & Corporate Intelligence Expert',
    body: 'Synthesizes cross-department KPIs, board metrics, and market intelligence into two-page decision drafts in Slack. Evaluate clarity, correctness, completeness, calibration, citation quality, reviewer time saved, and cost per completed task.',
    tag: 'company-brain / exec-expert.md',
    uses: 'Company Brain + Agent Factory',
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
                <span className="font-tech">[ 01 // AGENTIC INFRASTRUCTURE ]</span>
                <span className="ml-1 hidden sm:inline">SERVICE-AS-SOFTWARE</span>
              </span>

              <h1 id="hero-h" className="hero-title mt-5 max-w-4xl text-4xl font-semibold md:text-5xl lg:text-[3.4rem]">
                Generic AI writes MBA fluff. Give every agent a shared Company Brain, fine-tune them on your domain, and deploy Expert Agents across every department.
              </h1>

              <p className="hero-lede mt-5 max-w-3xl text-base text-slate-600 md:text-lg">
                Built for firms scaling Service-as-Software. Our Forward Deployed Operators embed into your stack to pair fine-tuned models with a governed Company Brain and sandboxed Harness, delivering verified, human-approved work in Slack and Telegram within 5-7 days.
              </p>

              <div className="mt-5 flex flex-wrap gap-3">
                <Link href="/audits/company-brain" className="glass-button glass-button--primary">
                  Map Your Company Brain (60s) →
                </Link>
                <Link href="/workflows" className="glass-button">
                  Explore the File System →
                </Link>
              </div>

              <div className="premium-pipeline mt-7" aria-label="Document to execution pipeline">
                <span className="premium-pipeline__node"><span className="premium-pipeline__dot" style={{ '--node-color': '#8FB8DC' } as CSSProperties} />UNSTRUCTURED_DOCS</span>
                <span className="premium-pipeline__arrow" aria-hidden="true">→</span>
                <span className="premium-pipeline__node"><span className="premium-pipeline__dot" style={{ '--node-color': '#9AD9A8' } as CSSProperties} />COMPANY_BRAIN.MD</span>
                <span className="premium-pipeline__arrow" aria-hidden="true">→</span>
                <span className="premium-pipeline__node"><span className="premium-pipeline__dot" style={{ '--node-color': '#C9A6E8' } as CSSProperties} />AGENT_FACTORY</span>
                <span className="premium-pipeline__arrow" aria-hidden="true">→</span>
                <span className="premium-pipeline__node"><span className="premium-pipeline__dot" style={{ '--node-color': '#0D4A36' } as CSSProperties} />SLACK_APPROVAL</span>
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

      <AgentWorkforceShowcase />

      <ArchitectureSpotlight />

      <WhyChooseUs />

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
          <h2 id="problem-h" className="mt-3">Generic AI Guesses. Your Firm Needs Governed Execution.</h2>
          <p className="mt-4 max-w-4xl text-[15px] leading-relaxed text-muted-foreground">
            Buying chat seats didn’t automate operations, it just gave your senior team more prompt-writing homework.
          </p>
          <div className="mt-8 grid gap-6 md:grid-cols-3">
            <article className="rounded-xl border border-slate-200 bg-white p-6 shadow-sm">
              <span className="inline-flex h-10 w-10 items-center justify-center rounded-xl border border-slate-200 bg-slate-50 text-slate-700"><Search size={18} aria-hidden="true" /></span>
              <h3 className="mt-4 text-lg font-semibold">Siloed Context</h3>
              <p className="mt-3 text-[14.5px] leading-relaxed text-muted-foreground">Generic models don’t know your signed scopes, hiring bars, or margin rules, so every prompt starts from zero.</p>
            </article>
            <article className="rounded-xl border border-slate-200 bg-white p-6 shadow-sm">
              <span className="inline-flex h-10 w-10 items-center justify-center rounded-xl border border-slate-200 bg-slate-50 text-slate-700"><AlertTriangle size={18} aria-hidden="true" /></span>
              <h3 className="mt-4 text-lg font-semibold">Unverified Outputs</h3>
              <p className="mt-3 text-[14.5px] leading-relaxed text-muted-foreground">Without deterministic checks or source citations, raw AI guesses on numbers, policies, and client commitments.</p>
            </article>
            <article className="rounded-xl border border-slate-200 bg-white p-6 shadow-sm">
              <span className="inline-flex h-10 w-10 items-center justify-center rounded-xl border border-slate-200 bg-slate-50 text-slate-700"><ClipboardList size={18} aria-hidden="true" /></span>
              <h3 className="mt-4 text-lg font-semibold">Disconnected Workflows</h3>
              <p className="mt-3 text-[14.5px] leading-relaxed text-muted-foreground">Point conversational agents sit outside your actual delivery, people, and finance loops, leaving senior staff stuck doing manual handoffs.</p>
            </article>
          </div>
        </div>
      </section>

      <section className="py-20 px-6" aria-labelledby="solution-h">
        <div className="mx-auto max-w-7xl rounded-2xl border border-slate-200 bg-white p-6 shadow-sm md:p-10">
          <span className="section-eyebrow">Section 2 · DEPLOYED IN 5-7 DAYS</span>
          <h2 id="solution-h" className="mt-3">The Solution: Meet Your Operating Triad.</h2>
          <h3 className="mt-3 text-lg font-semibold">Three Expert Agents. One Company Harness.</h3>
          <p className="mt-4 max-w-4xl text-[15px] leading-relaxed text-muted-foreground">
            We don’t ship another point conversational agent. We deploy a governed operating triad inside your Company Harness, with shared context, deterministic checks, and one-click approval in Slack or Telegram.
          </p>
          <div className="mt-8 grid gap-6 md:grid-cols-3">
            <article className="rounded-xl border border-slate-900 bg-white p-6 shadow-sm">
              <span className="inline-block rounded-full border border-slate-200 bg-slate-50 px-2 py-1 text-[10px] font-semibold uppercase tracking-wide text-slate-500">01 · DELIVERY &amp; SCOPE</span>
              <h3 className="mt-3 text-lg font-semibold">Project Management Expert Agent</h3>
              <p className="mt-3 text-[14px] leading-relaxed text-muted-foreground"><span className="font-semibold text-slate-700">The Job:</span> Reads signed agreements, kickoff notes, and live team threads to track milestones, catch unbilled scope creep early, and compile weekly client updates.</p>
              <p className="mt-3 text-[14px] leading-relaxed text-muted-foreground"><span className="font-semibold text-slate-700">The Output:</span> Cited scope-creep alerts and ready-to-send status briefs delivered to Slack or Telegram for one-click human approval.</p>
            </article>
            <article className="rounded-xl border border-slate-200 bg-white p-6 shadow-sm">
              <span className="inline-block rounded-full border border-slate-200 bg-slate-50 px-2 py-1 text-[10px] font-semibold uppercase tracking-wide text-slate-500">02 · PEOPLE &amp; ONBOARDING</span>
              <h3 className="mt-3 text-lg font-semibold">HR &amp; Talent Operations Expert Agent</h3>
              <p className="mt-3 text-[14px] leading-relaxed text-muted-foreground"><span className="font-semibold text-slate-700">The Job:</span> Runs structured candidate screening, validates pre-joining documents, orchestrates onboarding checklists, and drafts objective performance summaries from work logs.</p>
              <p className="mt-3 text-[14px] leading-relaxed text-muted-foreground"><span className="font-semibold text-slate-700">The Output:</span> Qualified talent pipelines, automated onboarding trackers, and cited review briefs, escalating hiring, pay, and sensitive people decisions to humans.</p>
            </article>
            <article className="rounded-xl border border-slate-200 bg-white p-6 shadow-sm">
              <span className="inline-block rounded-full border border-slate-200 bg-slate-50 px-2 py-1 text-[10px] font-semibold uppercase tracking-wide text-slate-500">03 · MARGINS &amp; TREASURY</span>
              <h3 className="mt-3 text-lg font-semibold">Accounting &amp; Capital Allocation Expert Agent</h3>
              <p className="mt-3 text-[14px] leading-relaxed text-muted-foreground"><span className="font-semibold text-slate-700">The Job:</span> Reconciles invoices and expenses with deterministic math checks, pairs project delivery hours with talent costs, and models cash runway and ROI.</p>
              <p className="mt-3 text-[14px] leading-relaxed text-muted-foreground"><span className="font-semibold text-slate-700">The Output:</span> Audit-ready close tie-outs, project margin alerts, and capital allocation memos delivered with verifiable citations and human sign-off gates.</p>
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
                <div aria-hidden="true" className="mt-5 rounded-xl border border-slate-200 bg-white p-3 font-mono text-[11px] text-slate-500">Slack & Telegram approval card: Approve · Edit · Reject</div>
              </article>
            ))}
          </div>
          <Link href="/agent-factory" className="mt-6 inline-flex text-[13px] font-semibold text-slate-900 hover:underline">Browse the full Agent Factory catalog →</Link>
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

      <section className="py-20 px-6" aria-labelledby="closing-h">
        <div className="mx-auto max-w-4xl text-center">
          <h2 id="closing-h" className="text-3xl font-semibold tracking-[-.03em] md:text-5xl">Start with one high-value workflow. Scale to a company-wide knowledge workforce.</h2>
          <p className="mt-5 text-[17px] leading-relaxed text-muted-foreground">Forward Deployed Operators. One Company Brain. A Harness you own.</p>
          <div className="mt-8 flex flex-wrap justify-center gap-3">
            <Link href="/audits/company-brain" className="glass-button glass-button--primary">Map Your Company Brain (60s) →</Link>
            <Link href="/workflows" className="glass-button">Explore Production Workflows →</Link>
          </div>
        </div>
      </section>
    </main>
  )
}
