import type { CSSProperties } from 'react'

const agents = [
  {
    id: 'AGENT_01 // PROJECT_OPS',
    name: 'Project Management Agent',
    image: '/agents/project-management.png',
    accent: '#8FB8DC',
    summary: 'Tracks deliverables, scopes, timelines, and project documentation.',
    file: 'scope-harness.md',
    tags: ['Scope tracking', 'Status briefs'],
  },
  {
    id: 'AGENT_02 // ACCOUNTING',
    name: 'Accounting Agent',
    image: '/agents/accounting.png',
    accent: '#C9A6E8',
    summary: 'Processes invoices, reconciliations, expense logs, and financial records.',
    file: 'ledger-reconcile.md',
    tags: ['Tie-outs', 'Margin alerts'],
  },
  {
    id: 'AGENT_03 // PEOPLE_OPS',
    name: 'HR Agent',
    image: '/agents/hr.png',
    accent: '#B7A6E8',
    summary: 'Manages onboarding files, SOPs, compliance docs, and candidate screening.',
    file: 'onboarding-sop.md',
    tags: ['Onboarding', 'Screening'],
  },
  {
    id: 'AGENT_04 // OPERATIONS',
    name: 'Operations Agent',
    image: '/agents/operations.png',
    accent: '#9AD9A8',
    summary: 'Coordinates internal workflows, vendor documentation, and process execution.',
    file: 'workflow-triage.md',
    tags: ['SOPs', 'Vendor ops'],
  },
  {
    id: 'AGENT_05 // MARKETING',
    name: 'Marketing Agent',
    image: '/agents/marketing.png',
    accent: '#8FD9C0',
    summary: 'Synthesizes brand knowledge, campaign briefs, and content assets from the company file system.',
    file: 'brand-brain.md',
    tags: ['Brand voice', 'Campaigns'],
  },
  {
    id: 'AGENT_06 // SALES_OPS',
    name: 'Sales Agent',
    image: '/agents/sales.png',
    accent: '#F0B7A6',
    summary: 'Prepares proposals, RFP responses, pipeline follow-ups, and client briefs.',
    file: 'rfp-proposal.md',
    tags: ['RFPs', 'Proposals'],
  },
]

export function AgentWorkforceShowcase() {
  return (
    <section id="agentic-workforce" className="agent-showcase-section scroll-mt-28 py-20 px-6" aria-labelledby="agent-workforce-h">
      <div className="mx-auto max-w-7xl">
        <div className="mx-auto max-w-3xl text-center">
          <span className="section-eyebrow font-tech">[ 01 // AGENTIC WORKFORCE ]</span>
          <h2 id="agent-workforce-h" className="mt-3 text-3xl font-semibold tracking-[-.03em] md:text-4xl">Meet Your Agentic Workforce.</h2>
          <p className="mt-4 text-[17px] leading-relaxed text-muted-foreground">Six domain-trained expert roles, one Company Brain, one governed Harness. Each agent reads from the same file system and pauses for human approval in Slack or Telegram.</p>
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
