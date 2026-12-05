import Link from 'next/link'
import { CTAS } from '@/lib/offer'
import { CompanyHarnessAuditQuiz } from '@/components/company-harness-audit-quiz'

const analysts = [
  {
    title: 'Executive & Corporate Strategy Analyst',
    body: 'Synthesizes cross-department KPIs, board metrics, and market intelligence into two-page decision drafts in Slack. Evaluate clarity, correctness, completeness, calibration, citation quality, reviewer time saved, and cost per completed task.',
    tag: 'company-brain / strategy-analyst.md',
  },
  {
    title: 'Sales & Revenue Strategy Analyst',
    body: 'Turns 15-minute discovery calls, CRM data, and past proposals into cited account research trackers and priced SOWs. Track pipeline quality, win rate, cycle time, rework, approval latency, and cost per completed task.',
    tag: 'skills / sales-strategy.md',
  },
  {
    title: 'Deal, Finance & Diligence Analyst (ADP Module)',
    body: 'Audits financial statements, invoices, and data rooms into verified diligence packs with clickable PDF bounding-box citations. Score numeric accuracy, tie-out quality, exception detection, citation accuracy, rework, and verified output time.',
    tag: 'skills / diligence-pack.md',
  },
  {
    title: 'Client Delivery & Operations Analyst',
    body: 'Maps call transcripts and SOPs into project scopes, risk trackers, and client readiness briefs automatically. Measure completion rate, handoff latency, rework, escalation rate, customer outcomes, and cost per completed task.',
    tag: 'skills / operations-brief.md',
  },
]

const harnessLayers = [
  ['01. Company Brain (Your Frameworks & IP)', 'Permanent memory of SOPs, frameworks, pricing, transcripts, evidence, firm rules, and past decisions.'],
  ['02. Departmental Skills Packs (SKILL.md)', 'Role-specific playbooks, rubrics, examples, guardrails, approval thresholds, and handoffs for every analyst agent.'],
  ['03. Governed MCP Tool Mesh', 'Permissioned connectors into Slack, Drive, Notion, transcripts, CRM, finance, project tools, and internal data with audit logs.'],
  ['04. Sandboxed Agent Computer', 'Private client-owned runtime for scheduled, long-running, browser, file, and cross-tool work outside employee laptops.'],
  ['05. Slack Approval Gates', 'Monochrome Slack approval cards with cited drafts, changes, confidence, cost, risk, and one-click approve, edit, or reject controls.'],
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
                COMPANY HARNESS DEPLOYMENT · DEPARTMENT-WIDE AI STRATEGY ANALYSTS
              </span>

              <h1 id="hero-h" className="hero-title mt-5 max-w-4xl text-3xl font-bold tracking-tight md:text-5xl">
                Generic AI writes MBA fluff. Deploy a team of AI Strategy Analysts across every department, without adding $200k+ in monthly payroll.
              </h1>

              <p className="hero-lede mt-5 max-w-3xl text-base text-slate-600 md:text-lg">
                We build the Company Harness that gives every department an AI Strategy Analyst trained on your firm’s frameworks, call transcripts, and market intelligence, delivering cited research trackers, diligence packs, and two-page decision drafts directly in Slack.
              </p>

              <div className="mt-5 flex flex-wrap gap-3">
                <a href="#harness-audit" className="glass-button glass-button--primary">
                  Build My AI Strategy Analyst Blueprint (60s Audit) →
                </a>
                <Link href={CTAS.booking.url || 'https://cal.com'} className="glass-button">
                  Book 15-Min Scoping Call
                </Link>
              </div>

              <div className="mt-6 flex flex-wrap gap-2" aria-label="Proof">
                {[
                  'Live in 7 Days',
                  '$150k/Yr Analyst Output at Compute Cost',
                  'Clickable Source Citations',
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

      <section className="py-20 px-6" aria-labelledby="contrast-h">
        <div className="mx-auto max-w-7xl rounded-2xl border border-slate-200 bg-white p-6 shadow-sm md:p-10">
          <span className="section-eyebrow">The Contrast (MBA Fluff vs. Cited Strategy Output)</span>
          <h2 id="contrast-h" className="mt-3">Generic AI Chatbots vs. Departmental AI Strategy Analysts Inside Your Company Harness</h2>
          <div className="mt-8 grid gap-6 md:grid-cols-2">
            <article className="rounded-xl border border-slate-200 bg-white p-6 shadow-sm">
              <h3 className="text-lg font-semibold">Generic AI Chatbots</h3>
              <p className="mt-3 text-[15px] leading-relaxed text-muted-foreground">Unverified prose, zero firm context, requires constant prompting. Outputs cannot be tied to your IP, transcripts, numbers, or approval trail.</p>
            </article>
            <article className="rounded-xl border border-slate-200 bg-white p-6 shadow-sm">
              <h3 className="text-lg font-semibold">Departmental AI Strategy Analysts Inside Your Company Harness</h3>
              <p className="mt-3 text-[15px] leading-relaxed text-muted-foreground">Trained on your IP, delivering cited research trackers, diligence packs, and two-page decision drafts in Slack with evidence, numeric checks, evaluation, and one-click approval.</p>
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
                <h3 className="mt-4 text-lg font-semibold">{a.title}</h3>
                <p className="mt-3 text-[14px] leading-relaxed text-muted-foreground">{a.body}</p>
                <div aria-hidden="true" className="mt-5 rounded-xl border border-slate-200 bg-white p-3 font-mono text-[11px] text-slate-500">Slack approval card: Approve · Edit · Reject</div>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="py-20 px-6" aria-labelledby="harness-layers-h">
        <div className="mx-auto max-w-7xl rounded-2xl border border-slate-200 bg-white p-6 shadow-sm md:p-10">
          <span className="section-eyebrow">Under the Hood: The 5-Layer Company Harness (Installed in 7 Days)</span>
          <h2 id="harness-layers-h" className="mt-3">Inside the 5-Layer Company Harness Architecture</h2>
          <div className="mt-8 grid gap-6 md:grid-cols-2 lg:grid-cols-5">
            {harnessLayers.map(([title, body]) => (
              <article key={title} className="rounded-xl border border-slate-200 bg-white p-6 shadow-sm">
                <h3 className="text-base font-semibold">{title}</h3>
                <p className="mt-3 text-[14px] leading-relaxed text-muted-foreground">{body}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="py-20 px-6" aria-labelledby="phase2-h">
        <div className="mx-auto max-w-5xl rounded-2xl border border-slate-200 bg-white p-8 shadow-lg md:p-10">
          <span className="section-eyebrow">Phase 2 Expansion Banner</span>
          <h2 id="phase2-h" className="mt-3">Workflow 1 → Company-Wide Workforce → Phase 2 ADP</h2>
          <p className="mt-4 text-lg leading-relaxed text-muted-foreground">Keep /document-audit and /adp intact for teams needing high-volume PDF and financial tie-out automation. Add the ADP Document Harness inside Company Harness, then review pricing.</p>
          <p className="mt-4 text-[14px] text-muted-foreground">Phase 2 links: /adp and /document-audit.</p>
          <div className="mt-7 flex flex-wrap gap-3">
            <Link href="/adp" className="glass-button glass-button--primary">Explore ADP</Link>
            <Link href="/document-audit" className="glass-button">Run 60s Document Workflow Audit</Link>
            <Link href="/pricing" className="glass-button">Pricing</Link>
          </div>
        </div>
      </section>
    </main>
  )
}
