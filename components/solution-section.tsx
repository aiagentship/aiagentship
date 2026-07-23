const INTEGRATIONS = [
  "HRIS", "Payroll", "ATS", "Slack",
  "Email", "Database", "Analytics", "Compliance",
]

const CAPABILITIES = [
  {
    title: "Company Brain—Operational Knowledge",
    description: "Structured decision trees. Business rules. Workflows. Everything your agent swarm needs to execute independently and intelligently.",
  },
  {
    title: "Project OS—Orchestration Layer",
    description: "Coordinate your agent swarm across CRM, database, email, Slack. Agents execute workflows 24/7 autonomously. No manual orchestration needed.",
  },
  {
    title: "Swarm Coordination",
    description: "Multiple agents working together at machine speed. Data flows intelligently. Workflows execute in parallel. Everything synchronized.",
  },
  {
    title: "Autonomous 24/7 Operations",
    description: "Agent swarms never sleep. Leads routed instantly. Workflows execute continuously. Operators freed to optimize and scale.",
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
                Project Management Built for Agents and Humans
              </h2>
              <p className="mt-4 text-base text-muted-foreground leading-relaxed text-pretty">
                The Company Brain gives your agent swarm the knowledge and workflows they need. The Project OS becomes the shared project management layer we build into your projects—agents and humans plan, execute, and track the same work 24/7 across integrated systems. Sales agents qualify leads. Support agents resolve tickets. Operations agents manage workflows. Finance agents process invoices. All autonomous, all visible. Your operators focus on strategy and optimization. That's an AI-Native Company.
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
                <span className="text-xs font-mono text-muted-foreground">Agentic Department — Architecture</span>
                <div className="flex gap-1">
                  <div className="w-2 h-2 rounded-full bg-foreground/10" />
                  <div className="w-2 h-2 rounded-full bg-foreground/10" />
                  <div className="w-2 h-2 rounded-full bg-foreground/10" />
                </div>
              </div>

              {/* Center node */}
              <div className="p-6 flex flex-col items-center gap-6">
                <div className="border-2 border-foreground/80 rounded-sm px-6 py-3 text-sm font-semibold text-foreground bg-foreground/5 text-center">
                  AI Agents + Workflows
                  <div className="text-xs font-mono font-normal text-muted-foreground mt-1">AOPs · Job Skills · Integration Layer</div>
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
                  <span className="text-xs font-mono text-muted-foreground">delivers</span>
                  <div className="h-px flex-1 bg-hairline" />
                </div>

                <div className="grid grid-cols-2 gap-2 w-full">
                  {[
                    "Recruitment Agents",
                    "Onboarding Workflows",
                    "Compliance Automation",
                    "Learning Agents",
                  ].map((output) => (
                    <div
                      key={output}
                      className="border border-foreground/20 rounded-[3px] px-3 py-2 text-xs text-foreground/70 text-center bg-foreground/5"
                    >
                      {output}
                    </div>
                  ))}
                </div>
              </div>
            </div>

            <p className="text-xs text-muted-foreground text-center font-mono">
              Systems integrated. Workflows agentic. People focused on strategy.
            </p>
          </div>
        </div>
      </div>
    </section>
  )
}
