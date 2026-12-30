import Link from 'next/link'

const reality = [
  {
    title: 'Manual Prompting Is Not Automation',
    body: 'Claude, ChatGPT, and Codex seats make people faster, but personal habits, context, checks, and approvals disappear when someone closes the laptop. Work is not compounding across the company.',
  },
  {
    title: 'More Text Is Not More Output',
    body: 'AI drafts summaries, emails, proposals, and code, yet humans still copy outputs into CRM, Drive, finance, project tools, and client-facing documents. The bottleneck moves from generation to verification and execution.',
  },
  {
    title: 'Synchronous Chat Is Not Infrastructure',
    body: 'Real scale requires long-running agents, permanent memory, safe tools, scheduled jobs, and approval gates. Not another chat window; a company operating system.',
  },
]

const pillars = [
  {
    title: 'Context Must Be Permanent, Not Pasted',
    body: 'SOPs, frameworks, pricing, ICP, transcripts, past decisions, evidence, and numeric rules live in a Company Brain every agent reads before acting.',
  },
  {
    title: 'Playbooks Beat Improvisation',
    body: 'Role-specific SKILL.md packs define job descriptions, inputs, outputs, examples, rubrics, guardrails, approval thresholds, and handoffs.',
  },
  {
    title: 'Safe Tools Require a Dedicated Runtime',
    body: 'A Sandboxed Agent Computer and Governed MCP Tool Mesh run long-running work across Slack, Drive, Linear, CRM, finance, and transcripts with permissions and audit logs.',
  },
  {
    title: 'Autonomy Works Because Humans Stay in Control',
    body: 'High-stakes actions pause for one-click approval. Agents prepare verified work; your team evaluates quality, numeric accuracy, risk, cost, and final judgment.',
  },
]

const layers = [
  ['01', 'Company Brain', 'Permissioned, version-controlled memory for frameworks, SOPs, transcripts, evidence, pricing, and past decisions.'],
  ['02', 'Model Router, Precision RAG & Fine-Tuning', 'Governed hybrid retrieval over the live Company Brain, with routing across frontier and domain-tuned models; fine-tuning only where accuracy or unit economics justify it.'],
  ['03', 'Sandboxed Agent Computer', 'Isolated client-owned runtime for long-running research, code execution, and browser work.'],
  ['04', 'Agent Factory', 'Pairs domain-tuned models with Company Brain schemas, SKILL.md playbooks, and HITL loops to mint and recalibrate Expert Agents.'],
  ['05', 'Departmental Skills Packs', 'SKILL.md instructions, pricing boundaries, escalation rules, and domain rubrics.'],
  ['06', 'Governed MCP Tool Mesh', 'Read/write connectors into Slack & Telegram, Drive, CRM, ERP, and internal databases with audit logs.'],
  ['07', 'Deterministic Verification & FinOps', 'Math checks, citation validators, rate limits, and per-task cost tracking.'],
  ['08', 'Slack & Telegram Approval Gates', 'One-click Approve, Edit, or Reject with cited drafts, confidence, cost, and risk.'],
]

const outcomes = [
  {
    title: 'Deal, RFP & Revenue Expert Agent',
    body: 'Produces cited account trackers, pipeline diagnostics, objection maps, proposal strategy, and priced SOW drafts. Evaluate pipeline quality, win rate, cycle time, rework, approval latency, and cost per completed task.',
  },
  {
    title: 'Financial Tie-Out & Diligence Expert (ADP)',
    body: 'Reconciles models, contracts, statements, filings, and evidence; flags exceptions and tie-outs. Score precision, recall, citation accuracy, exception quality, numeric correctness, and verified output time.',
  },
  {
    title: 'Market & Competitive Intelligence Analyst',
    body: 'Builds daily cited research trackers on competitors, markets, pricing, products, and accounts. Measure freshness, source quality, signal relevance, analyst review time, and downstream action.',
  },
  {
    title: 'Operations & Scope Governance Expert',
    body: 'Turns transcripts into scope, workstreams, briefs, owners, dates, and follow-ups. Measure completion rate, handoff latency, rework, escalation, customer outcomes, and cost.',
  },
]

export function CompanyHarnessSections() {
  return (
    <>
      <section className="py-24 px-6" aria-labelledby="reality-check-h">
        <div className="mx-auto max-w-7xl rounded-2xl border border-slate-200 bg-white p-8 shadow-sm md:p-12">
          <span className="section-eyebrow">The AI Workforce Era</span>
          <h2 id="reality-check-h" className="mt-3">Why Typing Prompts Isn&rsquo;t Automation</h2>
          <div className="mt-10 grid gap-6 md:grid-cols-3">
            {reality.map((c) => <Card key={c.title} title={c.title} body={c.body} />)}
          </div>
        </div>
      </section>

      <section className="py-24 px-6" aria-labelledby="harness-thesis-h">
        <div className="mx-auto max-w-7xl rounded-2xl border border-slate-200 bg-white p-8 shadow-sm md:p-12">
          <span className="section-eyebrow">Company Harness Thesis</span>
          <h2 id="harness-thesis-h" className="mt-3">Why Models Need a Harness to Run a Business</h2>
          <p className="mt-4 max-w-3xl text-lg text-muted-foreground">
            A model is intelligence, not an operating system. Company Harness supplies memory, skills, safe tools, execution, evaluation, and approval so AI work compounds instead of resetting every conversation.
          </p>
          <div className="mt-10 grid gap-6 md:grid-cols-2 lg:grid-cols-4">
            {pillars.map((c) => <Card key={c.title} title={c.title} body={c.body} />)}
          </div>
        </div>
      </section>

      <section className="py-24 px-6" aria-labelledby="five-layer-h">
        <div className="mx-auto max-w-7xl">
          <span className="section-eyebrow">Deployed in two weeks</span>
          <h2 id="five-layer-h" className="mt-3">Inside the 8-Layer Company Harness</h2>
          <div className="mt-10 grid gap-6 md:grid-cols-2 lg:grid-cols-5">
            {layers.map(([n, title, body]) => (
              <div key={title} className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
                <p className="font-mono text-[12px] text-slate-500">{n}</p>
                <h3 className="mt-3 text-base font-semibold">{title}</h3>
                <p className="mt-3 text-[14px] leading-relaxed text-muted-foreground">{body}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-24 px-6 slack-watermark" aria-labelledby="outcomes-h">
        <div className="mx-auto max-w-7xl rounded-2xl border border-slate-200 bg-white p-8 shadow-sm md:p-12">
          <span className="section-eyebrow">Domain-Trained Expert Agents</span>
          <h2 id="outcomes-h" className="mt-3">Real Business Outcomes, Measured</h2>
          <p className="mt-4 max-w-3xl text-lg text-muted-foreground">
            Departments get analyst agents with clear jobs, not vague AI employees. Evaluate role quality, numeric accuracy, citation correctness, completeness, calibration, time saved, rework, approval latency, escalation rate, and cost per completed task.
          </p>
          <div className="mt-10 grid gap-6 md:grid-cols-2 lg:grid-cols-4">
            {outcomes.map((c) => <Card key={c.title} title={c.title} body={c.body} />)}
          </div>
        </div>
      </section>

      <section className="py-16 px-6" aria-labelledby="adp-phase-h">
        <div className="mx-auto max-w-5xl rounded-2xl border border-slate-200 bg-white p-8 shadow-lg md:p-12">
          <span className="section-eyebrow">Phase 2 Expansion</span>
          <h2 id="adp-phase-h" className="mt-3">Need High-Volume PDF, Invoice &amp; Financial Reconciliation?</h2>
          <p className="mt-4 text-lg leading-relaxed text-muted-foreground">
            Add the Agentic Document Processing (ADP) Document Harness inside Company Harness for clickable bounding-box proof, document tie-outs, and high-volume reconciliation.
          </p>
          <div className="mt-7 flex flex-wrap gap-3">
            <Link href="/adp" className="glass-button glass-button--primary">Explore ADP Document Harnesses →</Link>
            <Link href="/diagnostics/ai-native-ops" className="glass-button">Audit Your Service-as-Software Potential →</Link>
          </div>
        </div>
      </section>
    </>
  )
}

function Card({ title, body }: { title: string; body: string }) {
  return (
    <div className="rounded-2xl border border-slate-200 bg-white p-7 shadow-sm transition hover:-translate-y-1 hover:border-slate-900">
      <h3 className="text-lg font-semibold">{title}</h3>
      <p className="mt-3 text-[15px] leading-relaxed text-muted-foreground">{body}</p>
    </div>
  )
}
