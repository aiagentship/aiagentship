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
    "us": "Data boundaries and activity records specified for the agreed implementation"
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
            Sourced research people can inspect and reuse.
          </h2>
          <p className="mt-4 text-base text-muted-foreground leading-relaxed text-pretty">
            Approved sources, clear methods, focused agent tasks, and visible evidence help teams check each brief and improve the workflow.
          </p>
        </div>

        <div className="glass-panel glass-table-scroll" role="region" aria-label="Compare system approaches" tabIndex={0}>
          <table className="glass-table">
            <caption className="sr-only">How AI Agentship builds agentic research systems</caption>
            <thead><tr><th scope="col">Aspect</th><th scope="col">Typical approach</th><th scope="col">AI Agentship</th></tr></thead>
            <tbody>{COMPARISON_ROWS.map(row => <tr key={row.aspect}><th scope="row">{row.aspect}</th><td className="text-muted-foreground">{row.others}</td><td>{row.us}</td></tr>)}</tbody>
          </table>
        </div>

      </div>
    </section>
  )
}
