const STEPS = [
  {
    number: "01",
    title: "Operational Audit",
    description: "We map your current tool stack, workflow patterns, coordination costs, and AI readiness. A full operational diagnosis before we build anything.",
    duration: "1–2 days",
  },
  {
    number: "02",
    title: "Workflow Mapping",
    description: "Every operational workflow documented — from client intake to delivery. We identify fragmentation points, repetitive work, and AI leverage opportunities.",
    duration: "2–3 days",
  },
  {
    number: "03",
    title: "AI System Architecture",
    description: "We design your AI operational layer — which agents, which integrations, which memory systems, and how they all connect.",
    duration: "3–5 days",
  },
  {
    number: "04",
    title: "Workspace Setup",
    description: "We build your conversational operational workspace — command center, AI dashboards, and the interfaces your team will use daily.",
    duration: "5–7 days",
  },
  {
    number: "05",
    title: "Operational Integrations",
    description: "Every tool in your stack — Notion, ClickUp, Slack, Airtable, CRMs — integrated into the AI operational layer.",
    duration: "3–5 days",
  },
  {
    number: "06",
    title: "AI Workflow Deployment",
    description: "All automations, agent workflows, and intelligence systems deployed to production. Your team begins operating AI-native.",
    duration: "2–3 days",
  },
  {
    number: "07",
    title: "Optimization & Scaling",
    description: "Ongoing system refinement based on real usage patterns. New workflows added as your operations evolve.",
    duration: "Ongoing",
  },
]

export function ProcessSection() {
  return (
    <section className="relative py-24 px-6 border-t border-hairline bg-surface/20">
      <div className="mx-auto max-w-7xl flex flex-col gap-12">
        <div className="max-w-2xl">
          <p className="text-xs font-mono tracking-widest uppercase text-muted-foreground mb-4">
            Our Process
          </p>
          <h2 className="text-4xl sm:text-5xl font-semibold tracking-tight leading-[1.1] text-balance text-foreground">
            How AI Agentship Works
          </h2>
          <p className="mt-4 text-base text-muted-foreground leading-relaxed">
            A structured, systems-first approach to building your AI operational infrastructure. No guesswork. No generic templates.
          </p>
        </div>

        <div className="relative">
          {/* Vertical line */}
          <div className="absolute left-[19px] sm:left-[27px] top-0 bottom-0 w-px bg-hairline hidden sm:block" aria-hidden="true" />

          <div className="flex flex-col gap-0">
            {STEPS.map((step, i) => (
              <div key={i} className="flex gap-6 sm:gap-8 group">
                {/* Number node */}
                <div className="flex-shrink-0 relative">
                  <div className="w-10 h-10 sm:w-14 sm:h-14 border border-hairline rounded-sm bg-card group-hover:bg-surface group-hover:border-foreground/30 transition-colors flex items-center justify-center z-10 relative">
                    <span className="text-xs font-mono text-muted-foreground group-hover:text-foreground transition-colors">{step.number}</span>
                  </div>
                </div>

                {/* Content */}
                <div className="flex-1 pb-10">
                  <div className="flex flex-wrap items-center gap-3 mb-2">
                    <h3 className="text-sm font-semibold text-foreground">{step.title}</h3>
                    <span className="text-xs font-mono text-muted-foreground border border-hairline rounded-[2px] px-1.5 py-0.5">
                      {step.duration}
                    </span>
                  </div>
                  <p className="text-xs text-muted-foreground leading-relaxed max-w-lg">{step.description}</p>
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="flex justify-start">
          <a
            href="https://chat.aiagentship.com"
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-2 border border-hairline rounded-sm px-5 py-2.5 text-sm font-medium text-foreground/80 hover:text-foreground hover:border-foreground/40 transition-colors"
          >
            Book Operational Audit
          </a>
        </div>
      </div>
    </section>
  )
}
