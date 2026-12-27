import Link from 'next/link'
import { EngineeringWindow } from '@/components/engineering-window'
import { AgentWorkforceShowcase } from '@/components/agent-workforce-showcase'
import { ArchitectureSpotlight } from '@/components/architecture-spotlight'
import { WhyChooseUs } from '@/components/why-choose-us'
import { LifecycleLayers } from '@/components/lifecycle-layers'
import { DiagnosticsConsole } from '@/components/diagnostics-console'
import { DeliveryModelShift } from '@/components/delivery-model-shift'
import { CompanyHarnessFaq } from '@/components/company-harness-faq'
import { CompanyHarnessPillars } from '@/components/company-harness-pillars'
import { CalibrationLoop } from '@/components/calibration-loop'
import { AlertTriangle, ClipboardList, Search } from 'lucide-react'

const analysts = [
  {
    title: 'Onboarding',
    pain: 'Work stalls before it starts because client documents, approvals and credentials are missing.',
    accent: '#F0B7A6',
    body: 'Intake, document triage, client request recovery, kickoff brief and billing-line tagging. It turns every new client request into one tracked record with an owner, a deadline and a billing line.',
    tag: 'module / onboarding.md',
    badge: 'MODULE 01 · START HERE',
    uses: 'Company Brain + Harness + ADP',
  },
  {
    title: 'Delivery',
    pain: 'The partner is the router: scope, status, QA and deadlines all land on one desk.',
    accent: '#8FB8DC',
    body: 'Scope-Guard, project coordination, status reporting, QA routing, deadline risk and capacity. It keeps the work inside the SOW and the client informed without a partner in the middle.',
    tag: 'module / delivery.md',
    uses: 'Company Brain + Agent Factory',
  },
  {
    title: 'Handoff',
    pain: 'Hours are delivered, but the invoice cannot prove them.',
    accent: '#C9A6E8',
    body: 'Time reconciliation, billing evidence, invoice QA, collections follow-up and closeout. It turns delivery records into cash without the write-off.',
    tag: 'module / handoff.md',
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

const layerPains = [
  'every agent starts from zero and contradicts the last answer',
  'you overpay for the wrong model and retrieve stale context',
  'work runs on someone’s laptop with no audit trail',
  'every new role is a bespoke build',
  'output style depends on who prompted it',
  'agents get broad access or no access',
  'wrong numbers look confident and spend is invisible',
  'external actions happen without a human record',
]

export function HomepageOrg() {
  return (
    <main id="main-content" tabIndex={-1}>
      <section className="hero-section" aria-labelledby="hero-h">
        <div className="hero-aurora" aria-hidden="true" />
        <div className="mx-auto max-w-7xl">
          <div className="mx-auto max-w-4xl text-center">
            <span className="layer-tag">
              <span className="layer-dot" />
              <span className="font-tech">[ 01 // AI-NATIVE OPERATIONS · DECISION INTELLIGENCE ]</span>
              <span className="ml-1 hidden sm:inline">INTERNAL + EXTERNAL · YOUR INFRASTRUCTURE</span>
            </span>

            <h1 id="hero-h" className="hero-title mx-auto mt-6 max-w-[34ch] font-semibold">
              <span className="font-tech text-[#0D4A36]">AI-Native Operations</span> for document-heavy firms, deployed in your own infrastructure.
            </h1>

            <p className="hero-lede mx-auto mt-6 max-w-3xl text-base text-slate-600 md:text-lg">
              We deploy AI-Native Operations into your internal and external operations: agent-led document operations and file management on a Company Brain and Company Harness you own. Decision intelligence turns live data and documents into verified decisions, and agents carry the work through human approval gates.
            </p>

            <div className="mt-7 flex flex-wrap justify-center gap-3">
              <Link href="/diagnostics/ai-native-ops" className="glass-button glass-button--primary">
                Run AI-Native Ops Diagnostics (3 min) →
              </Link>
            </div>

            <div className="mt-6 flex flex-wrap justify-center gap-2" aria-label="Proof">
              {[
                'AI-Native Ops in 3 minutes',
                'Internal + external operations',
                'Agent-led documents and file management',
                'Human approval on every high-stakes action',
                'Deployed in your own infrastructure',
              ].map((pill) => (
                <span key={pill} className="glass-chip rounded-full border border-slate-200 bg-white px-3 py-1 text-[12px] font-semibold text-slate-600">
                  {pill}
                </span>
              ))}
            </div>
          </div>

          <div id="harness-audit" className="audit-console mx-auto mt-12 w-full scroll-mt-24 px-3 sm:px-0">
            <DiagnosticsConsole initialType="ai_native_readiness" compact />
          </div>

          <div className="mx-auto mt-10 w-full">
            <EngineeringWindow />
          </div>
        </div>
      </section>

      <section className="py-16 px-6" aria-labelledby="framework-h">
        <div className="mx-auto max-w-7xl">
          <div className="mx-auto max-w-3xl text-center">
            <span className="section-eyebrow font-tech">[ 02 // THE FRAMEWORK ]</span>
            <h2 id="framework-h" className="mt-3">Data. Documents. Decisions. Delivery.</h2>
            <p className="mt-4 text-[16px] leading-relaxed text-muted-foreground">Decision intelligence is a chain, not a dashboard. AI-Native Apps are how that chain runs inside your company and out to your clients. We install each link, with the evidence to prove it.</p>
          </div>
          <div className="mt-10 grid gap-4 md:grid-cols-2 lg:grid-cols-4">
            {[
              ['Data', 'Live market, regulatory and internal signals - scraped, licensed or connected.', 'Sources: filings, ad libraries, job posts, CRM, ERP, data rooms'],
              ['Documents', 'Messy PDFs, statements, contracts and dossiers read with bounding-box citations.', 'Evidence: every field traced to a source page'],
              ['Decisions', 'Agents reconcile, draft and rank the options; your people approve in one click.', 'Approval: Slack or Telegram card with the numbers'],
              ['Delivery', 'The approved decision becomes tracked work with an owner, deadline and billing line.', 'Outcome: cycle time, cost per task, margin'],
            ].map(([title, body, detail]) => (
              <article key={title} className="flex flex-col rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
                <p className="font-tech text-[10px] uppercase tracking-[0.18em] text-slate-400">{title}</p>
                <h3 className="mt-2 text-lg font-semibold">{title}</h3>
                <p className="mt-3 flex-1 text-[13.5px] leading-relaxed text-muted-foreground">{body}</p>
                <p className="mt-4 rounded-lg border border-slate-200 bg-slate-50 px-3 py-2 text-[11.5px] leading-relaxed text-slate-600">{detail}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="py-16 px-6" aria-labelledby="three-users-h">
        <div className="mx-auto max-w-7xl">
          <div className="mx-auto max-w-3xl text-center">
            <span className="section-eyebrow font-tech">THREE USERS // ONE FOUNDATION</span>
            <h2 id="three-users-h" className="mt-3">Every AI-Native App serves one of three users.</h2>
            <p className="mt-4 text-[16px] leading-relaxed text-muted-foreground">The same Company Brain and Harness behind all three. What changes is who is on the other side of the interface.</p>
          </div>
          <div className="mt-10 grid gap-4 md:grid-cols-3">
            {[
              ['Internal Apps', 'Your agent team', 'Agent workspace and internal tools to collaborate, and to produce work for the business and clients.', 'User: your team'],
              ['External Apps', 'Your clients, in their tools', 'Agent interfaces in Slack, Telegram, Discord, email and community, connected to the human UI.', 'User: your clients'],
              ['Agent Apps', 'Your clients’ agents', 'MCP tools, AI Plugins, A2A apps and AI Assistants. Custom builds that run long, with the Company Brain as the cog.', 'User: an agent'],
            ].map(([title, user, body, tag]) => (
              <article key={title} className="flex flex-col rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
                <p className="font-tech text-[10px] uppercase tracking-[0.18em] text-slate-400">{tag}</p>
                <h3 className="mt-2 text-lg font-semibold">{title}</h3>
                <p className="mt-1 text-[13px] font-semibold text-[#0D4A36]">{user}</p>
                <p className="mt-3 flex-1 text-[13.5px] leading-relaxed text-muted-foreground">{body}</p>
              </article>
            ))}
          </div>
          <div className="mx-auto mt-6 max-w-4xl rounded-2xl border border-slate-900 bg-white p-6 text-center shadow-sm">
            <p className="text-[15px] font-semibold">Two ways to deliver the outcome</p>
            <p className="mt-2 text-[13.5px] leading-relaxed text-muted-foreground"><span className="font-semibold text-slate-800">Agent to human:</span> an AI agent works with your client to get it done. <span className="ml-2 font-semibold text-slate-800">Agent to agent:</span> the capability is an action their agent calls directly, no human in the middle for routine requests.</p>
          </div>
        </div>
      </section>

      <AgentWorkforceShowcase />

      <DeliveryModelShift />

      <ArchitectureSpotlight />

      <WhyChooseUs />

      <CompanyHarnessPillars />

      <section className="py-20 px-6" aria-labelledby="calibration-h">
        <div className="mx-auto max-w-7xl rounded-2xl border border-slate-200 bg-white p-6 shadow-sm md:p-10">
          <span className="section-eyebrow font-tech">[ 03 // TASK + WORKFLOW TRAINING LOOPS ]</span>
          <h2 id="calibration-h" className="mt-3">Your experts correct the agent. The agent keeps the correction.</h2>
          <p className="mt-3 max-w-4xl text-[15px] leading-relaxed text-muted-foreground">Most AI deployments lose the correction. Ours captures every edit, exception, and rejection into SKILL.md and a golden evaluation set, so the same mistake does not come back next week. We train on your existing domain knowledge or build the knowledge architecture from scratch for the exact task.</p>
          <CalibrationLoop />
        </div>
      </section>

      <section className="py-20 px-6" aria-labelledby="problem-h">
        <div className="mx-auto max-w-7xl rounded-2xl border border-slate-200 bg-white p-6 shadow-sm md:p-10">
          <span className="section-eyebrow font-tech">[ 04 // THE DECISION BOTTLENECK ]</span>
          <h2 id="problem-h" className="mt-3">Your company is not short on intelligence. Decisions are capped by evidence, not models.</h2>
          <p className="mt-4 max-w-4xl text-[15px] leading-relaxed text-muted-foreground">
            Client requests arrive in Slack, email, and calls. SOW terms sit in PDFs. Scope expands quietly. Handoffs wait on missing inputs. Utilization is guessed, rework is discovered late, and invoices go out incomplete.
          </p>
          <p className="mt-4 max-w-full overflow-x-auto rounded-xl border border-slate-200 bg-slate-50 px-4 py-3 font-mono text-[11.5px] whitespace-nowrap text-slate-600">
            MISSING_INPUTS → UNBILLED_SCOPE → DELAYED_DELIVERY → BILLING_ERRORS → SLOW_CASH → MARGIN_EROSION
          </p>
          <div className="mt-8 grid gap-6 md:grid-cols-3">
            <article className="rounded-xl border border-slate-200 bg-white p-6 shadow-sm">
              <span className="inline-flex h-10 w-10 items-center justify-center rounded-xl border border-slate-200 bg-slate-50 text-slate-700"><Search size={18} aria-hidden="true" /></span>
              <h3 className="mt-4 text-lg font-semibold">Stalled Client Inputs</h3>
              <p className="mt-3 text-[14.5px] leading-relaxed text-muted-foreground">Missing documents, approvals, and credentials delay project milestones and delay milestone billing.</p>
            </article>
            <article className="rounded-xl border border-slate-200 bg-white p-6 shadow-sm">
              <span className="inline-flex h-10 w-10 items-center justify-center rounded-xl border border-slate-200 bg-slate-50 text-slate-700"><AlertTriangle size={18} aria-hidden="true" /></span>
              <h3 className="mt-4 text-lg font-semibold">Unbilled Scope &amp; Usage</h3>
              <p className="mt-3 text-[14.5px] leading-relaxed text-muted-foreground">Extra requests, revision loops, and overages are absorbed without change orders or updated billing terms.</p>
            </article>
            <article className="rounded-xl border border-slate-200 bg-white p-6 shadow-sm">
              <span className="inline-flex h-10 w-10 items-center justify-center rounded-xl border border-slate-200 bg-slate-50 text-slate-700"><ClipboardList size={18} aria-hidden="true" /></span>
              <h3 className="mt-4 text-lg font-semibold">Billing Errors &amp; Slow Cash</h3>
              <p className="mt-3 text-[14.5px] leading-relaxed text-muted-foreground">Disconnected delivery and finance records cause invoice rework, write downs, and late collections.</p>
            </article>
          </div>
        </div>
      </section>

      <section className="py-20 px-6" aria-labelledby="solution-h">
        <div className="mx-auto max-w-7xl rounded-2xl border border-slate-200 bg-white p-6 shadow-sm md:p-10">
          <span className="section-eyebrow font-tech">THE SOLUTION</span>
          <h2 id="solution-h" className="mt-3">AI-Native Apps, installed.</h2>
          <h3 className="mt-3 text-lg font-semibold">One layer for the whole chain: data, documents, decisions, evidence, approval and delivery.</h3>
          <p className="mt-4 max-w-4xl text-[15px] leading-relaxed text-muted-foreground">
            We connect your live data and documents, build a Company Brain from your services, clients, processes, templates and pricing rules, then run it on a governed Company Harness with an Agent Factory that mints domain-trained expert agents. Agentic Document Processing reads the messy documents, and an AI-native website makes the firm legible and actionable to agents. Agents source signals, read documents with citations, draft and rank decisions, verify every number, route approvals, and turn the approved decision into tracked work. Your people stay in control of client communication, pricing, legal judgment, and high-risk decisions.
          </p>
          <div className="mt-8 grid gap-6 md:grid-cols-3">
            <article className="rounded-xl border border-slate-900 bg-white p-6 shadow-sm">
              <span className="inline-block rounded-full border border-slate-200 bg-slate-50 px-2 py-1 text-[10px] font-semibold uppercase tracking-wide text-slate-500">01 · INPUT RECOVERY</span>
              <h3 className="mt-3 text-lg font-semibold">Client Input Recovery Agent</h3>
              <p className="mt-3 text-[14px] leading-relaxed text-muted-foreground"><span className="font-semibold text-slate-700">The Job:</span> Captures every client request, identifies missing documents, approvals, credentials, or decisions, chases the right person, and routes complete work to the right owner.</p>
              <p className="mt-3 text-[14px] leading-relaxed text-muted-foreground"><span className="font-semibold text-slate-700">The Output:</span> A clean intake record, missing-item list, automated follow-ups, and an audit trail for scope and billing.</p>
            </article>
            <article className="rounded-xl border border-slate-200 bg-white p-6 shadow-sm">
              <span className="inline-block rounded-full border border-slate-200 bg-slate-50 px-2 py-1 text-[10px] font-semibold uppercase tracking-wide text-slate-500">02 · SCOPE PROTECTION</span>
              <h3 className="mt-3 text-lg font-semibold">Scope-Guard Agent</h3>
              <p className="mt-3 text-[14px] leading-relaxed text-muted-foreground"><span className="font-semibold text-slate-700">The Job:</span> Classifies incoming requests against the approved SOW or retainer, drafts a change-order response, logs approved changes, and flags margin risk.</p>
              <p className="mt-3 text-[14px] leading-relaxed text-muted-foreground"><span className="font-semibold text-slate-700">The Output:</span> Cited scope alerts, change-order drafts, and a client-level margin-risk list for one-click approval in Slack or Telegram.</p>
            </article>
            <article className="rounded-xl border border-slate-200 bg-white p-6 shadow-sm">
              <span className="inline-block rounded-full border border-slate-200 bg-slate-50 px-2 py-1 text-[10px] font-semibold uppercase tracking-wide text-slate-500">03 · BILLING &amp; CASH</span>
              <h3 className="mt-3 text-lg font-semibold">Billing Readiness Agent</h3>
              <p className="mt-3 text-[14px] leading-relaxed text-muted-foreground"><span className="font-semibold text-slate-700">The Job:</span> Consolidates time, approved changes, expenses, and deliverables into invoice-ready packets, checks for write-downs and missing evidence, and drafts collections follow-up.</p>
              <p className="mt-3 text-[14px] leading-relaxed text-muted-foreground"><span className="font-semibold text-slate-700">The Output:</span> Audit-ready billing packets, dispute evidence, and receivables follow-up delivered in Slack or Telegram with human sign-off.</p>
            </article>
          </div>
        </div>
      </section>

      <section className="py-20 px-6" aria-labelledby="departments-h">
        <div className="mx-auto max-w-7xl rounded-2xl border border-slate-200 bg-white p-6 shadow-sm md:p-10">
          <span className="section-eyebrow">Three modules. One delivery department.</span>
          <h2 id="departments-h" className="mt-3">Onboarding, Delivery and Handoff. One shared brain.</h2>
          <p className="mt-4 max-w-3xl text-lg text-muted-foreground">Start with the module where decisions stall most, then expand without rebuilding the brain, permissions, or approval model.</p>
          <div className="mt-8 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {analysts.map((a) => (
              <article key={a.title} className="group rounded-xl border border-slate-200 bg-white p-6 transition-all duration-300 hover:-translate-y-0.5 hover:border-slate-900 hover:shadow-[0_18px_40px_rgba(0,0,0,.06)]">
                <span className="flex items-center gap-2"><span className="h-1.5 w-1.5 rounded-full bg-slate-300 transition-colors group-hover:bg-[#0D4A36]" /><span className="rounded-md border border-slate-200 bg-slate-50 px-2 py-1 font-mono text-[11px] text-slate-600">{a.tag}</span></span>
                {'badge' in a && a.badge ? <span className="mt-3 block rounded-full border border-slate-900 bg-slate-900 px-2 py-1 text-center text-[10px] font-semibold text-white">{a.badge}</span> : null}
                <span className="mt-3 inline-block rounded-full border border-slate-200 bg-white px-2 py-1 text-[10px] font-semibold text-slate-500">Uses: {a.uses}</span>
                <span className="mt-2 inline-block rounded-full border border-slate-200 bg-white px-2 py-1 text-[10px] font-semibold text-slate-500">Eval: HITL Feedback Loop &amp; Edge-Case Accuracy</span>
                <h3 className="mt-4 text-lg font-semibold">{a.title}</h3>
                <p className="mt-2 rounded-lg border border-slate-200 bg-slate-50 px-3 py-2 text-[12px] font-semibold leading-relaxed text-slate-600">The pain: {a.pain}</p>
                <p className="mt-3 text-[14px] leading-relaxed text-muted-foreground">{a.body}</p>
                <div aria-hidden="true" className="mt-5 rounded-xl border border-slate-200 bg-white p-3 font-mono text-[11px] text-slate-500">Slack & Telegram approval card: Approve · Edit · Reject</div>
              </article>
            ))}
          </div>
          <Link href="/delivery-os" className="mt-6 inline-flex text-[13px] font-semibold text-slate-900 hover:underline">Explore the Client Delivery OS →</Link>
        </div>
      </section>

      <section className="py-20 px-6" aria-labelledby="pm-before-after-h">
        <div className="mx-auto max-w-7xl rounded-2xl border border-slate-200 bg-white p-6 shadow-sm md:p-10">
          <span className="section-eyebrow">INSIDE THE DELIVERY MODULE</span>
          <h2 id="pm-before-after-h" className="mt-3">Before vs. After: the project manager becomes a delivery agent.</h2>
          <div className="mt-8 grid gap-5 md:grid-cols-2">
            <article className="rounded-xl border border-slate-200 bg-white p-6 shadow-sm">
              <span className="inline-block rounded-full border border-slate-200 bg-slate-50 px-2 py-1 text-[10px] font-semibold uppercase tracking-wide text-slate-500">Before · Partner as router</span>
              <ul className="mt-3 space-y-2 text-[14.5px] leading-relaxed text-muted-foreground">
                <li>• Senior PMs spend hours a week chasing Slack threads.</li>
                <li>• Scope creep is noticed in a client call, if at all.</li>
                <li>• Friday status updates are written from memory.</li>
                <li>• The partner approves everything because nobody else has context.</li>
              </ul>
            </article>
            <article className="rounded-xl border border-slate-900 bg-white p-6 shadow-sm">
              <span className="inline-block rounded-full border border-slate-900 bg-slate-900 px-2 py-1 text-[10px] font-semibold uppercase tracking-wide text-white">After · Delivery Agent</span>
              <ul className="mt-3 space-y-2 text-[14.5px] leading-relaxed text-muted-foreground">
                <li>• Reads the SOW, the kickoff and the project threads.</li>
                <li>• Catches an unbilled feature request in Slack and cites Clause 4.2.</li>
                <li>• Drafts the change order and the client status brief.</li>
                <li>• Routes an Approve · Edit · Reject card to the right human.</li>
              </ul>
              <div aria-hidden="true" className="mt-4 rounded-xl border border-slate-200 bg-slate-50 p-3 font-mono text-[11px] leading-relaxed text-slate-500">Slack / Telegram card<br />Scope-creep alert · SOW Clause 4.2<br />Change-order memo attached<br />[ Approve ] [ Edit ] [ Reject ]</div>
            </article>
          </div>
          <div className="mt-6 grid gap-3 sm:grid-cols-3">
            {[
              ['Partner hours', 'Routing time moves back to judgment.'],
              ['Cycle time', 'Days from kickoff to deliverable.'],
              ['Unbilled scope', 'Caught before the invoice, not after.'],
            ].map(([title, body]) => (
              <article key={title} className="rounded-xl border border-slate-200 bg-slate-50 p-4">
                <p className="text-[11px] font-semibold uppercase tracking-wide text-slate-500">{title}</p>
                <p className="mt-1 text-[13.5px] font-semibold text-slate-800">{body}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <LifecycleLayers />

      <section className="py-20 px-6" aria-labelledby="harness-layers-h">
        <div className="mx-auto max-w-7xl rounded-2xl border border-slate-200 bg-white p-6 shadow-sm md:p-10">
          <span className="section-eyebrow">Under the Hood: The 8-Layer Company Harness</span>
          <h2 id="harness-layers-h" className="mt-3">Eight layers between a raw document and an approved action.</h2>
          <p className="mt-3 max-w-4xl text-[15px] leading-relaxed text-muted-foreground">Every Delivery OS module runs on these eight layers. Each one removes a specific failure mode. Skip one and the agent still demos, but the work does not survive scrutiny.</p>
          <div className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {harnessLayers.map(([title, body, outcome], index) => (
              <article key={title} className="group rounded-xl border border-slate-200 bg-white p-6 transition-all duration-300 hover:-translate-y-0.5 hover:border-slate-900 hover:shadow-[0_18px_40px_rgba(0,0,0,.06)]">
                <div className="flex items-center justify-between">
                  <p className="font-mono text-[11px] uppercase tracking-[0.18em] text-slate-400">Layer 0{index + 1}</p>
                  <span className="h-1.5 w-1.5 rounded-full bg-slate-300 transition-colors group-hover:bg-[#0D4A36]" />
                </div>
                <h3 className="mt-4 text-base font-semibold">{title}</h3>
                <p className="mt-3 rounded-lg border border-slate-200 bg-slate-50 px-3 py-2 text-[12px] font-semibold leading-relaxed text-slate-600">Without it: {layerPains[index]}.</p>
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
          <h2 id="closing-h" className="text-3xl font-semibold tracking-[-.03em] md:text-5xl">Build the decision foundation. Run agent-led delivery. Own the stack.</h2>
          <p className="mt-5 text-[17px] leading-relaxed text-muted-foreground">One AI-native operating stack: the Delivery OS, the Company Brain, the Company Harness, the Agent Factory, Agentic Document Processing and the AI-native website, all owned by you.</p>
          <div className="mt-8 flex flex-wrap justify-center gap-3">
            <Link href="/diagnostics/ai-native-ops" className="glass-button glass-button--primary">Score my AI-Native Ops →</Link>
            <Link href="/delivery-os" className="glass-button">Explore the Delivery OS →</Link>
            <Link href="/workflows" className="glass-button">Production Workflows</Link>
          </div>
        </div>
      </section>
    </main>
  )
}
