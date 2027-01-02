import Link from 'next/link'
import { EngineeringWindow } from '@/components/engineering-window'
import { AgentWorkforceShowcase } from '@/components/agent-workforce-showcase'
import { ArchitectureSpotlight } from '@/components/architecture-spotlight'
import { WhyChooseUs } from '@/components/why-choose-us'
import { LifecycleLayers } from '@/components/lifecycle-layers'
import { DiagnosticsConsole } from '@/components/diagnostics-console'
import { DeliveryModelShift } from '@/components/delivery-model-shift'
import { DistributionLayer } from '@/components/distribution-layer'
import { CompanyHarnessPricing } from '@/components/company-harness-pricing'
import { WhopSection } from '@/components/whop-section'
import { SellExpertise } from '@/components/sell-expertise'
import { AgentProof } from '@/components/agent-proof'
import { CompanyHarnessFaq } from '@/components/company-harness-faq'
import { CompanyHarnessPillars } from '@/components/company-harness-pillars'
import { CalibrationLoop } from '@/components/calibration-loop'
import { AlertTriangle, ClipboardList, Search } from 'lucide-react'

const analysts = [
  {
    title: 'Bottleneck 01: Stalled Intake',
    pain: 'Work stalls before it starts because client documents, approvals and credentials are missing.',
    accent: '#F0B7A6',
    body: 'Every new client request becomes one tracked record with an owner, a deadline and a billing line. Missing documents, approvals and credentials are chased automatically so work starts immediately.',
    tag: 'module / input-recovery.md',
    badge: 'AGENT JOB · INPUT RECOVERY ANALYST',
    uses: 'Company Brain + Harness + ADP',
  },
  {
    title: 'Bottleneck 02: Partner Routing & Scope Drift',
    pain: 'The partner is the router: scope, status, QA and deadlines all land on one desk.',
    accent: '#8FB8DC',
    body: 'Scope-Guard catches unbilled SOW drift with clause citations, drafts change-order responses, and keeps delivery inside the SOW without a partner in the middle.',
    tag: 'module / scope-guard.md',
    badge: 'AGENT JOB · SCOPE-GUARD ASSOCIATE',
    uses: 'Company Brain + Agent Factory',
  },
  {
    title: 'Bottleneck 03: Unbilled Work & Slow Cash',
    pain: 'Hours are delivered, but the invoice cannot prove them.',
    accent: '#C9A6E8',
    body: 'Time is reconciled against delivered artifacts, invoice evidence is assembled with citations, invoices are checked before they go out, and collections follow up. Turns delivery records into cash without the write-off.',
    tag: 'module / billing-readiness.md',
    badge: 'AGENT JOB · BILLING READINESS OFFICER',
    uses: 'Company Brain + ADP',
  },
]

const harnessLayers = [
  ['01. Company Brain (Permissioned Firm Memory)', 'Markdown and graph memory we structure over your Drive, Notion, Slack and transcripts, zero migration. The shared memory every Agent Job reads from.', 'Every Agent Job operates from verified firm truth.'],
  ['02. Model Router, Precision RAG & Fine-Tuning', 'Routes each task across frontier and domain-tuned models, retrieves from your live Company Brain, and fine-tunes only where evaluation proves it pays.', 'Grounded answers at the best accuracy per dollar.'],
  ['03. Sandboxed Agent Computer', 'Isolated, client-owned compute for long-running document work, code and browser tasks.', 'Heavy work finishes without touching your machines.'],
  ['04. Agent Factory (Role Minting)', 'Mints, benchmarks, versions and retires Agent Jobs from SKILL.md blueprints and Company Brain context.', 'New governed roles ship in hours, not hiring cycles.'],
  ['05. SKILL.md Playbooks', 'Role instructions, pricing boundaries, escalation rules and house-style rubrics as plain text.', 'Predictable output that follows your exact style.'],
  ['06. Governed MCP Tool Mesh', 'Scoped read/write connectors into Slack, Teams, Drive, CRM, ERP and data rooms, with audit logs.', 'Agents work inside your stack with zero rip-and-replace.'],
  ['07. Deterministic Verification & FinOps Guardrails', 'Math checks, citation validators, rate limits and per-task cost tracking.', 'No silent wrong numbers, no runaway spend.'],
  ['08. Slack & Telegram Approval Gates', 'One-click Approve, Edit or Reject cards with clickable citations, feeding SKILL.md and the eval set.', 'Partners stay in command of every external send, SOW and sign-off.'],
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
              <span className="font-tech">[ FORWARD-DEPLOYED AI APPLICATION DEVELOPMENT STUDIO · SERVICE-AS-SOFTWARE ]</span>
            </span>

            <h1 id="hero-h" className="hero-title mx-auto mt-6 max-w-[38ch] font-semibold">
              Restructure your service firm for <span className="font-tech text-[#0D4A36]">AI agents</span> in 5 days.
            </h1>

            <p className="hero-lede mx-auto mt-6 max-w-3xl text-base text-slate-600 md:text-lg">
              Productize your service as Agent Apps. We build headless Service Apps around your firm’s proprietary rules: when humans delegate tasks to their AI agents, those agents subscribe to, call, and pay for your service directly, with human sign-off on high-stakes decisions.
            </p>

            <div className="mt-7 flex flex-wrap justify-center gap-3">
              <a href="#audit" className="glass-button glass-button--primary">
                Audit Your Service-as-Software Potential →
              </a>
              <a href="#pricing" className="glass-button">
                See the 5-Day Sprint Pricing →
              </a>
              <a href="#agent-proof" className="glass-button">
                Have Your Agent Call Our Studio →
              </a>
            </div>

            <p className="mx-auto mt-5 max-w-3xl text-[12.5px] font-semibold uppercase tracking-wide text-[#0D4A36]">
              Primary example showcase: Accounting, R&D Tax Credit &amp; Fractional CFO advisory firms · open to all document-heavy professional services firms
            </p>

            <div className="mt-6">
              <p className="font-tech text-[10px] uppercase tracking-wide text-slate-500">[ THE VALUE CHAIN ]</p>
              <ol className="mt-2 flex flex-wrap items-center justify-center gap-2" aria-label="The Service-as-Software value chain">
                {['Human Delegates', 'Client Agent Calls Your Service App', 'Partner Signs Off High-Stakes', 'Service-as-Software'].map((step, index) => (
                  <li key={step} className="flex items-center gap-2">
                    <span className={`glass-chip rounded-full border px-3 py-1 text-[12px] font-semibold ${index === 3 ? 'border-[#0D4A36]/30 bg-[#F7FAF8] text-[#0D4A36]' : 'border-slate-200 bg-white text-slate-600'}`}>
                      {step}
                    </span>
                    {index < 3 && <span aria-hidden="true" className="text-slate-400">→</span>}
                  </li>
                ))}
              </ol>
            </div>
          </div>

          <div id="audit" className="audit-console mx-auto mt-12 w-full scroll-mt-24 px-3 sm:px-0">
            <DiagnosticsConsole initialType="ai_native_readiness" compact />
          </div>

          <div className="mx-auto mt-10 w-full">
            <EngineeringWindow />
          </div>
        </div>
      </section>

      <AgentProof />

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
            <span className="section-eyebrow font-tech">THREE USERS // THE AGENT COMES FIRST</span>
            <h2 id="three-users-h" className="mt-3">Every app serves one of three users. We start with the agent.</h2>
            <p className="mt-4 text-[16px] leading-relaxed text-muted-foreground">Selling expertise to your clients’ AI agents is the primary story. The same Company Brain and Harness sit behind all three.</p>
          </div>
          <div className="mt-10 grid gap-4 md:grid-cols-3">
            {[
              ['Agent Apps', 'Your clients’ agents', 'MCP tools, AI Plugins, A2A apps and AI Assistants. Service Apps that run long, with the Company Brain as the cog. This is where your expertise becomes a subscription.', 'User: an agent'],
              ['External Apps', 'Your clients, in their tools', 'Agent interfaces in Slack, Telegram, Discord, email and community, connected to the human UI.', 'User: your clients'],
              ['Internal Apps', 'Your agent team', 'Agent workspace and internal tools to collaborate, and to produce work for the business and clients.', 'User: your team'],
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

      <DistributionLayer />

      <CompanyHarnessPricing />

      <WhopSection />

      <SellExpertise />

      <ArchitectureSpotlight />

      <WhyChooseUs />

      <CompanyHarnessPillars />

      <section className="py-20 px-6" aria-labelledby="calibration-h">
        <div className="mx-auto max-w-7xl rounded-2xl border border-slate-200 bg-white p-6 shadow-sm md:p-10">
          <span className="section-eyebrow font-tech">[ 03 // TASK + WORKFLOW TRAINING LOOPS ]</span>
          <h2 id="calibration-h" className="mt-3">Your experts correct the Agent Job. The Service App keeps the correction.</h2>
          <p className="mt-3 max-w-4xl text-[15px] leading-relaxed text-muted-foreground">Most AI deployments lose the correction. Ours captures every edit, exception, and rejection into SKILL.md and a golden evaluation set, so the same mistake does not come back next week. We train on your existing domain knowledge or build the knowledge architecture from scratch for the exact task.</p>
          <CalibrationLoop />
        </div>
      </section>

      <section className="py-20 px-6" aria-labelledby="problem-h">
        <div className="mx-auto max-w-7xl rounded-2xl border border-slate-200 bg-white p-6 shadow-sm md:p-10">
          <span className="section-eyebrow font-tech">[ 04 // THE BILLABLE-HOURS TRAP ]</span>
          <h2 id="problem-h" className="mt-3">Your expertise is capped by partner time.</h2>
          <p className="mt-4 max-w-4xl text-[15px] leading-relaxed text-muted-foreground">
            Every client question, review and quick clarification runs through a partner or senior associate. Revenue scales only with headcount. Most expert answers are never billed, and your best knowledge walks out the door when people leave. Meanwhile your clients already ask AI first.
          </p>
          <p className="mt-4 max-w-full overflow-x-auto rounded-xl border border-slate-200 bg-slate-50 px-4 py-3 font-mono text-[11.5px] whitespace-nowrap text-slate-600">
            PARTNER_REVIEW_QUEUE → DELAYED_DELIVERY → UNBILLED_EXPERTISE → SLOW_CASH → CAPPED_REVENUE
          </p>
          <div className="mt-8 grid gap-6 md:grid-cols-3">
            <article className="rounded-xl border border-slate-200 bg-white p-6 shadow-sm">
              <span className="inline-flex h-10 w-10 items-center justify-center rounded-xl border border-slate-200 bg-slate-50 text-slate-700"><Search size={18} aria-hidden="true" /></span>
              <h3 className="mt-4 text-lg font-semibold">Partner Review Queue</h3>
              <p className="mt-3 text-[14.5px] leading-relaxed text-muted-foreground">Every draft, question and decision waits for a partner. One reviewer is one reviewer’s worth of throughput, no matter how many people you employ.</p>
            </article>
            <article className="rounded-xl border border-slate-200 bg-white p-6 shadow-sm">
              <span className="inline-flex h-10 w-10 items-center justify-center rounded-xl border border-slate-200 bg-slate-50 text-slate-700"><AlertTriangle size={18} aria-hidden="true" /></span>
              <h3 className="mt-4 text-lg font-semibold">Unbilled Quick Questions</h3>
              <p className="mt-3 text-[14.5px] leading-relaxed text-muted-foreground">Clients ask in Slack, email and calls. Most answers are never metered, so your best expertise is given away for free.</p>
            </article>
            <article className="rounded-xl border border-slate-200 bg-white p-6 shadow-sm">
              <span className="inline-flex h-10 w-10 items-center justify-center rounded-xl border border-slate-200 bg-slate-50 text-slate-700"><ClipboardList size={18} aria-hidden="true" /></span>
              <h3 className="mt-4 text-lg font-semibold">Knowledge Walks Out the Door</h3>
              <p className="mt-3 text-[14.5px] leading-relaxed text-muted-foreground">Proprietary rules and precedents live in people’s heads. When they leave, the firm relearns from scratch instead of compounding.</p>
            </article>
          </div>
        </div>
      </section>

      <section className="py-20 px-6" aria-labelledby="solution-h">
        <div className="mx-auto max-w-7xl rounded-2xl border border-slate-200 bg-white p-6 shadow-sm md:p-10">
          <span className="section-eyebrow font-tech">THE SOLUTION</span>
          <h2 id="solution-h" className="mt-3">Agent Apps, subscribed.</h2>
          <h3 className="mt-3 text-lg font-semibold">Your expertise, productized as headless Service Apps your clients’ agents subscribe to.</h3>
          <p className="mt-4 max-w-4xl text-[15px] leading-relaxed text-muted-foreground">
            We extract the proprietary rules behind your advisory work into an owned Company Brain, then ship a Service App on a domain-specific Company Harness: MCP service software with named tools your clients’ agents call. An Agent Factory mints and retrains the Agent Jobs inside it, Agentic Document Processing reads the messy files, and partner approval gates control every release. You earn per call and per workspace, not per hour, and your people stay in control of client communication, pricing, legal judgment and high-risk decisions.
          </p>
          <div className="mt-8 grid gap-6 md:grid-cols-3">
            <article className="rounded-xl border border-slate-900 bg-white p-6 shadow-sm">
              <span className="inline-block rounded-full border border-slate-200 bg-slate-50 px-2 py-1 text-[10px] font-semibold uppercase tracking-wide text-slate-500">01 · INPUT RECOVERY</span>
              <h3 className="mt-3 text-lg font-semibold">Input Recovery Service App</h3>
              <p className="mt-3 text-[14px] leading-relaxed text-muted-foreground"><span className="font-semibold text-slate-700">The Job:</span> Captures every client request, identifies missing documents, approvals, credentials, or decisions, chases the right person, and routes complete work to the right owner.</p>
              <p className="mt-3 text-[14px] leading-relaxed text-muted-foreground"><span className="font-semibold text-slate-700">The Output:</span> A clean intake record, missing-item list, automated follow-ups, and an audit trail for scope and billing.</p>
            </article>
            <article className="rounded-xl border border-slate-200 bg-white p-6 shadow-sm">
              <span className="inline-block rounded-full border border-slate-200 bg-slate-50 px-2 py-1 text-[10px] font-semibold uppercase tracking-wide text-slate-500">02 · SCOPE PROTECTION</span>
              <h3 className="mt-3 text-lg font-semibold">Scope-Guard Service App</h3>
              <p className="mt-3 text-[14px] leading-relaxed text-muted-foreground"><span className="font-semibold text-slate-700">The Job:</span> Classifies incoming requests against the approved SOW or retainer, drafts a change-order response, logs approved changes, and flags margin risk.</p>
              <p className="mt-3 text-[14px] leading-relaxed text-muted-foreground"><span className="font-semibold text-slate-700">The Output:</span> Cited scope alerts, change-order drafts, and a client-level margin-risk list for one-click approval in Slack or Telegram.</p>
            </article>
            <article className="rounded-xl border border-slate-200 bg-white p-6 shadow-sm">
              <span className="inline-block rounded-full border border-slate-200 bg-slate-50 px-2 py-1 text-[10px] font-semibold uppercase tracking-wide text-slate-500">03 · BILLING &amp; CASH</span>
              <h3 className="mt-3 text-lg font-semibold">Billing Readiness Service App</h3>
              <p className="mt-3 text-[14px] leading-relaxed text-muted-foreground"><span className="font-semibold text-slate-700">The Job:</span> Consolidates time, approved changes, expenses, and deliverables into invoice-ready packets, checks for write-downs and missing evidence, and drafts collections follow-up.</p>
              <p className="mt-3 text-[14px] leading-relaxed text-muted-foreground"><span className="font-semibold text-slate-700">The Output:</span> Audit-ready billing packets, dispute evidence, and receivables follow-up delivered in Slack or Telegram with human sign-off.</p>
            </article>
          </div>
        </div>
      </section>

      <section className="py-20 px-6" aria-labelledby="departments-h">
        <div className="mx-auto max-w-7xl rounded-2xl border border-slate-200 bg-white p-6 shadow-sm md:p-10">
          <span className="section-eyebrow">The Service App factory · example Agent Jobs.</span>
          <h2 id="departments-h" className="mt-3">Mint Agent Jobs at the bottlenecks every firm shares.</h2>
          <p className="mt-4 max-w-3xl text-lg text-muted-foreground">Three examples of the governed digital roles a Service App can mint. Each runs on your Company Brain inside your Company Harness, and each pauses for partner sign-off.</p>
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
          <Link href="/agent-factory" className="mt-6 inline-flex text-[13px] font-semibold text-slate-900 hover:underline">Explore Agent Jobs →</Link>
        </div>
      </section>

      <section className="py-20 px-6" aria-labelledby="pm-before-after-h">
        <div className="mx-auto max-w-7xl rounded-2xl border border-slate-200 bg-white p-6 shadow-sm md:p-10">
          <span className="section-eyebrow">INSIDE A SERVICE APP</span>
          <h2 id="pm-before-after-h" className="mt-3">Before vs. After: the review queue becomes an agent-callable service.</h2>
          <div className="mt-8 grid gap-5 md:grid-cols-2">
            <article className="rounded-xl border border-slate-200 bg-white p-6 shadow-sm">
              <span className="inline-block rounded-full border border-slate-200 bg-slate-50 px-2 py-1 text-[10px] font-semibold uppercase tracking-wide text-slate-500">Before · Billable hours</span>
              <ul className="mt-3 space-y-2 text-[14.5px] leading-relaxed text-muted-foreground">
                <li>• Senior PMs spend hours a week chasing Slack threads.</li>
                <li>• Scope creep is noticed in a client call, if at all.</li>
                <li>• Friday status updates are written from memory.</li>
                <li>• The partner approves everything because nobody else has context.</li>
              </ul>
            </article>
            <article className="rounded-xl border border-slate-900 bg-white p-6 shadow-sm">
              <span className="inline-block rounded-full border border-slate-900 bg-slate-900 px-2 py-1 text-[10px] font-semibold uppercase tracking-wide text-white">After · Service App</span>
              <ul className="mt-3 space-y-2 text-[14.5px] leading-relaxed text-muted-foreground">
                <li>• The client’s agent calls the Scope-Guard tool with the request.</li>
                <li>• The Service App checks it against the SOW and cites Clause 4.2.</li>
                <li>• It drafts the change order and the status brief, then returns them.</li>
                <li>• An Approve · Edit · Reject card goes to the partner for sign-off.</li>
              </ul>
              <div aria-hidden="true" className="mt-4 rounded-xl border border-slate-200 bg-slate-50 p-3 font-mono text-[11px] leading-relaxed text-slate-500">Slack / Telegram card<br />Scope-creep alert · SOW Clause 4.2<br />Change-order memo attached<br />[ Approve ] [ Edit ] [ Reject ]</div>
            </article>
          </div>
          <div className="mt-6 grid gap-3 sm:grid-cols-3">
            {[
              ['Partner hours', 'Routing time moves back to judgment.'],
              ['Cycle time', 'Days from kickoff to deliverable.'],
              ['Metered revenue', 'Every agent call is priced and billed.'],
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
          <h2 id="harness-layers-h" className="mt-3">Eight layers between an agent call and a partner-approved answer.</h2>
          <p className="mt-3 max-w-4xl text-[15px] leading-relaxed text-muted-foreground">Every Service App runs on these eight layers. Each one removes a specific failure mode. Skip one and the agent still demos, but the work does not survive scrutiny.</p>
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
          <h2 id="closing-h" className="text-3xl font-semibold tracking-[-.03em] md:text-5xl">Package the expertise. Subscribe the agents. Own the stack.</h2>
          <p className="mt-5 text-[17px] leading-relaxed text-muted-foreground">One AI-native operating stack: the Delivery OS, the Company Brain, the Company Harness, the Agent Factory, Agentic Document Processing and the AI-native website, all owned by you.</p>
          <div className="mt-8 flex flex-wrap justify-center gap-3">
            <Link href="/diagnostics/ai-native-ops" className="glass-button glass-button--primary">Audit Your Service-as-Software Potential →</Link>
            <Link href="/delivery-os" className="glass-button">Explore the Delivery OS →</Link>
            <Link href="/workflows" className="glass-button">Production Workflows</Link>
          </div>
        </div>
      </section>
    </main>
  )
}
