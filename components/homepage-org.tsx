import Link from 'next/link'
import { BRAND, CTAS, WORKFORCE_KIT_URL, ORG_AUDIT_SECTION, ORG_BUILD_URL } from '@/lib/offer'
import { TrustBar } from '@/components/trust-bar'
import { CompanyHarnessAuditQuiz } from '@/components/company-harness-audit-quiz'
import { CompanyHarnessSections } from '@/components/company-harness-sections'

export function HomepageOrg() {
  return (
    <main id="main-content" tabIndex={-1}>
      {/* 1. Hero */}
      <section className="hero-section">
        <div className="mx-auto max-w-7xl">
          <div className="grid items-center gap-10 lg:grid-cols-[1.05fr_.95fr] lg:gap-14">
            <div className="hero-copy">
              <span className="layer-tag">
                <span className="layer-dot" />
                COMPANY HARNESS INFRASTRUCTURE DEPLOYMENT · RUN YOUR OPERATIONS WITH AI AGENTS
              </span>

              <h1 className="hero-title mt-5">
                <span className="hero-title__line">You Replaced Clicking Software With Typing Prompts.</span>
                <span className="hero-title__line">We Deploy the Company Harness That Runs Without You.</span>
              </h1>

              <p className="hero-lede mt-5">
                Moving from Notion and Salesforce to Claude Code, Codex, or Grok didn&rsquo;t automate your company; it simply traded clicking software for manual prompting. Generating more text feels productive, yet nothing moves forward unless someone sits at the keyboard. In 7 days, we deploy a governed Company Harness directly inside your stack; unifying your Company Brain, Skills Packs, MCP Tool Mesh, and dedicated Agent Computer so long-running agents run your sales, onboarding, support, and operations 24/7 while your team only steps in to click Approve.
              </p>

              <div className="mt-5 flex flex-wrap gap-3">
                <a href="#harness-audit" className="glass-button glass-button--primary">
                  Take the 60s Company Harness Audit →
                </a>
                <Link href={CTAS.booking.url} className="glass-button">
                  Book 15-Min Scoping Call
                </Link>
              </div>

              <p className="hero-proof mt-6 text-[12.5px] text-text-dim">
                Deployed in 7 Days · Reclaim 20+ Hrs/Wk per Team · Mandatory Human Approval Gates · 100% Client-Owned Stack
              </p>
            </div>

            <div id="harness-audit" className="hero-visual-wrap scroll-mt-24">
              <CompanyHarnessAuditQuiz compact />
            </div>
          </div>
        </div>
      </section>

      <TrustBar />

      <CompanyHarnessSections />

      {/* Problem: hidden margin killer */}
      <section className="py-20 px-6">
        <div className="mx-auto max-w-7xl">
          <div className="section-head">
            <span className="section-eyebrow">The hidden margin killer</span>
            <h2>Your Best People Are Trapped Acting Like Copy-Paste Robots.</h2>
            <p className="mt-4 max-w-3xl text-lg text-muted-foreground">
              Service and deal firms don't have a talent problem. They have a document plumbing problem. Every week,
              high-paid partners, analysts, and specialists lose 15 to 25 hours to three bottlenecks:
            </p>
          </div>
          <div className="mt-10 grid gap-6 md:grid-cols-3">
            {[
              {
                title: 'Endless inbox chasing',
                body: 'Hunting down missing bank statements, K-1s, carrier quotes, or vendor certificates across 30-email threads, and pinging partners in Slack just to get one sign-off.',
              },
              {
                title: 'The ChatGPT / Claude copy-paste trap',
                body: 'Even when teams use AI chatbots, staff still download attachments, paste prompts, manually verify whether the AI hallucinated a figure, and copy-paste rows into Excel or Google Sheets.',
              },
              {
                title: 'Downstream rework and cross-document blind spots',
                body: 'Real financial and compliance risk hides between files: an invoice that contradicts a bank statement, a deck claim that misses a QoE adjustment, or a hidden contract amendment. Tired humans miss them on file 200.',
              },
            ].map((card) => (
              <div key={card.title} className="glass-panel p-7">
                <h3 className="text-lg font-semibold">{card.title}</h3>
                <p className="mt-3 text-[15px] leading-relaxed text-muted-foreground">{card.body}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Architecture: Agent = Model + Harness */}
      <section className="py-20 px-6">
        <div className="mx-auto max-w-7xl">
          <div className="section-head">
            <span className="section-eyebrow">Why a harness, not a chatbot</span>
            <h2>Raw AI Models Guess. An Agent Harness Enforces Truth.</h2>
            <p className="mt-4 max-w-3xl text-lg text-muted-foreground">
              A raw foundation model (like Claude or GPT) is pure intelligence, but intelligence without structure, memory, and safe tools cannot run a company. Without boundaries, it forgets
              your firm's rules, breaks on complex tables, and hallucinates numbers without proof. In production, an
              Agent = Model + Harness.
            </p>
            <p className="mt-4 max-w-3xl text-[15px] leading-relaxed text-muted-foreground">
              We wrap your models in a governed Document and Operations Harness, giving every agent a clear job
              description, access to your Company Brain, deterministic cross-document checks, and mandatory human
              approval gates.
            </p>
          </div>
          <div className="mt-10 grid gap-6 md:grid-cols-2 lg:grid-cols-4">
            {[
              {
                n: '01',
                title: 'Company Brain (institutional rules and schemas)',
                body: 'Your firm\'s chart of accounts, extraction schemas, contract playbooks, and materiality thresholds, read before every action so agents follow your exact standards.',
              },
              {
                n: '02',
                title: 'Multi-model vision and layout parsing',
                body: 'Preserves dense tables, handwriting, and exact page coordinates, attaching clickable bounding-box proof to every extracted field.',
              },
              {
                n: '03',
                title: 'Cross-document reasoning and exception handling',
                body: 'Deterministic math and logic rules cross-check figures across separate files, auto-routing clean items and escalating anomalies immediately.',
              },
              {
                n: '04',
                title: 'Governed human approval gates',
                body: 'Interactive Slack and email review cards show extracted data side-by-side with PDF proof. Nothing writes to Excel, Google Sheets, CRM, or ERP until you click Approve.',
              },
            ].map((step) => (
              <div key={step.n} className="glass-panel p-6">
                <span className="process-num mb-3" aria-hidden="true">{step.n}</span>
                <h3 className="text-base font-semibold">{step.title}</h3>
                <p className="mt-2 text-[14px] leading-relaxed text-muted-foreground">{step.body}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Transformation */}
      <section className="py-20 px-6">
        <div className="mx-auto max-w-7xl">
          <div className="section-head">
            <span className="section-eyebrow">The transformation</span>
            <h2>Turn Recurring Document Work Into Auditable, Software-Like Delivery.</h2>
            <p className="mt-4 max-w-3xl text-lg text-muted-foreground">
              We don't sell another SaaS seat you have to babysit, and we aren't a BPO outsourcing shop. We install
              embedded Document-to-Decision Infrastructure inside your existing stack so files move from arrival to
              verified decision automatically.
            </p>
          </div>
          <div className="mt-10 grid gap-6 md:grid-cols-3">
            {[
              {
                title: 'Release senior expert capacity',
                body: 'Stop burning partner and associate hours on intake, re-keying, and formatting. Files arrive, get cross-checked, and land in audit-ready Excel or Google Sheets, leaving humans purely on judgment and final sign-off.',
              },
              {
                title: 'Zero-rework auditability (bounding-box proof)',
                body: 'Every extracted figure, exception flag, and approval step carries clickable page and bounding-box citations back to the source PDF. First-pass accuracy replaces hours of manual double-checking.',
              },
              {
                title: 'Scale throughput without growing payroll',
                body: 'Handle peak tax season, double your deal flow, or onboard 2x more clients at the marginal cost of compute, lifting firm margins while owning 100% of the underlying system.',
              },
            ].map((card) => (
              <div key={card.title} className="glass-panel p-7">
                <h3 className="text-lg font-semibold">{card.title}</h3>
                <p className="mt-3 text-[15px] leading-relaxed text-muted-foreground">{card.body}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 0a. Thesis */}
      <section className="py-20 px-6">
        <div className="mx-auto max-w-3xl">
          <div className="section-head">
            <span className="section-eyebrow">The thesis</span>
            <h2>Human error is inevitable when smart people do machine work.</h2>
          </div>
          <div className="mt-8 space-y-5 text-[16.5px] leading-relaxed text-muted-foreground">
            <p>
              Human error is inevitable when smart people do machine work, so we route documents from humans to a
              deterministic AI harness, freeing your senior team to focus exclusively on high-stakes judgment.
            </p>
            <p>
              In deal teams, accounting, and professional services, revenue has historically been trapped by human reading
              speed. Legacy OCR and generic AI chatbots fail on real-world deal rooms because they either break on messy
              layouts or hallucinate numbers without proof.
            </p>
            <p className="font-semibold text-foreground">The 5 core pillars of our ADP thesis</p>
            <ol className="mt-2 space-y-4 list-decimal pl-5">
              <li>
                <strong className="text-foreground">Some work is meant for machines.</strong> High-paid analysts, CPAs,
                and dealmakers should not spend 80 percent of their week copy-pasting PDFs into Excel or chasing
                approvals over email. Machines execute deterministic extraction, cross-document math, and routing with
                zero fatigue, elevating humans to the judgment layer: negotiating, advising, and signing off.
              </li>
              <li>
                <strong className="text-foreground">Documents don't live in isolation.</strong> Real deal and audit risk
                hides between documents, not inside a single form. True agentic document processing cross-checks pitch
                deck claims against bank statements, matches quality of earnings schedules against invoices, and audits
                MSAs against hidden amendments.
              </li>
              <li>
                <strong className="text-foreground">Trust requires visual grounding, not blind AI faith.</strong> Deal
                teams and auditors cannot afford hallucinations. Every extracted figure and flagged clause must be
                visually grounded, linked to its exact page number and bounding-box coordinates on the source document,
                paired with human-in-the-loop approval gates before anything ships.
              </li>
              <li>
                <strong className="text-foreground">Done-for-you harness infrastructure beats another SaaS login.</strong>{' '}
                Busy partners don't want another dashboard to configure or prompts to maintain. By building custom,
                event-driven document pipelines around the tools teams already use (Google Drive, VDRs, Slack, email and
                mailhooks, CRM and ERP), adoption is instant and zero workflow disruption occurs.
              </li>
              <li>
                <strong className="text-foreground">Turning service firms into service-as-software firms.</strong> When
                document triage and reconciliation run at the marginal cost of compute rather than linear headcount,
                service and deal firms break through their payroll ceiling, compressing turnaround from days to minutes
                and expanding margins from 20 to 40 percent to 50 to 70 percent and beyond.
              </li>
            </ol>
          </div>
          <blockquote className="mt-8 glass-panel p-6 text-[14.5px] leading-relaxed text-muted-foreground">
            <p>
              "Perpetual-to-SaaS was the past. SaaS-to-AI is the future. Software stops being a tool humans operate and
              becomes the worker that performs the service."
            </p>
            <footer className="mt-3 text-[12.5px] text-text-dim">
              AlixPartners, "Farewell, SaaS" (May 2025). The perpetual to SaaS shift drove a 4 to 6x revenue multiple
              lift; the firm predicts a comparable jump for SaaS to AI.
            </footer>
          </blockquote>
        </div>
      </section>

      {/* 0b. What changes */}
      <section className="py-20 px-6">
        <div className="mx-auto max-w-7xl">
          <div className="section-head">
            <span className="section-eyebrow">What changes</span>
            <h2>From traditional document processing to agentic document processing.</h2>
            <p className="mt-4 max-w-3xl text-lg text-muted-foreground">
              Same clients, same brand, same expertise. What changes is how documents move through your firm: from manual
              triage and chasing to an agent team that extracts, validates, and routes with bounding-box proof.
            </p>
          </div>
          <div className="mt-10 overflow-x-auto">
            <table className="w-full text-left text-[14.5px]">
              <thead>
                <tr className="border-b border-hairline">
                  <th className="py-3 pr-4 font-semibold text-foreground">Dimension</th>
                  <th className="py-3 pr-4 font-semibold text-muted-foreground">Traditional document processing</th>
                  <th className="py-3 font-semibold text-foreground">Agentic document processing</th>
                </tr>
              </thead>
              <tbody className="text-muted-foreground">
                {[
                  ['Cost of the next document', 'Proportional to headcount. Every file needs a person.', 'Proportional to compute. The agent team absorbs the volume.'],
                  ['Turnaround', 'Days to weeks, gated by human reading speed.', 'Minutes to hours, gated by validation rules.'],
                  ['Error rate', 'Fatigue errors on the two-hundredth document.', 'Deterministic cross-document checks. Catches what tired humans miss.'],
                  ['Evidence', 'Trust the analyst. No source proof.', 'Every field linked to page and bounding box.'],
                  ['Pricing model', 'Billable hour or fixed fee tied to time.', 'Per outcome, per workflow, per resolution.'],
                  ['Margin profile', '20 to 40 percent, capped by labor cost.', '50 to 70 percent on agent-delivered work.'],
                  ['What you sell', 'Time of skilled humans.', 'An outcome, delivered reliably at any volume.'],
                ].map(([dim, before, after]) => (
                  <tr key={dim} className="border-b border-hairline">
                    <td className="py-4 pr-4 font-semibold text-foreground">{dim}</td>
                    <td className="py-4 pr-4">{before}</td>
                    <td className="py-4">{after}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <p className="mt-6 text-[13px] text-text-dim">
            We help service companies build the infrastructure for this: service-as-software infrastructure. That is how
            AI-native service companies operate.
          </p>
        </div>
      </section>

      {/* 0c. Extraction -> Routing -> Action */}
      <section className="py-20 px-6">
        <div className="mx-auto max-w-7xl">
          <div className="section-head">
            <span className="section-eyebrow">How agentic document processing works</span>
            <h2>Extraction. Routing. Action. Three stages, one harness.</h2>
            <p className="mt-4 max-w-3xl text-lg text-muted-foreground">
              Agentic document processing is not a single OCR pass. It is a production pipeline with explicit tools,
              orchestration, and checks: extract the data, route it through deterministic rules and approval gates, then
              act on it autonomously. Every field carries page and bounding-box citations so nothing is trusted blindly.
            </p>
          </div>
          <div className="mt-10 overflow-x-auto">
            <table className="w-full text-left text-[14.5px]">
              <thead>
                <tr className="border-b border-hairline">
                  <th className="py-3 pr-4 font-semibold text-foreground">Stage</th>
                  <th className="py-3 pr-4 font-semibold text-foreground">What the harness does</th>
                  <th className="py-3 pr-4 font-semibold text-muted-foreground">What it replaces</th>
                  <th className="py-3 font-semibold text-foreground">Why deal and sales teams care</th>
                </tr>
              </thead>
              <tbody className="text-muted-foreground">
                {[
                  ['01. Extraction (visually grounded)', 'Parses messy PDFs, VDRs, RFPs, and spreadsheets into structured schemas, attaching clickable page and bounding-box citations to every figure.', 'Manual copy-pasting and template maintenance.', 'Zero hallucinations; every number is audit-ready in seconds.'],
                  ['02. Routing (deterministic rules and gates)', 'Cross-checks figures across documents, flags discrepancies or non-standard clauses, and routes exceptions to the right partner via Slack and email approval cards.', 'Chasing approvals in email threads and missed red flags.', 'Senior partners only review flagged exceptions, never raw files.'],
                  ['03. Action (autonomous execution)', 'Once approved, drafts the IC deal memo, populates the financial model, fills the RFP or SOW, and syncs clean records directly into your CRM, ERP, or VDR.', 'Hours of post-review formatting, drafting, and data entry.', 'Deals move from messy intake to signed term sheet or SOW in minutes.'],
                ].map(([stage, does, replaces, care]) => (
                  <tr key={stage} className="border-b border-hairline">
                    <td className="py-4 pr-4 font-semibold text-foreground">{stage}</td>
                    <td className="py-4 pr-4">{does}</td>
                    <td className="py-4 pr-4">{replaces}</td>
                    <td className="py-4">{care}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <p className="mt-6 text-[13px] text-text-dim">
            The agent acts on structured extraction output, not raw document bytes. Tools perform bounded document actions,
            orchestration decides what runs next, and checks enforce completeness before anything ships.
          </p>
        </div>
      </section>

      {/* 0d. Service at scale: outcome steps */}
      <section className="py-20 px-6">
        <div className="mx-auto max-w-7xl">
          <div className="section-head">
            <span className="section-eyebrow">END-TO-END DOCUMENT LIFECYCLE</span>
            <h2>What the agent team runs, end to end.</h2>
            <p className="mt-4 max-w-3xl text-lg text-muted-foreground">
              From chaotic file arrival to verified system sync, executed by your agent harness while humans stay on
              judgment and final sign-off.
            </p>
          </div>

          <div className="mt-10 grid gap-6 md:grid-cols-2 lg:grid-cols-4">
            {[
              { n: '01', title: 'Multi-channel document intake', body: 'Captures incoming VDR zip files, RFPs, contracts, and financial statements via Dropzone, API, or Mailhook.' },
              { n: '02', title: 'Triage and classification', body: 'Splits concatenated PDFs, classifies unseen layouts, and structures messy deal folders automatically.' },
              { n: '03', title: 'Visually-grounded extraction', body: 'Parses complex tables, handwriting, and clauses into structured schemas with clickable page and bounding-box citations.' },
              { n: '04', title: 'Cross-document reconciliation', body: 'Cross-checks figures and terms across separate files, catching revenue mismatches, math errors, and conflicting clauses.' },
              { n: '05', title: 'Rule-based routing and escalation', body: 'Evaluates risks against your firm playbook and routes exceptions to the exact partner or reviewer needed.' },
              { n: '06', title: 'Human-in-the-loop approval gates', body: 'Sends one-click Slack and email review cards with side-by-side PDF proof before anything ships.' },
              { n: '07', title: 'Autonomous deliverable drafting', body: 'Produces audit-ready Excel workpapers, IC deal memos, filled RFPs, or SOW drafts grounded in your Company Brain.' },
              { n: '08', title: 'System sync and audit logging', body: 'Syncs verified records straight into your CRM, ERP, or VDR with a complete, timestamped audit log.' },
            ].map((step) => (
              <div key={step.n} className="glass-panel p-6">
                <span className="process-num mb-3" aria-hidden="true">
                  {step.n}
                </span>
                <h3 className="text-base font-semibold">{step.title}</h3>
                <p className="mt-2 text-[14px] leading-relaxed text-muted-foreground">{step.body}</p>
              </div>
            ))}
          </div>

          <div className="mt-12 glass-panel glass-strong p-8 md:p-10">
            <h3 className="text-xl font-semibold">What we build to make it run</h3>
            <p className="mt-3 max-w-3xl text-[15px] leading-relaxed text-muted-foreground">
              Service at scale is not a chatbot bolted onto your service. It is the operating layer behind it.
            </p>
            <div className="mt-6 grid gap-6 md:grid-cols-3">
              {[
                {
                  title: 'AI agent team',
                  body: 'Named agents with written charters, owners, and limits. Each one does a real job: intake, build, delivery, support, reporting.',
                },
                {
                  title: 'Agent orchestrations',
                  body: 'How work moves between agents and people: hand-offs, shared context, conflict rules, and escalation paths.',
                },
                {
                  title: 'Agent harnesses',
                  body: 'The runtime that runs it: tool access, approval gates, audit logs, and the company brain every agent reads first.',
                },
              ].map((card) => (
                <div key={card.title} className="glass-panel p-6">
                  <h4 className="text-base font-semibold">{card.title}</h4>
                  <p className="mt-2 text-[14.5px] leading-relaxed text-muted-foreground">{card.body}</p>
                </div>
              ))}
            </div>
            <div className="mt-8 flex flex-wrap gap-3">
              <Link href="/ai-native-org-audit" className="glass-button glass-button--primary">
                Get my AI-Native Org Audit
              </Link>
              <Link href="/ai-native-org" className="glass-button">
                See AI-Native Org demos
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* 2. What you get */}
      <section className="py-20 px-6">
        <div className="mx-auto max-w-7xl">
          <div className="section-head">
            <span className="section-eyebrow">What you get</span>
            <h2>Three deliverables. One clear path to an agentic document pipeline.</h2>
            <p className="mt-4 max-w-2xl text-lg text-muted-foreground">
              Most teams do not need more prompts. They need a document workflow that runs at software margins: a company
              brain your agents can trust, a small team of agents with real jobs, and a sequence that starts with one
              workflow instead of a forty page roadmap.
            </p>
          </div>
          <div className="mt-10 grid gap-6 md:grid-cols-3">
            {[
              {
                title: 'Company Brain map',
                body: 'The knowledge AI agents would need about your business, and what is missing. Services, past work, processes, voice, pricing.',
              },
              {
                title: 'Agent workforce',
                body: '5-8 recommended agents with their jobs and review steps. Each one does a real job with the brain.',
              },
              {
                title: 'Start-here plan',
                body: 'The first agent to build and the minimum brain it needs. A clear sequence, not a 40-page deck.',
              },
            ].map((card) => (
              <div key={card.title} className="glass-panel p-7">
                <h3 className="text-lg font-semibold">{card.title}</h3>
                <p className="mt-3 text-[15px] leading-relaxed text-muted-foreground">{card.body}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 4. Why a company brain */}
      <section className="py-20 px-6">
        <div className="mx-auto max-w-3xl">
          <div className="section-head">
            <span className="section-eyebrow">Why a company brain</span>
            <h2>Raw AI breaks on real documents. Your knowledge is the fix.</h2>
          </div>
          <p className="mt-6 text-lg leading-relaxed text-muted-foreground">
            Models keep improving, but agents still guess about your operations. They hallucinate your pricing, invent
            your process, and re-read the same context until the tokens run out. The durable advantage is not a newer
            model. It is the company brain your agents read before every action, governed tool access, and humans who
            approve anything that leaves the building. In agentic document processing, that brain holds your document
            schemas, validation rules, and approval thresholds, so extraction is grounded instead of guessed.
          </p>
          <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {[
              { t: 'Knowledge before automation', b: 'Agents act from structured services, past work, processes, voice, and pricing. No guessing, no drift.' },
              { t: 'One workflow first', b: 'We start with the highest-ROI job (proposals, onboarding, reporting) and expand from proof, not theory.' },
              { t: 'Humans stay in control', b: 'Approval gates on anything client-facing or financial. Agents propose. Your team decides.' },
              { t: 'Owned, not rented', b: 'Your brain lives in your GitHub, Notion, or Claude Code workspace. Zero monthly lock-in.' },
              { t: 'Built for service firms', b: 'B2B consulting, agencies, and professional teams of 5 to 50 who sell expertise, not widgets.' },
              { t: 'Machine-readable by default', b: 'The same structure that powers your agents also makes your site legible to AI assistants.' },
            ].map((item) => (
              <div key={item.t} className="glass-panel p-6">
                <h3 className="text-base font-semibold">{item.t}</h3>
                <p className="mt-2 text-[14.5px] leading-relaxed text-muted-foreground">{item.b}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Bottom conversion */}
      <section className="py-20 px-6">
        <div className="mx-auto max-w-3xl text-center">
          <div className="glass-panel glass-strong p-10">
            <span className="section-eyebrow">14-day pilot-to-production deployment</span>
            <h2 className="mt-3">Start With One Bottleneck. Own the System Forever.</h2>
            <p className="mt-4 text-muted-foreground">
              We map one high-volume workflow, install your custom harness inside your existing Google Drive, Slack,
              Excel, or Private VPC in 14 days, and hand over 100% of the code and Company Brain, with zero platform
              lock-in.
            </p>
            <div className="mt-8 flex flex-wrap justify-center gap-3">
              <Link href="/document-audit" className="glass-button glass-button--primary">
                60s document workflow audit
              </Link>
              <Link href="/pricing" className="glass-button">
                Explore Engagement Tiers →
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* 6. Start free */}
      <section className="py-20 px-6">
        <div className="mx-auto max-w-7xl">
          <div className="section-head">
            <span className="section-eyebrow">Start free</span>
            <h2>Two free audits. Pick one.</h2>
          </div>
          <div className="mt-10 grid gap-6 md:grid-cols-2">
            <div className="glass-panel p-7">
              <h3 className="text-lg font-semibold">AI-Native Org Audit</h3>
              <p className="mt-3 text-[15px] leading-relaxed text-muted-foreground">
                Free. We read your public pages, map the company brain your agents need, design a starter agent team, and
                email a start-here plan. No account required.
              </p>
              <Link href="/org-audit" className="glass-button glass-button--primary mt-5 w-full sm:w-auto">
                Get my AI-Native Org Audit
              </Link>
            </div>
            <div className="glass-panel p-7">
              <h3 className="text-lg font-semibold">Document Workflow Audit</h3>
              <p className="mt-3 text-[15px] leading-relaxed text-muted-foreground">
                Free. Route your documents from humans to harness. We read your public pages, combine them with your
                internal document bottlenecks, and design the agentic document processing pipeline your team needs.
              </p>
              <Link href="/document-audit" className="glass-button mt-5 w-full sm:w-auto">
                60s document workflow audit
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* 6a. How it works */}
      <section className="py-20 px-6 slack-watermark">
        <div className="mx-auto max-w-7xl">
          <div className="section-head">
            <span className="section-eyebrow">How it works</span>
            <h2>Three steps. No call required.</h2>
          </div>
          <div className="mt-10 grid gap-6 md:grid-cols-3">
            {[
              { n: '01', title: 'Enter your domain', body: 'Paste your website URL. That is all we need to start.' },
              { n: '02', title: 'We read your public pages', body: 'We read what is already public and map the knowledge your agents would need.' },
              { n: '03', title: 'You receive your blueprint by email', body: 'A plan for your company brain and agent workforce, with a clear start-here recommendation.' },
            ].map((step) => (
              <div key={step.n} className="glass-panel p-7">
                <span className="process-num mb-4" aria-hidden="true">
                  {step.n}
                </span>
                <h3 className="text-lg font-semibold">{step.title}</h3>
                <p className="mt-3 text-[15px] leading-relaxed text-muted-foreground">{step.body}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 6b. Stack */}
      <section className="py-20 px-6">
        <div className="mx-auto max-w-7xl">
          <div className="section-head">
            <span className="section-eyebrow">Your stack, not ours</span>
            <h2>Built to sit inside the tools you already run.</h2>
            <p className="mt-4 max-w-2xl text-lg text-muted-foreground">
              Managed document processing runs on the stack you already own. The company brain lives where your team works.
              Agents connect through MCP and APIs. No forced migration, no proprietary runtime holding your knowledge
              hostage. Your delivery scales on your infrastructure, not ours.
            </p>
          </div>
          <div className="mt-10 flex flex-wrap gap-3">
            {[
              'GitHub',
              'Notion',
              'Claude Code',
              'Slack',
              'CRM',
              'Google Workspace',
              'ClickUp',
              'Airtable',
              'Zapier',
              'MCP',
              'Email',
              'Webhooks',
            ].map((tool) => (
              <span key={tool} className="glass-chip">
                {tool}
              </span>
            ))}
          </div>
        </div>
      </section>

      {/* 7. FAQ */}
      <section id="faq" className="py-20 px-6">
        <div className="mx-auto max-w-3xl">
          <div className="section-head">
            <span className="section-eyebrow">FAQ</span>
            <h2>Questions, answered.</h2>
          </div>
          <div className="mt-8 space-y-3">
            {[
              { q: 'What do I get?', a: 'A plan for your company brain and agent workforce: the knowledge AI agents would need, 5 to 8 recommended agents with their jobs, and a clear start-here recommendation. Delivered by email.' },
              { q: 'Is it free?', a: 'Yes. Both audits are free. We email you the results. No account needed.' },
              { q: 'What do you read from my site?', a: 'We read your public pages (such as homepage, services, about, pricing, case studies, blog, careers and team pages) and run a few public web searches about your company. We store role titles and counts, not personal details about individuals. We never access anything behind a login.' },
              { q: 'Do you guarantee results?', a: 'Delivered in 14 days with full team handoff, or we keep working until your first agent runs.' },
              { q: 'How long does the build take?', a: 'The AI-Native Org Build is delivered in about two weeks, including a training session and an update process.' },
              { q: 'What is agentic document processing?', a: 'ADP is the use of AI agents to autonomously handle document-centric workflows: triaging files, cross-checking financials, and routing approvals, with visually-grounded bounding-box citations on every field. It is not a single OCR pass. It is tools, orchestration, and checks working together.' },
            ].map((faq) => (
              <details key={faq.q} className="glass-faq-item">
                <summary className="flex cursor-pointer list-none items-center justify-between gap-4 px-5 py-4">
                  <span className="font-semibold">{faq.q}</span>
                  <span aria-hidden="true" className="text-text-dim">+</span>
                </summary>
                <div className="px-5 pb-5 text-[14.5px] leading-relaxed text-muted-foreground">{faq.a}</div>
              </details>
            ))}
          </div>
        </div>
      </section>

      {/* 7b. 48-hour sample batch offer */}
      <section id="diagnostic-offer" className="py-20 px-6">
        <div className="mx-auto max-w-3xl text-center">
          <div className="glass-panel glass-strong p-10">
            <span className="section-eyebrow">48-hour proof</span>
            <h2 className="mt-3">Don't buy promises. Route your messiest folder through our harness for 48 hours.</h2>
            <p className="mt-4 text-muted-foreground">
              Send us one sample batch of your hardest documents. We run it through the production ADP harness and return
              a verified deliverable with bounding-box citations. You see the errors it catches, the time it saves, and
              the approval flow your team would use. No commitment, no sales call required.
            </p>
            <div className="mt-8 flex flex-wrap justify-center gap-3">
              <Link href="/sample-run" className="glass-button glass-button--primary">
                Run a Live Sample PDF →
              </Link>
              <Link href="/contact" className="glass-button">
                Request a 48-Hour Full Batch Audit →
              </Link>
              <Link href={CTAS.booking.url} className="glass-button">
                Book 15-minute scoping call
              </Link>
            </div>
            <p className="mt-5 text-[12.5px] text-text-dim">
              Upload 1 PDF (contract, bank statement, deck, or RFP). Watch our agents extract data, cite pages, and flag risks in under 15 seconds.
            </p>
            <p className="mt-2 text-[12.5px] text-text-dim">
              Need a full 50+ file data room audited? Request a 48-Hour Full Batch Audit →
            </p>
          </div>
        </div>
      </section>

      {/* 7c. Secondary callout to AI-Native Org Engine */}
      <section className="py-20 px-6">
        <div className="mx-auto max-w-7xl">
          <div className="glass-panel p-8 md:p-10 flex flex-wrap items-center justify-between gap-6">
            <div className="max-w-2xl">
              <h2 className="!text-2xl">Looking to automate your entire service firm beyond documents?</h2>
              <p className="mt-3 text-[15px] leading-relaxed text-muted-foreground">
                Explore our AI-Native Org Engine and the free AI-Native Org Audit for the company brain and agent
                workforce behind your whole service.
              </p>
            </div>
            <div className="flex flex-wrap gap-3">
              <Link href="/ai-native-org" className="glass-button glass-button--primary">
                AI-Native Org Engine
              </Link>
              <Link href="/org-audit" className="glass-button">
                Free AI-Native Org Audit
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* 8. Footer CTA with Whop link */}
      <section className="py-20 px-6">
        <div className="mx-auto max-w-3xl text-center">
          <h2>Ready to deliver your service at scale?</h2>
          <p className="mt-4 text-muted-foreground">Start with a free audit. Or talk to us.</p>
          <div className="mt-8 flex flex-wrap justify-center gap-3">
            <Link href="/document-audit" className="glass-button glass-button--primary">
              60s document workflow audit
            </Link>
            <Link href={CTAS.booking.url} className="glass-button">
              Book 15-minute scoping call
            </Link>
          </div>
          <p className="mt-6 text-[12.5px] text-text-dim">
            Audits and blueprints are guidance, not guaranteed outcomes.
          </p>
        </div>
      </section>
    </main>
  )
}

type BrainNode = { x: number; y: number; r: number; label?: string; kind?: 'hub' | 'tool' | 'knowledge' | 'channel' }

/** Deterministic mulberry32 PRNG so SSR and client render the same dense mesh. */
function mulberry32(seed: number) {
  let t = seed >>> 0
  return () => {
    t = (t + 0x6d2b79f5) >>> 0
    let r = Math.imul(t ^ (t >>> 15), 1 | t)
    r = (r + Math.imul(r ^ (r >>> 7), 61 | r)) ^ r
    return ((r ^ (r >>> 14)) >>> 0) / 4294967296
  }
}

const VIEW_W = 720
const VIEW_H = 560
const HUB = { x: 360, y: 275 }

// Primary labeled nodes: knowledge + tool + channel components of a company brain.
const PRIMARY_NODES: BrainNode[] = [
  { x: 148, y: 120, r: 15, label: 'Services', kind: 'knowledge' },
  { x: 300, y: 78, r: 13, label: 'Past work', kind: 'knowledge' },
  { x: 470, y: 100, r: 14, label: 'Processes', kind: 'knowledge' },
  { x: 590, y: 175, r: 13, label: 'Voice', kind: 'knowledge' },
  { x: 620, y: 320, r: 14, label: 'Pricing', kind: 'knowledge' },
  { x: 540, y: 430, r: 13, label: 'Proof', kind: 'knowledge' },
  { x: 360, y: 480, r: 14, label: 'Team', kind: 'knowledge' },
  { x: 180, y: 450, r: 13, label: 'Data', kind: 'knowledge' },
  { x: 95, y: 320, r: 14, label: 'Ops', kind: 'knowledge' },
  { x: 100, y: 210, r: 15, label: 'MCP tools', kind: 'tool' },
  { x: 230, y: 175, r: 12, label: 'Skills', kind: 'tool' },
  { x: 520, y: 70, r: 12, label: 'Slack', kind: 'channel' },
  { x: 640, y: 250, r: 13, label: 'CRM', kind: 'channel' },
  { x: 470, y: 500, r: 12, label: 'Notion', kind: 'channel' },
  { x: 90, y: 400, r: 12, label: 'GitHub', kind: 'channel' },
  { x: 250, y: 520, r: 12, label: 'Agents', kind: 'tool' },
]

const PRIMARY_EDGES: Array<{ a: number; b: number; accent?: boolean }> = [
  { a: -1, b: 0, accent: true }, { a: -1, b: 2, accent: true }, { a: -1, b: 4, accent: true },
  { a: -1, b: 6, accent: true }, { a: -1, b: 8, accent: true }, { a: -1, b: 9, accent: true },
  { a: -1, b: 12, accent: true }, { a: -1, b: 15, accent: true },
  { a: 0, b: 1 }, { a: 1, b: 2, accent: true }, { a: 2, b: 3 }, { a: 3, b: 4, accent: true },
  { a: 4, b: 5 }, { a: 5, b: 6, accent: true }, { a: 6, b: 7 }, { a: 7, b: 8, accent: true },
  { a: 8, b: 0 }, { a: 9, b: 10, accent: true }, { a: 10, b: 1 },
  { a: 11, b: 2 }, { a: 12, b: 4 }, { a: 13, b: 6 }, { a: 14, b: 8 }, { a: 15, b: 6, accent: true },
  { a: 9, b: 0 }, { a: 11, b: 12 }, { a: 14, b: 15 },
]

type MeshDot = { x: number; y: number; r: number; o: number }
type MeshEdge = { x1: number; y1: number; x2: number; y2: number; o: number }

/** ~900 micro-nodes + sparse edges → dense “thousands of nodes” premium mesh. */
function buildMesh(): { dots: MeshDot[]; edges: MeshEdge[] } {
  const rand = mulberry32(0xa1c5e7)
  const dots: MeshDot[] = []
  const cols = 36
  const rows = 28
  const padX = 18
  const padY = 16
  const cellW = (VIEW_W - padX * 2) / (cols - 1)
  const cellH = (VIEW_H - padY * 2) / (rows - 1)

  for (let row = 0; row < rows; row++) {
    for (let col = 0; col < cols; col++) {
      // Skip cells too close to the hub so the center stays readable.
      const jx = (rand() - 0.5) * cellW * 0.7
      const jy = (rand() - 0.5) * cellH * 0.7
      const x = padX + col * cellW + jx
      const y = padY + row * cellH + jy
      const dx = x - HUB.x
      const dy = y - HUB.y
      const dist = Math.hypot(dx, dy)
      if (dist < 78) continue
      // Outer ring denser, inner slightly sparser.
      const edgeBias = Math.min(1, dist / 220)
      if (rand() > 0.55 + edgeBias * 0.4) continue
      dots.push({
        x,
        y,
        r: 0.7 + rand() * 1.6,
        o: 0.18 + rand() * 0.42,
      })
    }
  }

  // Extra free-floating dust particles for volume.
  for (let i = 0; i < 280; i++) {
    const x = padX + rand() * (VIEW_W - padX * 2)
    const y = padY + rand() * (VIEW_H - padY * 2)
    if (Math.hypot(x - HUB.x, y - HUB.y) < 70) continue
    dots.push({ x, y, r: 0.5 + rand() * 1.1, o: 0.12 + rand() * 0.3 })
  }

  // Connect nearby dots (k-nearest within radius) for a living mesh.
  const edges: MeshEdge[] = []
  const maxEdges = 1100
  for (let i = 0; i < dots.length && edges.length < maxEdges; i++) {
    const a = dots[i]
    let linked = 0
    for (let j = i + 1; j < dots.length && linked < 3; j++) {
      const b = dots[j]
      const d = Math.hypot(a.x - b.x, a.y - b.y)
      if (d > 48) continue
      if (rand() > 0.42) continue
      edges.push({
        x1: a.x,
        y1: a.y,
        x2: b.x,
        y2: b.y,
        o: 0.08 + rand() * 0.16,
      })
      linked++
    }
  }

  // Hub spokes into the mesh for depth.
  for (let i = 0; i < dots.length && i < 40; i += 3) {
    const d = dots[i]
    if (Math.hypot(d.x - HUB.x, d.y - HUB.y) < 110) continue
    edges.push({
      x1: HUB.x,
      y1: HUB.y,
      x2: d.x,
      y2: d.y,
      o: 0.06 + rand() * 0.1,
    })
  }

  return { dots, edges }
}

const MESH = buildMesh()

function nodeFill(kind: BrainNode['kind']) {
  if (kind === 'tool') return '#2A8C82'
  if (kind === 'channel') return '#8a7a68'
  if (kind === 'knowledge') return '#8A9A94'
  return 'url(#brainHub)'
}

function CompanyBrainVisual() {
  const point = (index: number): { x: number; y: number } =>
    index === -1 ? HUB : PRIMARY_NODES[index]

  return (
    <div className="hero-visual">
      <div className="glass-panel glass-strong glass-interactive hero-visual__panel">
        <div className="hero-visual__chrome">
          <span className="layer-tag">
            <span className="layer-dot" />
            Company brain
          </span>
          <span className="hero-visual__meta">MCP · Skills · Slack · CRM · Live</span>
        </div>

        <div className="hero-visual__stage">
          <svg
            viewBox={`0 0 ${VIEW_W} ${VIEW_H}`}
            xmlns="http://www.w3.org/2000/svg"
            role="img"
            aria-label="Company brain network connecting services, MCP tools, skills, Slack, CRM, pricing and agent knowledge"
            className="hero-visual__svg"
          >
            <defs>
              <linearGradient id="brainHub" x1="0%" y1="0%" x2="100%" y2="100%">
                <stop offset="0%" stopColor="#2A8C82" />
                <stop offset="100%" stopColor="#8FD3C6" />
              </linearGradient>
              <radialGradient id="brainWash" cx="50%" cy="48%" r="58%">
                <stop offset="0%" stopColor="#ffffff" stopOpacity="0.96" />
                <stop offset="55%" stopColor="#f7f1e8" stopOpacity="0.78" />
                <stop offset="100%" stopColor="#efe6da" stopOpacity="0.4" />
              </radialGradient>
              <filter id="brainGlow" x="-40%" y="-40%" width="180%" height="180%">
                <feGaussianBlur stdDeviation="10" result="blur" />
                <feComposite in="SourceGraphic" in2="blur" operator="over" />
              </filter>
              <filter id="brainSoft" x="-50%" y="-50%" width="200%" height="200%">
                <feGaussianBlur stdDeviation="18" result="blur" />
                <feComposite in="SourceGraphic" in2="blur" operator="over" />
              </filter>
            </defs>

            <rect width={VIEW_W} height={VIEW_H} fill="url(#brainWash)" />
            <circle cx="110" cy="80" r="160" fill="#e8dccf" opacity="0.32" />
            <circle cx="600" cy="470" r="180" fill="#f0d5c4" opacity="0.26" />
            <circle cx={HUB.x} cy={HUB.y} r="170" fill="#2A8C82" opacity="0.06" />

            {/* Dense micro-mesh */}
            <g aria-hidden="true">
              {MESH.edges.map((e, i) => (
                <line
                  key={`me-${i}`}
                  x1={e.x1}
                  y1={e.y1}
                  x2={e.x2}
                  y2={e.y2}
                  stroke="rgba(138,154,148,.55)"
                  strokeWidth="0.7"
                  opacity={e.o}
                />
              ))}
              {MESH.dots.map((d, i) => (
                <circle
                  key={`md-${i}`}
                  cx={d.x}
                  cy={d.y}
                  r={d.r}
                  fill={i % 7 === 0 ? '#E8A317' : '#5F706A'}
                  opacity={d.o}
                />
              ))}
            </g>

            {/* Orbital rings */}
            <circle cx={HUB.x} cy={HUB.y} r="188" fill="none" stroke="rgba(138,154,148,.12)" strokeWidth="1" strokeDasharray="4 10" />
            <circle cx={HUB.x} cy={HUB.y} r="128" fill="none" stroke="rgba(42,140,130,.14)" strokeWidth="1" />

            {/* Primary edges */}
            {PRIMARY_EDGES.map((edge, i) => {
              const from = point(edge.a)
              const to = point(edge.b)
              return (
                <line
                  key={`e-${i}`}
                  x1={from.x}
                  y1={from.y}
                  x2={to.x}
                  y2={to.y}
                  stroke={edge.accent ? 'rgba(42,140,130,.75)' : 'rgba(138,154,148,.32)'}
                  strokeWidth={edge.accent ? 2.5 : 1.5}
                  strokeLinecap="round"
                />
              )
            })}

            {/* Primary labeled nodes */}
            {PRIMARY_NODES.map((node) => (
              <g key={node.label}>
                <circle
                  cx={node.x}
                  cy={node.y}
                  r={node.r + 7}
                  fill={node.kind === 'tool' || node.kind === 'channel' ? 'rgba(42,140,130,.1)' : 'rgba(255,253,248,.75)'}
                  stroke={node.kind === 'tool' || node.kind === 'channel' ? 'rgba(42,140,130,.3)' : 'rgba(255,255,255,.92)'}
                  strokeWidth="1"
                />
                <circle
                  cx={node.x}
                  cy={node.y}
                  r={node.r}
                  fill={nodeFill(node.kind)}
                  filter={node.kind === 'tool' ? 'url(#brainGlow)' : undefined}
                />
                <circle
                  cx={node.x - node.r * 0.25}
                  cy={node.y - node.r * 0.3}
                  r={node.r * 0.28}
                  fill="#fff"
                  opacity="0.35"
                />
                <text
                  x={node.x}
                  y={node.y + node.r + 18}
                  textAnchor="middle"
                  fontSize="12"
                  fontWeight="600"
                  fill="#55665F"
                >
                  {node.label}
                </text>
              </g>
            ))}

            {/* Hub */}
            <circle cx={HUB.x} cy={HUB.y} r="56" fill="rgba(42,140,130,.14)" filter="url(#brainSoft)" />
            <circle cx={HUB.x} cy={HUB.y} r="42" fill="url(#brainHub)" filter="url(#brainGlow)" />
            <circle cx={HUB.x - 10} cy={HUB.y - 12} r="12" fill="#fff" opacity="0.28" />
            <circle cx={HUB.x} cy={HUB.y} r="14" fill="#fffdf8" opacity="0.92" />
            <text
              x={HUB.x}
              y={HUB.y + 70}
              textAnchor="middle"
              fontSize="13"
              fontWeight="700"
              fill="#0F3D3E"
              letterSpacing="0.04em"
            >
              COMPANY BRAIN
            </text>
          </svg>
        </div>

        <div className="hero-visual__footer" aria-hidden="true">
          <span className="glass-chip">MCP tools</span>
          <span className="glass-chip">Skills</span>
          <span className="glass-chip">Slack</span>
          <span className="glass-chip">CRM</span>
          <span className="glass-chip glass-chip--accent">Agents ready</span>
        </div>
      </div>
    </div>
  )
}
