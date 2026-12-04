import Link from 'next/link'

const reality = [
  {
    title: 'Manual Prompting Replaced Software Clicking',
    body: 'Your team stopped clicking through SaaS menus only to spend hours every day feeding context into chat windows. Close the laptop, and work stops.',
  },
  {
    title: 'More Text Is Not More Output',
    body: 'AI writes summaries, emails, and code faster than ever, yet human staff still manually copy-paste outputs into your CRM, Google Drive, Linear, and billing systems.',
  },
  {
    title: 'Chat Windows vs. Long-Running Infrastructure',
    body: 'Real scale happens when agents run asynchronously on dedicated infrastructure, read your company rules automatically, and execute multi-step workflows while you sleep.',
  },
]

const pillars = [
  {
    title: 'Context Must Be Permanent, Not Pasted',
    body: 'Your pricing rules, SOPs, past proposals, and client history belong in a structured Company Brain that every agent reads automatically before acting.',
  },
  {
    title: 'Playbooks Beat Improvisation',
    body: 'Instead of relying on whoever writes the best prompt, Role-Specific Skills Packs give every agent repeatable, step-by-step operating instructions.',
  },
  {
    title: 'Safe Tools Require a Dedicated Runtime',
    body: 'Long-running agents need a Sandboxed Agent Computer and a Governed MCP Tool Mesh so they can work across Slack, Drive, Linear, and CRM 24/7 without touching employee laptops or making unauthorized changes.',
  },
  {
    title: 'Autonomy Works Because Humans Stay in Control',
    body: 'Every high-stakes action, sending a proposal, updating a deal, or issuing an invoice, pauses at a One-Click Human Approval Gate in Slack or Telegram. Agents do 95% of the heavy lifting; your team makes the final call.',
  },
]

const layers = [
  {
    n: '01',
    title: 'Company Brain',
    body: 'Institutional memory and rules. Your SOPs, pricing logic, ICP playbooks, and call transcripts organized in Git/Markdown plus Docmost and Engram so agents never forget how your company operates.',
  },
  {
    n: '02',
    title: 'Role-Specific Skills Packs',
    body: 'SKILL.md operating playbooks for Sales, Onboarding, Support, and Operations that Claude, Codex, and Grok load automatically.',
  },
  {
    n: '03',
    title: 'Governed MCP Tool Mesh',
    body: 'Model Context Protocol connectors wired securely into Google Workspace, Slack, Linear, Calendar, and CRM with strict permission boundaries.',
  },
  {
    n: '04',
    title: 'Dedicated Sandboxed Agent Computer',
    body: 'A private, client-owned cloud runtime or VPS where long-running agents execute background workflows, browser actions, and scheduled jobs 24/7.',
  },
  {
    n: '05',
    title: 'Human-in-the-Loop Approval Gates',
    body: 'Instant Slack and Telegram review cards on every external action, with seamless modular expansion into ADP Document Harnesses.',
  },
]

const outcomes = [
  {
    title: 'Sales & Proposal Engine',
    body: 'Turns a 15-minute call transcript into a priced Statement of Work and e-signature link in 3 minutes, down from 2 days.',
  },
  {
    title: 'Zero-Touch Client Onboarding',
    body: 'Creates shared Drive workspaces, Linear sprint boards, and welcome briefs in 30 seconds after contract signature.',
  },
  {
    title: 'Inbox & Support Triage',
    body: 'Drafts policy-accurate customer replies grounded in your Company Brain in under 1 minute for one-click sign-off.',
  },
  {
    title: 'Daily Executive & Pipeline Briefings',
    body: 'Delivers a morning command summary across Slack, CRM, and project boards automatically at 8:00 AM.',
  },
]

export function CompanyHarnessSections() {
  return (
    <>
      <section className="py-20 px-6" aria-labelledby="reality-check-h">
        <div className="mx-auto max-w-7xl">
          <div className="section-head">
            <span className="section-eyebrow">The 2027 Reality Check</span>
            <h2 id="reality-check-h">Why Typing Prompts Isn&rsquo;t Automation</h2>
            <p className="mt-4 max-w-3xl text-lg text-muted-foreground">
              Companies that bought Claude, ChatGPT, or Codex seats can still feel stuck: manual prompting replaced clicking, synchronous chat is not constant supervision, and autonomous execution requires infrastructure.
            </p>
          </div>
          <div className="mt-10 grid gap-6 md:grid-cols-3">
            {reality.map((c) => <Card key={c.title} title={c.title} body={c.body} />)}
          </div>
        </div>
      </section>

      <section className="py-20 px-6" aria-labelledby="harness-thesis-h">
        <div className="mx-auto max-w-7xl">
          <div className="section-head">
            <span className="section-eyebrow">Company Harness Thesis</span>
            <h2 id="harness-thesis-h">Why Models Need a Harness to Run a Business</h2>
            <p className="mt-4 max-w-3xl text-lg text-muted-foreground">
              An AI model is pure intelligence, but intelligence without structure, memory, and safe tools cannot run a company. In 2027, winning companies don&rsquo;t just buy AI seats; they deploy a Company Harness.
            </p>
          </div>
          <div className="mt-10 grid gap-6 md:grid-cols-2 lg:grid-cols-4">
            {pillars.map((c) => <Card key={c.title} title={c.title} body={c.body} />)}
          </div>
        </div>
      </section>

      <section className="py-20 px-6" aria-labelledby="five-layer-h">
        <div className="mx-auto max-w-7xl">
          <div className="section-head">
            <span className="section-eyebrow">Deployed in 7 Days</span>
            <h2 id="five-layer-h">Inside the 5-Layer Company Harness</h2>
          </div>
          <div className="mt-10 grid gap-6 md:grid-cols-2 lg:grid-cols-5">
            {layers.map((c) => (
              <div key={c.title} className="glass-panel p-6">
                <p className="text-[12px] font-semibold" style={{ color: 'var(--accent-ink)' }}>{c.n}</p>
                <h3 className="mt-2 text-base font-semibold">{c.title}</h3>
                <p className="mt-3 text-[14px] leading-relaxed text-muted-foreground">{c.body}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-20 px-6 slack-watermark" aria-labelledby="outcomes-h">
        <div className="mx-auto max-w-7xl">
          <div className="section-head">
            <span className="section-eyebrow">Long-Running Agents</span>
            <h2 id="outcomes-h">Real Business Outcomes</h2>
            <p className="mt-4 max-w-3xl text-lg text-muted-foreground">
              Reclaim 20+ hours per week per team, run operations 24/7 without manual supervision, keep mandatory human approval control, and scale revenue without scaling headcount.
            </p>
          </div>
          <div className="mt-10 grid gap-6 md:grid-cols-2 lg:grid-cols-4">
            {outcomes.map((c) => <Card key={c.title} title={c.title} body={c.body} />)}
          </div>
        </div>
      </section>

      <section className="py-16 px-6" aria-labelledby="adp-phase-h">
        <div className="mx-auto max-w-5xl glass-panel glass-strong p-8 md:p-12">
          <span className="section-eyebrow">Phase 2 Expansion</span>
          <h2 id="adp-phase-h" className="mt-3">Need High-Volume PDF, Invoice &amp; Financial Reconciliation?</h2>
          <p className="mt-4 text-lg leading-relaxed text-muted-foreground">
            Once your Company Harness is live, add our 14-Day Agentic Document Processing (ADP) Harness to extract, cross-check, and reconcile complex PDFs with clickable bounding-box proof.
          </p>
          <div className="mt-7 flex flex-wrap gap-3">
            <Link href="/adp" className="glass-button glass-button--primary">Explore ADP Document Harnesses →</Link>
            <Link href="/document-audit" className="glass-button">Run 60s Document Audit →</Link>
          </div>
        </div>
      </section>
    </>
  )
}

function Card({ title, body }: { title: string; body: string }) {
  return (
    <div className="glass-panel p-7">
      <h3 className="text-lg font-semibold">{title}</h3>
      <p className="mt-3 text-[15px] leading-relaxed text-muted-foreground">{body}</p>
    </div>
  )
}
