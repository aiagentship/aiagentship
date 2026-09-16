const STEPS = [
  {
    number: "01",
    title: "Operations Audit",
    description: "We map your current operations, rules, and workflows. We identify where agents hallucinate and what grounding they need to operate reliably.",
    duration: "1–2 days",
  },
  {
    number: "02",
    title: "Rules & agent rules Structuring",
    description: "Every business rule and agent rule and decision tree documented and structured into a machine-readable knowledge base. The ground truth for agent operations.",
    duration: "2–4 days",
  },
  {
    number: "03",
    title: "Orchestration Architecture",
    description: "We design the agent topology, delegation model, shared state, memory, evaluation loops, and governance boundaries your company needs.",
    duration: "3–5 days",
  },
  {
    number: "04",
    title: "Tools, State, and Approvals",
    description: "We connect tools, memory, APIs, MCP servers, approval paths, and durable workflows without losing control of execution.",
    duration: "3–5 days",
  },
  {
    number: "05",
    title: "Compliance & Audit Setup",
    description: "Full audit trails, compliance logging, and decision tracking so every agent action is grounded and traceable.",
    duration: "2–3 days",
  },
  {
    number: "06",
    title: "Deployment & Testing",
    description: "Operating model implemented with governance and measurement. Human-agent workflows are tested before being adopted across the organization.",
    duration: "2–3 days",
  },
  {
    number: "07",
    title: "Optimization & Scaling",
    description: "Ongoing system refinement based on real agent operations. Knowledge base expanded as your operations evolve.",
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
            How We Design Your AI-Native Organization
          </h2>
          <p className="mt-4 text-base text-muted-foreground leading-relaxed">
            We map how your organization creates value, makes decisions, and allocates work before we automate anything. Then we design roles, agent and team topology, decision rights, collaboration patterns, tools, knowledge, and governance. Orchestration becomes the execution layer for an organization designed to work with AI.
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
            href="https://calendly.com/chat-aiagentship/30min"
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-2 border border-hairline rounded-sm px-5 py-2.5 text-sm font-medium text-foreground/80 hover:text-foreground hover:border-foreground/40 transition-colors"
          >
Build Your AI-Native Organization
          </a>
        </div>
      </div>
    </section>
  )
}
