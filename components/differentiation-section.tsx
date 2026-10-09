import { SITE_CTA_URL } from '@/lib/site-content'
const COMPARISON_ROWS = [
  {
    aspect: "Agent Foundation",
    others: "Raw AI models with prompt chains",
    us: "Intelligent Systems grounded in company knowledge, data, and tools",
  },
  {
    aspect: "Hallucination Problem",
    others: "Accept hallucinations, build recovery workflows",
    us: "Eliminate hallucinations with grounded rules",
  },
  {
    aspect: "Tool Access",
    others: "Agents have open access to all tools and data",
    us: "Governed access through knowledge layer with compliance audit",
  },
  {
    aspect: "Token Efficiency",
    others: "Agents burn tokens re-reading context and guessing",
    us: "10X+ token savings through structured knowledge lookup",
  },
  {
    aspect: "Compliance & Audit",
    others: "Black box decisions, no visibility or trace",
    us: "Every decision logged and traceable to business rules",
  },
  {
    aspect: "Scaling",
    others: "More agents = more hallucinations and costs",
    us: "Reliable scaling with consistent knowledge foundation",
  },
  {
    aspect: "Business Impact",
    others: "Automation theater with uncertain outcomes",
    us: "Measurable, grounded, rule-based operations at scale",
  },
]

export function DifferentiationSection() {
  return (
    <section className="relative py-24 px-6 border-t border-hairline bg-surface/20">
      <div className="mx-auto max-w-7xl flex flex-col gap-12">
        <div className="max-w-2xl">
          <p className="text-sm font-mono tracking-widest uppercase text-accent mb-4 font-semibold">
            Why We&apos;re Different
          </p>
          <h2 className="text-4xl sm:text-5xl font-semibold tracking-tight leading-[1.1] text-balance text-foreground">
            We Turn Firm Expertise into Intelligent Systems
          </h2>
          <p className="mt-4 text-base text-muted-foreground leading-relaxed text-pretty">
            We connect your company knowledge, data, and tools into dashboards, research, and reporting systems. Supporting infrastructure gives AI agents the context, permissions, and review paths to help your team apply its expertise.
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
            <p className="text-sm font-semibold text-foreground">Get your free Intelligent Systems OS</p>
            <p className="text-sm text-muted-foreground mt-1">Explore the free Intelligent Systems OS and start connecting your knowledge, research, and reporting.</p>
          </div>
          <a
            href={SITE_CTA_URL} data-cta="primary"
            target="_blank"
            rel="noopener noreferrer"
            className="glass-button glass-button--primary"
          >
            Get your free Intelligent Systems OS
          </a>
        </div>
      </div>
    </section>
  )
}
