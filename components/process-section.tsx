const STEPS = [
  {
    number: "01",
    title: "Harness Audit",
    description: "We map the models, prompts, context, tools, workflows, and human handoffs already in place. Then we identify the gaps keeping performance below its ceiling.",
    duration: "Start here",
  },
  {
    number: "02",
    title: "Architecture Design",
    description: "We design the stable operating layer: context and memory, instructions, skills, MCP tools, action boundaries, routing, and feedback loops.",
    duration: "Blueprint",
  },
  {
    number: "03",
    title: "Custom Harness Setup",
    description: "We build and connect the harness around your model stack, giving agents the right information, capabilities, and constraints to do real work.",
    duration: "Build",
  },
  {
    number: "04",
    title: "Test & Govern",
    description: "We evaluate task performance, failure modes, permissions, approvals, and observability before the harness becomes part of daily operations.",
    duration: "Validate",
  },
  {
    number: "05",
    title: "Harness Operations",
    description: "We monitor outcomes, learn from corrections, tune the system, and expand capabilities as your business and model stack evolve.",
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
            How We Ship Your First AI Worker
          </h2>
          <p className="mt-4 text-base text-muted-foreground leading-relaxed">
            We start with the work, not the worker. You bring us a workflow worth handling; we determine the harness required and ship a tightly scoped first version you can use, test, and improve.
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
            href="https://agent.jotform.com/019e120506a47a1491cf35b365634d500074/voice?embedMode=popup"
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-2 border border-hairline rounded-sm px-5 py-2.5 text-sm font-medium text-foreground/80 hover:text-foreground hover:border-foreground/40 transition-colors"
          >
What AI worker would you like to ship first?
          </a>
        </div>
      </div>
    </section>
  )
}
