const INTEGRATIONS = [
  "Opus", "GPT", "Gemini", "Your model",
  "Company brain", "MCP tools", "Skills", "Evals",
]

const CAPABILITIES = [
  {
    title: "BRAIN → Company knowledge",
    description: "Structured, current access to your policies, edge cases, and institutional knowledge - so every session does not start from zero.",
  },
  {
    title: "TOOLS → Designed integrations",
    description: "MCP integrations and APIs designed around useful granularity, safe actions, clear errors, and the work your business actually needs done.",
  },
  {
    title: "SKILLS → Reusable procedures",
    description: "Reusable procedures the model can draw on, so capability compounds instead of every task being solved from scratch.",
  },
  {
    title: "EVALS → Proof it works",
    description: "A measurable way to know what the model decided, where it fails, and whether each change actually improves the system.",
  },
]

export function SolutionSection() {
  return (
    <section id="systems" className="relative py-24 px-6 bg-surface/20 border-t border-hairline">
      <div className="mx-auto max-w-7xl">
        <div className="grid lg:grid-cols-2 gap-16 items-start">
          {/* Left */}
          <div className="flex flex-col gap-8">
            <div>
              <p className="text-xs font-mono tracking-widest uppercase text-accent mb-4 font-semibold">
                The Solution
              </p>
              <h2 className="text-4xl sm:text-5xl font-semibold tracking-tight leading-[1.1] text-balance text-foreground">
                Knowledge + Data + Tools = Better Expertise Systems
              </h2>
              <p className="mt-4 text-base text-muted-foreground leading-relaxed text-pretty">
                Your firm already has the raw material: company knowledge, operational data, specialist tools, and the judgment of your team. We connect those pieces into systems that support research, reporting, and decisions with clear sources and repeatable workflows.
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
              href="https://whop.com/ai-agentship-com/intelligent-systems-pro"
              className="inline-flex items-center gap-2 text-sm font-medium text-foreground/80 hover:text-foreground border-b border-foreground/20 hover:border-foreground/60 pb-0.5 transition-colors w-fit"
            >
              Get your free Intelligent Systems OS
              <svg width="14" height="14" viewBox="0 0 14 14" fill="none" aria-hidden="true">
                <path d="M2 7h10M8 3l4 4-4 4" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
            </a>
          </div>

          {/* Right  -  Architecture diagram */}
          <div className="flex flex-col gap-4">
            <div className="border border-hairline rounded-sm bg-card overflow-hidden">
              <div className="px-4 py-3 border-b border-hairline flex items-center justify-between">
                <span className="text-xs font-mono text-muted-foreground">Intelligent System Architecture</span>
                <div className="flex gap-1">
                  <div className="w-2 h-2 rounded-full bg-foreground/10" />
                  <div className="w-2 h-2 rounded-full bg-foreground/10" />
                  <div className="w-2 h-2 rounded-full bg-foreground/10" />
                </div>
              </div>

              {/* Center node */}
              <div className="p-6 flex flex-col items-center gap-6">
                <div className="border-2 border-accent rounded-sm px-6 py-3 text-sm font-semibold text-accent bg-accent/5 text-center">
                  Knowledge & Workflow Layer
                  <div className="text-xs font-mono font-normal text-muted-foreground mt-1">Context · Tools · Skills · Instructions · Feedback</div>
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
                    "Reliable execution",
                    "Compounding capability",
                    "Model portability",
                    "Auditable operations",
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
              Your system is only as useful as the knowledge, data, and tools behind it.
            </p>
          </div>
        </div>
      </div>
    </section>
  )
}
