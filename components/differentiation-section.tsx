import { SITE_CTA_URL } from '@/lib/site-content'
const COMPARISON_ROWS = [
  {
    "aspect": "Starting point",
    "others": "An individual question or instruction",
    "us": "A defined workflow, audience, and acceptance criteria"
  },
  {
    "aspect": "Knowledge",
    "others": "Context supplied for the current conversation",
    "us": "Approved company sources and reusable methods"
  },
  {
    "aspect": "Tools",
    "others": "Information gathered manually as needed",
    "us": "Integrations selected for the workflow and its permissions"
  },
  {
    "aspect": "Quality",
    "others": "Review each response in isolation",
    "us": "Evaluate representative tasks against your working standards"
  },
  {
    "aspect": "Responsibility",
    "others": "The user decides the next step each time",
    "us": "Defined owners, approval points, and exception paths"
  },
  {
    "aspect": "Handoff",
    "others": "A conversation to revisit",
    "us": "A documented system your team can use and maintain"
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
            The difference is in the system around the model.
          </h2>
          <p className="mt-4 text-base text-muted-foreground leading-relaxed text-pretty">
            A chat can help with a task. A designed system carries your knowledge, methods, and review standards into a workflow your firm can use repeatedly.
          </p>
        </div>

        <div className="glass-panel glass-table-scroll" role="region" aria-label="Compare system approaches" tabIndex={0}>
          <table className="glass-table">
            <caption className="sr-only">How AI Agentship approaches Intelligent Systems</caption>
            <thead><tr><th scope="col">Aspect</th><th scope="col">Standalone AI chat</th><th scope="col">AI Agentship</th></tr></thead>
            <tbody>{COMPARISON_ROWS.map(row => <tr key={row.aspect}><th scope="row">{row.aspect}</th><td className="text-muted-foreground">{row.others}</td><td>{row.us}</td></tr>)}</tbody>
          </table>
        </div>

        {/* Bottom callout */}
        <div className="glass-panel border border-accent/20  p-6 bg-accent/[0.03] flex flex-col sm:flex-row sm:items-center justify-between gap-6">
          <div>
            <p className="text-sm font-semibold text-foreground">Explore Intelligent Systems Lite</p>
            <p className="text-sm text-muted-foreground mt-1">Explore Lite to learn the foundations of context, tools, knowledge systems, and agent harness setup.</p>
          </div>
          <a
            href={SITE_CTA_URL} data-cta="primary"
            target="_blank"
            rel="noopener noreferrer"
            className="glass-button glass-button--primary"
          >
            Explore Intelligent Systems Lite
          </a>
        </div>
      </div>
    </section>
  )
}
