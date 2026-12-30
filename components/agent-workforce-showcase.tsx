import type { CSSProperties } from 'react'

const agents = [
  {
    id: 'AGENT_01 // DATA',
    name: 'Data Scout',
    image: '/agents/sales.png',
    accent: '#F0B7A6',
    summary: 'Collects live market, regulatory and internal signals - filings, ad libraries, job posts, CRM, ERP, data rooms - and keeps provenance on every row.',
    file: 'data-sources.md',
    tags: ['Signals', 'Connectors'],
  },
  {
    id: 'AGENT_02 // DOCUMENTS',
    name: 'Document Reader',
    image: '/agents/accounting.png',
    accent: '#C9A6E8',
    summary: 'Reads messy PDFs, statements, contracts and dossiers, extracts every field with a bounding-box citation, and reconciles totals across documents.',
    file: 'document-layer.md',
    tags: ['ADP', 'Citations'],
  },
  {
    id: 'AGENT_03 // DECISIONS',
    name: 'Decision Drafter',
    image: '/agents/project-management.png',
    accent: '#8FB8DC',
    summary: 'Reconciles the evidence, frames the options, prices the trade-offs and drafts the decision brief with the numbers attached.',
    file: 'decision-brief.md',
    tags: ['Options', 'Briefs'],
  },
  {
    id: 'AGENT_04 // EVIDENCE',
    name: 'Evidence Checker',
    image: '/agents/operations.png',
    accent: '#9AD9A8',
    summary: 'Verifies every number, citation and source before anything ships, and scores the run against the golden set.',
    file: 'verification-rubric.md',
    tags: ['Tie-outs', 'Source checks'],
  },
  {
    id: 'AGENT_05 // APPROVAL',
    name: 'Approval Router',
    image: '/agents/hr.png',
    accent: '#B7A6E8',
    summary: 'Sends the cited card to the right human, records the Approve / Edit / Reject, and turns the edit into training data.',
    file: 'approval-policy.md',
    tags: ['HITL', 'Audit trail'],
  },
  {
    id: 'AGENT_06 // DELIVERY',
    name: 'Delivery Tracker',
    image: '/agents/marketing.png',
    accent: '#8FD9C0',
    summary: 'Turns an approved decision into tracked work with an owner, a deadline and a billing line - then follows the cash.',
    file: 'delivery-ledger.md',
    tags: ['Ownership', 'Billing'],
  },
]

export function AgentWorkforceShowcase() {
  return (
    <section id="agentic-workforce" className="agent-showcase-section scroll-mt-28 py-20 px-6" aria-labelledby="agent-workforce-h">
      <div className="mx-auto max-w-7xl">
        <div className="mx-auto max-w-3xl text-center">
          <span className="section-eyebrow font-tech">[ THE SERVICE APP FACTORY ]</span>
          <h2 id="agent-workforce-h" className="mt-3 text-3xl font-semibold tracking-[-.03em] md:text-4xl">Meet the roles inside your Service App.</h2>
          <p className="mt-4 text-[17px] leading-relaxed text-muted-foreground">{agents.length} Agent Job roles, one Company Brain, one governed Company Harness. Each reads the same evidence, cites its sources, and pauses for partner approval in Slack or Telegram.</p>
        </div>
        <div className="agent-grid mt-12">
          {agents.map((agent) => (
            <article key={agent.id} className="agent-card" style={{ '--agent-accent': agent.accent } as CSSProperties}>
              <div className="agent-card__stage">
                <img src={agent.image} alt="" width={400} height={400} loading="lazy" decoding="async" className="agent-card__character" />
              </div>
              <div className="agent-card__body">
                <p className="font-tech flex items-center gap-2 text-[11px] text-slate-500"><span className="agent-card__dot" />{agent.id}</p>
                <h3 className="mt-2 text-[21px] font-semibold tracking-[-.02em]">{agent.name}</h3>
                <p className="mt-2 text-[14px] leading-relaxed text-muted-foreground">{agent.summary}</p>
                <div className="mt-4 flex flex-wrap gap-1.5">
                  {agent.tags.map((tag) => <span key={tag} className="rounded-full border border-slate-200 bg-white px-2.5 py-1 text-[10.5px] font-semibold text-slate-600">{tag}</span>)}
                </div>
                <p className="mt-3 inline-flex max-w-full items-center gap-1.5 rounded-full border border-slate-200 bg-slate-50 px-2.5 py-1 font-mono text-[10px] text-slate-600">
                  <span className="agent-card__dot" />~/company-brain/{agent.file}
                </p>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}
