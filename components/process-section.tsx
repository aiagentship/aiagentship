const STEPS = [
  {
    number: "01",
    title: "Knowledge and Data Audit",
    description: "We map the knowledge, data, tools, and decisions your firm relies on, then identify where information gets lost or work gets repeated.",
    duration: "Start here",
  },
  {
    number: "02",
    title: "System Architecture",
    description: "We design the right connection between your knowledge, data, tools, dashboards, research workflows, and reporting outputs.",
    duration: "Blueprint",
  },
  {
    number: "03",
    title: "Build and Connect",
    description: "We build the workspace, dashboards, research flows, and reporting systems around the way your firm actually works.",
    duration: "Build",
  },
  {
    number: "04",
    title: "Test and Refine",
    description: "We test the outputs with your team, improve source quality and workflows, and make sure the system supports sound professional judgment.",
    duration: "Validate",
  },
  {
    number: "05",
    title: "Improve Over Time",
    description: "We keep the system current as your firm adds knowledge, changes standards, and develops new services or reporting needs.",
    duration: "Ongoing",
  },
]

export function ProcessSection() {
  return (
    <section className="relative py-24 px-6 border-t border-hairline bg-surface/20">
      <div className="mx-auto max-w-7xl flex flex-col gap-12">
        <div className="max-w-2xl">
          <p className="text-xs font-mono tracking-widest uppercase text-accent mb-4 font-semibold">
            Our Process
          </p>
          <h2 className="text-4xl sm:text-5xl font-semibold tracking-tight leading-[1.1] text-balance text-foreground">
            How We Build Your Intelligent Systems
          </h2>
          <p className="mt-4 text-base text-muted-foreground leading-relaxed">
            We start with how your firm creates and delivers expertise. Then we turn your knowledge, data, and tools into systems that help your team research, decide, report, and deliver with greater consistency.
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
            href="https://whop.com/ai-agentship-com/intelligent-systems-pro"
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-2 border border-hairline rounded-sm px-5 py-2.5 text-sm font-medium text-foreground/80 hover:text-foreground hover:border-foreground/40 transition-colors"
          >
Get your free Intelligent Systems OS
          </a>
        </div>
      </div>
    </section>
  )
}
