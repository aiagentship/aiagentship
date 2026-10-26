import { SITE_CTA_URL } from '@/lib/site-content'
const COMPARISON_ROWS = [
  {
    "aspect": "Company knowledge",
    "others": "Context pasted into each conversation",
    "us": "Approved sources, research methods, definitions, and prior work"
  },
  {
    "aspect": "Research",
    "others": "Search and assembly repeated for each brief",
    "us": "Repeatable source finding, evidence extraction, and brief drafting"
  },
  {
    "aspect": "Reports and dashboards",
    "others": "Manual updates assembled across tools",
    "us": "Briefs, reports, and dashboards grounded in your data and definitions"
  },
  {
    "aspect": "Tool access",
    "others": "Permissions considered separately from the task",
    "us": "Per-agent permissions and approved MCP/API tool access"
  },
  {
    "aspect": "Review",
    "others": "An output that the user must check without a defined path",
    "us": "Claim-level source context, visible gaps, and a named expert reviewer"
  },
  {
    "aspect": "Client work",
    "others": "Client context handled manually across projects",
    "us": "Isolated client data and an action log for traceability"
  }
]

export function DifferentiationSection() {
  return (
    <section className="relative py-24 px-6 border-t border-hairline bg-surface/20">
      <div className="mx-auto max-w-7xl flex flex-col gap-12">
        <div className="max-w-2xl">
          <p className="text-sm font-mono tracking-widest uppercase text-accent mb-4 font-semibold">
            What makes the difference
          </p>
          <h2 className="text-4xl sm:text-5xl font-semibold tracking-tight leading-[1.1] text-balance text-foreground">
            Fast drafts are easy. Repeatable, reviewable research is the advantage.
          </h2>
          <p className="mt-4 text-base text-muted-foreground leading-relaxed text-pretty">
            An FDO brings together your firm’s knowledge, approved sources, agent instructions, and expert review. The first milestone is a real brief the owner accepts. Track Time-to-Value (TTV) alongside quality, cost, and review effort; then improve the method before expanding it.
          </p>
        </div>

        <div className="glass-panel glass-table-scroll" role="region" aria-label="Compare system approaches" tabIndex={0}>
          <table className="glass-table">
            <caption className="sr-only">How AI Agentship approaches Intelligent Systems</caption>
            <thead><tr><th scope="col">Aspect</th><th scope="col">Typical approach</th><th scope="col">AI Agentship</th></tr></thead>
            <tbody>{COMPARISON_ROWS.map(row => <tr key={row.aspect}><th scope="row">{row.aspect}</th><td className="text-muted-foreground">{row.others}</td><td>{row.us}</td></tr>)}</tbody>
          </table>
        </div>

        {/* Bottom callout */}
        <div className="glass-panel border border-accent/20  p-6 bg-accent/[0.03] flex flex-col sm:flex-row sm:items-center justify-between gap-6">
          <div>
            <p className="text-sm font-semibold text-foreground">Get Free Agentic Research OS</p>
            <p className="text-sm text-muted-foreground mt-1">Join the free Forward Deployed Operator community on Whop to access the research system, sample workflow, and setup guide. Live connections require configuration.</p>
          </div>
          <a
            href={SITE_CTA_URL} data-cta="primary"
            target="_blank"
            rel="noopener noreferrer"
            className="glass-button glass-button--primary"
          >
            Get Free Agentic Research OS
          </a>
        </div>
      </div>
    </section>
  )
}
