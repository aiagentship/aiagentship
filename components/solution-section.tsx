const INTEGRATIONS = [
  "HRIS", "Payroll", "ATS", "Slack",
  "Email", "Database", "Analytics", "Compliance",
]

const CAPABILITIES = [
  {
    title: "Structured agent rules",
    description: "We encode your business rules and agent rules into a machine-readable knowledge base. No ambiguity. No interpretation. Pure grounding.",
  },
  {
    title: "AgentOps Integration Layer",
    description: "Every agent call to your tools goes through the knowledge layer. It governs what agents can do, validates decisions, and prevents hallucinated actions.",
  },
  {
    title: "Zero Hallucinations",
    description: "Agents read from the knowledge system before they act. Every decision is rule-grounded. Every action is authorized. No fabrication.",
  },
  {
    title: "100% Token Efficiency",
    description: "No context re-reading. No uncertainty loops. Agents know what to do before they think. 10X token savings. Reliable operations at machine speed.",
  },
]

export function SolutionSection() {
  return (
    <section className="relative py-24 px-6 bg-surface/20 border-t border-hairline">
      <div className="mx-auto max-w-7xl">
        <div className="grid lg:grid-cols-2 gap-16 items-start">
          {/* Left */}
          <div className="flex flex-col gap-8">
            <div>
              <p className="text-xs font-mono tracking-widest uppercase text-accent mb-4 font-semibold">
                The Solution
              </p>
              <h2 className="text-4xl sm:text-5xl font-semibold tracking-tight leading-[1.1] text-balance text-foreground">
                The Knowledge System: Training AI on How You Work
              </h2>
              <p className="mt-4 text-base text-muted-foreground leading-relaxed text-pretty">
                We teach your agents how your organization actually operates. We structure your agent rules, business rules, and decision trees into a Knowledge System that sits between your agents and your tools. Your agents read from it before every action—no hallucinations, no guessing, no drift. They access CRM, database, email, and Slack through this trained layer. Sales agents qualify leads reliably. Support agents resolve tickets without errors. Operations agents execute flawlessly. All grounded in how you actually work.
              </p>
            </div>

            {/* Capabilities */}
            <div className="flex flex-col gap-4">
              {CAPABILITIES.map((cap, i) => (
                <div key={i} className="flex gap-4 group">
                  <div className="flex-shrink-0 mt-1">
                    <div className="w-5 h-5 border border-hairline rounded-[3px] flex items-center justify-center group-hover:border-foreground/40 transition-colors">
                      <svg width="10" height="10" viewBox="0 0 10 10" fill="none" aria-hidden="true">
                        <path d="M2 5l2 2 4-4" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" className="text-foreground/50" />
                      </svg>
                    </div>
                  </div>
                  <div>
                    <p className="text-sm font-medium text-accent">{cap.title}</p>
                    <p className="text-xs text-muted-foreground mt-1 leading-relaxed">{cap.description}</p>
                  </div>
                </div>
              ))}
            </div>

            <a
              href="#services"
              className="inline-flex items-center gap-2 text-sm font-medium text-foreground/80 hover:text-foreground border-b border-foreground/20 hover:border-foreground/60 pb-0.5 transition-colors w-fit"
            >
              See all services
              <svg width="14" height="14" viewBox="0 0 14 14" fill="none" aria-hidden="true">
                <path d="M2 7h10M8 3l4 4-4 4" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
            </a>
          </div>

          {/* Right — Architecture diagram */}
          <div className="flex flex-col gap-4">
            <div className="border border-hairline rounded-sm bg-card overflow-hidden">
              <div className="px-4 py-3 border-b border-hairline flex items-center justify-between">
                <span className="text-xs font-mono text-muted-foreground">Knowledge System Architecture</span>
                <div className="flex gap-1">
                  <div className="w-2 h-2 rounded-full bg-foreground/10" />
                  <div className="w-2 h-2 rounded-full bg-foreground/10" />
                  <div className="w-2 h-2 rounded-full bg-foreground/10" />
                </div>
              </div>

              {/* Center node */}
              <div className="p-6 flex flex-col items-center gap-6">
                <div className="border-2 border-accent rounded-sm px-6 py-3 text-sm font-semibold text-accent bg-accent/5 text-center">
                  Knowledge System
                  <div className="text-xs font-mono font-normal text-muted-foreground mt-1">agent rules · Guardrails · Decision Trees · Governance</div>
                </div>

                {/* Connector lines */}
                <div className="flex items-center gap-3">
                  <div className="h-px flex-1 bg-hairline" />
                  <span className="text-xs font-mono text-muted-foreground">integrates with</span>
                  <div className="h-px flex-1 bg-hairline" />
                </div>

                {/* Existing tools */}
                <div className="grid grid-cols-4 gap-2 w-full">
                  {INTEGRATIONS.map((tool) => (
                    <div
                      key={tool}
                      className="border border-hairline rounded-[3px] px-2 py-1.5 text-xs font-mono text-muted-foreground text-center bg-surface hover:border-foreground/30 hover:text-foreground transition-colors"
                    >
                      {tool}
                    </div>
                  ))}
                </div>

                {/* Output row */}
                <div className="flex items-center gap-3 w-full">
                  <div className="h-px flex-1 bg-hairline" />
                  <span className="text-xs font-mono text-muted-foreground">enables</span>
                  <div className="h-px flex-1 bg-hairline" />
                </div>

                <div className="grid grid-cols-2 gap-2 w-full">
                  {[
                    "Reliable Agents",
                    "Zero Hallucinations",
                    "Grounded Decisions",
                    "Auditable Operations",
                  ].map((output) => (
                    <div
                      key={output}
                      className="border border-accent/20 rounded-[3px] px-3 py-2 text-xs text-accent/70 text-center bg-accent/5"
                    >
                      {output}
                    </div>
                  ))}
                </div>
              </div>
            </div>

            <p className="text-xs text-muted-foreground text-center font-mono">
              Knowledge layer governs all agent actions. Reliable operations run 24/7.
            </p>
          </div>
        </div>
      </div>
    </section>
  )
}
