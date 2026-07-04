const PAIN_POINTS = [
  {
    label: "Manual revenue workflows",
    detail: "Lead routing, follow-ups, and qualification happen in spreadsheets and email chains.",
  },
  {
    label: "People-ops is broken",
    detail: "Recruiting, onboarding, and offboarding are manual, slow, and inconsistent.",
  },
  {
    label: "No standard procedures",
    detail: "AOPs (Agent Operating Procedures) don't exist — every person does things differently.",
  },
  {
    label: "Agent integration chaos",
    detail: "You built AI agents but they don't talk to your backend, frontend, or team.",
  },
  {
    label: "Agentic landing pages",
    detail: "Your landing pages are static. Agents can't interact with your revenue funnel.",
  },
  {
    label: "Department silos",
    detail: "Sales, ops, and people operations run separately with no agentic coordination.",
  },
  {
    label: "Workflows not agentic",
    detail: "Processes are manual or RPA-based — not true agent-driven intelligence.",
  },
  {
    label: "No job skills framework",
    detail: "Agents lack clear roles, skills, and guidelines for operating your business.",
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
            Your Departments Aren&apos;t Agentic Yet
          </h2>
          <p className="mt-4 text-base text-muted-foreground leading-relaxed text-pretty">
            Most teams are still manual. People do the work. AI tools exist but don&apos;t integrate into your actual operations, revenue funnels, or workflows.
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
            Current State — Manual + Unconnected AI
          </p>
          <div className="flex flex-wrap justify-center gap-4 items-center">
            {["Revenue Ops", "People Ops", "Sales Agents", "Workflows", "Landing Pages", "Integrations", "AOPs", "Skills"].map((tool) => (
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
                Agents exist but aren&apos;t integrated into business operations
                <div className="h-px w-16 bg-foreground/10" />
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
