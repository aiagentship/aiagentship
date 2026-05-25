const COMPARISON_ROWS = [
  {
    aspect: "What they deliver",
    others: "Generic chatbots and disconnected automations",
    us: "AI-native operational systems and agentic infrastructure",
  },
  {
    aspect: "Architecture",
    others: "Shallow wrappers over existing AI APIs",
    us: "Purpose-built MCP / ACP / UCP operational layers",
  },
  {
    aspect: "Integration depth",
    others: "Random tool connections with no orchestration",
    us: "Unified intelligent layer across your entire stack",
  },
  {
    aspect: "Operational output",
    others: "Task automation with no business context",
    us: "Workflow intelligence with full operational memory",
  },
  {
    aspect: "Team experience",
    others: "New tools your team has to learn and maintain",
    us: "Conversational interfaces on top of what you already use",
  },
  {
    aspect: "AI ecosystem",
    others: "Locked to one AI model or single-vendor approach",
    us: "Multi-agent, multi-model, multi-tool agentic architecture",
  },
  {
    aspect: "Business positioning",
    others: "Hype-driven AI services with unclear ROI",
    us: "Operational intelligence with measurable execution outcomes",
  },
]

export function DifferentiationSection() {
  return (
    <section className="relative py-24 px-6 border-t border-hairline bg-surface/20">
      <div className="mx-auto max-w-7xl flex flex-col gap-12">
        <div className="max-w-2xl">
          <p className="text-xs font-mono tracking-widest uppercase text-muted-foreground mb-4">
            Why AI Agentship
          </p>
          <h2 className="text-4xl sm:text-5xl font-semibold tracking-tight leading-[1.1] text-balance text-foreground">
            Not Another AI Automation Agency
          </h2>
          <p className="mt-4 text-base text-muted-foreground leading-relaxed text-pretty">
            Most &quot;AI agencies&quot; build surface-level automations. We build the operational infrastructure underneath — the systems that make AI agents actually useful for running a business.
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
        <div className="border border-foreground/10 rounded-sm p-6 bg-foreground/[0.03] flex flex-col sm:flex-row sm:items-center justify-between gap-6">
          <div>
            <p className="text-sm font-semibold text-foreground">Ready to build the real thing?</p>
            <p className="text-xs text-muted-foreground mt-1">Start with an Operational Audit. We&apos;ll map exactly what your business needs.</p>
          </div>
          <a
            href="https://chat.aiagentship.com"
            target="_blank"
            rel="noopener noreferrer"
            className="flex-shrink-0 flex items-center gap-2 bg-foreground text-background text-sm font-semibold px-5 py-2.5 rounded-sm hover:bg-foreground/90 transition-colors"
          >
            Book Operational Audit
          </a>
        </div>
      </div>
    </section>
  )
}
