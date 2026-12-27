const COMPARISON_ROWS = [
  {
    "aspect": "Capacity model",
    "others": "Linear headcount scaling—more clients means more junior staff.",
    "us": "Throughput Engineering—owned Company Brain, Company Harness, and Agent Factory scale capacity without linear payroll."
  },
  {
    "aspect": "Bottleneck",
    "others": "Partner review time caps revenue; every project funnels through senior review.",
    "us": "Agent Jobs run at your bottleneck—intake, scope protection, billing prep—24/7 inside your Company Harness."
  },
  {
    "aspect": "Institutional memory",
    "others": "Tribal memory lost in handoffs; every new hire relearns from scratch.",
    "us": "Every human edit in Slack/Telegram updates SKILL.md and eval sets—context compounds, never resets."
  },
  {
    "aspect": "Value anchor",
    "others": "\"Saving hours on tasks\" and generic workflow automation.",
    "us": "Organizational throughput, revenue capacity per partner, and payroll leverage."
  },
  {
    "aspect": "Ownership",
    "others": "Platform lock-in; you rent the automation.",
    "us": "You own the Company Brain, Agent Factory, and all Agent Jobs—zero lock-in."
  },
  {
    "aspect": "Human control",
    "others": "Agents act autonomously with no clear review path.",
    "us": "Approve · Edit · Reject in Slack/Telegram on every high-stakes action."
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
            Throughput Engineering, Not Task Automation.
          </h2>
          <p className="mt-4 text-base text-muted-foreground leading-relaxed text-pretty">
            A Forward-Deployed Architect embeds with your firm, identifies the single operational bottleneck capping your capacity, and installs governed Agent Jobs to clear it. Value is anchored to throughput, payroll leverage, and revenue capacity per partner.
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
