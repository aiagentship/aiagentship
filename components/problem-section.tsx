const PAIN_POINTS = [
  {
    label: "Scattered communication",
    detail: "Teams operate across Slack, email, docs, and DMs with no unified layer.",
  },
  {
    label: "Disconnected tools",
    detail: "ClickUp, Notion, Airtable, and CRMs siloed — no data flows between them.",
  },
  {
    label: "Coordination overload",
    detail: "Managers spending 60%+ of time on status updates and manual routing.",
  },
  {
    label: "Onboarding bottlenecks",
    detail: "SOPs buried in docs no one reads. New hires take weeks to reach velocity.",
  },
  {
    label: "Delivery delays",
    detail: "No operational intelligence to surface blockers before they become crises.",
  },
  {
    label: "Repetitive operational work",
    detail: "Manual reporting, follow-ups, and handoffs eating delivery capacity.",
  },
  {
    label: "AI tooling complexity",
    detail: "Dozens of AI tools with no orchestration layer — chaos, not leverage.",
  },
  {
    label: "No operational visibility",
    detail: "Leadership flying blind with no real-time view of team execution state.",
  },
]

export function ProblemSection() {
  return (
    <section id="systems" className="relative py-24 px-6 overflow-hidden">
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_60%_50%_at_50%_100%,oklch(0.18_0_0/0.6),transparent)] pointer-events-none" />
      <div className="relative z-10 mx-auto max-w-7xl">
        {/* Header */}
        <div className="max-w-2xl mb-16">
          <p className="text-xs font-mono tracking-widest uppercase text-muted-foreground mb-4">
            The Problem
          </p>
          <h2 className="text-4xl sm:text-5xl font-semibold tracking-tight leading-[1.1] text-balance text-foreground">
            Modern Businesses Are Operationally Fragmented
          </h2>
          <p className="mt-4 text-base text-muted-foreground leading-relaxed text-pretty">
            The average agency runs on 12+ disconnected tools. AI is making it worse — not better — without an operational intelligence layer to bind it all together.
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
            Current State — Operational Fragmentation
          </p>
          <div className="flex flex-wrap justify-center gap-4 items-center">
            {["Slack", "ClickUp", "Notion", "Airtable", "Email", "Zapier", "CRM", "Drive"].map((tool) => (
              <div
                key={tool}
                className="border border-hairline rounded-sm px-3 py-1.5 text-xs font-mono text-muted-foreground bg-card"
              >
                {tool}
              </div>
            ))}
            <div className="w-full flex justify-center">
              <div className="flex items-center gap-2 text-muted-foreground/50 text-xs font-mono mt-2">
                <div className="h-px w-16 bg-foreground/10" />
                No operational layer — isolated, unorchestrated
                <div className="h-px w-16 bg-foreground/10" />
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
