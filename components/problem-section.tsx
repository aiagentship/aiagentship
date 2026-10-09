const PAIN_POINTS = [
  {
    label: "No company brain",
    detail: "The model has no durable access to your policies, edge cases, or institutional knowledge. You re-explain context every session.",
  },
  {
    label: "Tools without design",
    detail: "Integrations get bolted on without thinking through granularity or error handling, so the model picks wrong or gets unusable data back.",
  },
  {
    label: "Nothing compounds",
    detail: "Every task is solved from scratch. No skills library, no shared procedures, no institutional AI knowledge building over time.",
  },
  {
    label: "Can't be trusted at scale",
    detail: "No evals, no visibility into why the model decided what it decided. It stays stuck in a toy use case forever.",
  },
]

export function ProblemSection() {
  return (
    <section id="systems" className="relative py-24 px-6 overflow-hidden">
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_60%_50%_at_50%_100%,rgba(222,115,86,0.1),transparent)] pointer-events-none" />
      <div className="relative z-10 mx-auto max-w-7xl">
        {/* Header */}
        <div className="max-w-2xl mb-16">
          <p className="text-xs font-mono tracking-widest uppercase text-accent mb-4 font-semibold">
            The expertise gap
          </p>
          <h2 className="text-4xl sm:text-5xl font-semibold tracking-tight leading-[1.1] text-balance text-foreground">
            Your expertise is valuable. Your systems should make it scale.
          </h2>
          <p className="mt-4 text-base text-muted-foreground leading-relaxed text-pretty">
            Firms that sell expertise run on decisions, research, standards, and client knowledge. Without systems that connect those assets to daily work, teams repeat analysis, lose context, and struggle to turn insight into consistent delivery.
          </p>
        </div>

        {/* Pain point grid */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-px bg-hairline rounded-sm overflow-hidden">
          {PAIN_POINTS.map((point, i) => (
            <div
              key={i}
              className="bg-background hover:bg-surface transition-colors p-6 flex flex-col gap-2 group"
            >
              <div className="flex items-start gap-3">
                <div className="mt-1 w-4 h-4 flex-shrink-0 border border-foreground/20 rounded-[3px] flex items-center justify-center group-hover:border-foreground/50 transition-colors">
                  <div className="w-1.5 h-1.5 rounded-[1px] bg-foreground/40 group-hover:bg-foreground/80 transition-colors" />
                </div>
                <p className="text-sm font-medium text-foreground leading-snug">{point.label}</p>
              </div>
              <p className="text-xs text-muted-foreground leading-relaxed pl-7">{point.detail}</p>
            </div>
          ))}
        </div>

        {/* Diagram */}
        <div className="mt-16 border border-hairline rounded-sm p-6 bg-surface/40">
          <p className="text-xs font-mono tracking-widest uppercase text-muted-foreground mb-6">
            Raw model vs. Intelligent System
          </p>
          <div className="grid lg:grid-cols-2 gap-8">
            <div className="flex flex-col gap-4">
              <p className="text-xs font-medium text-foreground/60">Raw AI Agents</p>
              <div className="space-y-3">
                <div className="flex items-center gap-2">
                  <div className="w-40 h-1.5 bg-red-500/30 rounded-full"></div>
                  <span className="text-xs text-muted-foreground">Hallucination rate: high</span>
                </div>
                <div className="flex items-center gap-2">
                  <div className="w-36 h-1.5 bg-red-500/30 rounded-full"></div>
                  <span className="text-xs text-muted-foreground">Token waste: 60%+</span>
                </div>
                <div className="flex items-center gap-2">
                  <div className="w-32 h-1.5 bg-red-500/30 rounded-full"></div>
                  <span className="text-xs text-muted-foreground">Broken automations: frequent</span>
                </div>
              </div>
            </div>
            <div className="flex flex-col gap-4">
              <p className="text-xs font-medium text-accent">Knowledge-grounded systems</p>
              <div className="space-y-3">
                <div className="flex items-center gap-2">
                  <div className="w-2 h-1.5 bg-accent rounded-full"></div>
                  <span className="text-xs text-muted-foreground">Company context: available</span>
                </div>
                <div className="flex items-center gap-2">
                  <div className="w-2 h-1.5 bg-accent rounded-full"></div>
                  <span className="text-xs text-muted-foreground">Token efficiency: 10X+</span>
                </div>
                <div className="flex items-center gap-2">
                  <div className="w-2 h-1.5 bg-accent rounded-full"></div>
                  <span className="text-xs text-muted-foreground">Reliable operations: 24/7</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
