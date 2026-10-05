const COMPARISON_ROWS = [
  {
    aspect: "Agent Foundation",
    others: "Raw AI models with prompt chains",
    us: "Harness-engineered agents with structured context and tools",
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
          <p className="text-xs font-mono tracking-widest uppercase text-accent mb-4 font-semibold">
            Why We&apos;re Different
          </p>
          <h2 className="text-4xl sm:text-5xl font-semibold tracking-tight leading-[1.1] text-balance text-foreground">
            We Engineer Harnesses, Not Just Prompts
          </h2>
          <p className="mt-4 text-base text-muted-foreground leading-relaxed text-pretty">
            Most AI agencies add surface-level automations to existing structures. We engineer the environment around the model: the company brain, tool pipelines, reusable skills, orchestration, guardrails, and evals that make AI part of how the business actually works.
          </p>
        </div>

        {/* Comparison table */}
        <div className="border border-hairline rounded-sm overflow-hidden">
          {/* Header */}
          <div className="grid grid-cols-3 bg-surface border-b border-hairline">
            <div className="p-4 text-xs font-mono text-muted-foreground uppercase tracking-wider">Aspect</div>
            <div className="p-4 text-xs font-mono text-muted-foreground uppercase tracking-wider border-l border-hairline">
              Others
            </div>
            <div className="p-4 text-xs font-mono text-foreground/70 uppercase tracking-wider border-l border-hairline">
              AI Agentship
            </div>
          </div>

          {/* Rows */}
          {COMPARISON_ROWS.map((row, i) => (
            <div
              key={i}
              className={`grid grid-cols-3 ${i % 2 === 0 ? "bg-background" : "bg-card"} hover:bg-surface transition-colors`}
            >
              <div className="p-4 text-xs font-medium text-foreground/70 border-b border-hairline">
                {row.aspect}
              </div>
              <div className="p-4 text-xs text-muted-foreground border-l border-hairline border-b border-hairline leading-relaxed">
                {row.others}
              </div>
              <div className="p-4 text-xs text-foreground/80 border-l border-hairline border-b border-hairline leading-relaxed font-medium">
                {row.us}
              </div>
            </div>
          ))}
        </div>

        {/* Bottom callout */}
        <div className="border border-accent/20 rounded-sm p-6 bg-accent/[0.03] flex flex-col sm:flex-row sm:items-center justify-between gap-6">
          <div>
            <p className="text-sm font-semibold text-foreground">What AI worker would you like to ship first?</p>
            <p className="text-xs text-muted-foreground mt-1">Book a 30-minute audit call. We&apos;ll show you exactly where your current setup is leaving capability on the table.</p>
          </div>
          <a
            href="https://agent.jotform.com/019e120506a47a1491cf35b365634d500074/voice?embedMode=popup"
            target="_blank"
            rel="noopener noreferrer"
            className="flex-shrink-0 flex items-center gap-2 bg-accent text-accent-foreground text-sm font-semibold px-5 py-2.5 rounded-sm hover:bg-accent/90 transition-colors"
          >
            What AI worker would you like to ship first?
          </a>
        </div>
      </div>
    </section>
  )
}
