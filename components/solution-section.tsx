import { SITE_CTA_URL } from '@/lib/site-content'
const INTEGRATIONS = [
  "Opus", "GPT", "Gemini", "Your model",
  "Company brain", "MCP tools", "Skills", "Evals",
]

const CAPABILITIES = [
  {
    "title": "BRAIN → Company knowledge",
    "description": "Structure your methods, decisions, processes, standards, and memory into a company brain. Agents retrieve the context relevant to the task."
  },
  {
    "title": "DATA → Connected sources and tools",
    "description": "Connect approved data through MCP and APIs. Give agents defined tools, clear inputs, and per-agent permissions."
  },
  {
    "title": "AGENTS → Reusable skills and workflows",
    "description": "Data analyst agents run research, analysis, reporting, and dashboard tasks. A task has a clear brief, approved sources, expected output, and an owner for review. Reusable skills carry your methods across projects."
  },
  {
    "title": "REVIEW → Evaluation and human judgment",
    "description": "Agent improvement is the goal. Review task runs, identify failures, and refine context, skills, or tool access. Test changes against representative tasks before using them in client work. Keep sources and action logs visible."
  }
]

export function SolutionSection() {
  return (
    <section id="systems" className="relative py-24 px-6 bg-surface/20 border-t border-hairline">
      <div className="mx-auto max-w-7xl">
        <div className="grid lg:grid-cols-2 gap-16 items-start">
          {/* Left */}
          <div className="flex flex-col gap-8">
            <div>
              <p className="text-sm font-mono tracking-widest uppercase text-accent mb-4 font-semibold">
                The solution
              </p>
              <h2 className="text-4xl sm:text-5xl font-semibold tracking-tight leading-[1.1] text-balance text-foreground">
                Company brain + Data + Agents + Review
              </h2>
              <p className="mt-4 text-base text-muted-foreground leading-relaxed text-pretty">
                Your firm already has company knowledge, operational data, specialist tools, and professional judgment. We connect them into intelligent systems where data analyst agents do the preparation, people review the work, and feedback shapes the next version.
              </p>
            </div>

            {/* Capabilities */}
            <div className="flex flex-col gap-4">
              {CAPABILITIES.map((cap, i) => (
                <div key={i} className="flex gap-4 group">
                  <div className="flex-shrink-0 mt-1">
                    <div className="w-5 h-5 border border-hairline rounded-xl flex items-center justify-center group-hover:border-foreground/40 transition-colors">
                      <svg width="10" height="10" viewBox="0 0 10 10" fill="none" aria-hidden="true">
                        <path d="M2 5l2 2 4-4" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" className="text-foreground/50" />
                      </svg>
                    </div>
                  </div>
                  <div>
                    <p className="text-sm font-medium text-accent">{cap.title}</p>
                    <p className="text-sm text-muted-foreground mt-1 leading-relaxed">{cap.description}</p>
                  </div>
                </div>
              ))}
            </div>

            <a
              href={SITE_CTA_URL} data-cta="primary"
              className="glass-button glass-button--primary"
            >
              Get your free Intelligent Systems OS
              <svg width="14" height="14" viewBox="0 0 14 14" fill="none" aria-hidden="true">
                <path d="M2 7h10M8 3l4 4-4 4" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
            </a>
          </div>

          {/* Right  -  Architecture diagram */}
          <div className="flex flex-col gap-4">
            <div className="glass-panel glass-interactive border border-hairline   overflow-hidden">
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
                <div className="border-2 border-accent rounded-2xl px-6 py-3 text-sm font-semibold text-accent bg-accent/5 text-center">
                  Knowledge & Workflow Layer
                  <div className="text-xs font-mono font-normal text-muted-foreground mt-1">Context · MCP / APIs · Skills · Permissions · Evals</div>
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
                      className="glass-inset border border-hairline  px-2 py-1.5 text-xs font-mono text-muted-foreground text-center  hover:border-foreground/30 hover:text-foreground transition-colors"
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
                    "Repeatable workflows",
                    "Reusable methods",
                    "Connected sources",
                    "Defined review paths",
                  ].map((output) => (
                    <div
                      key={output}
                      className="border border-accent/20 rounded-xl px-3 py-2 text-xs text-accent/70 text-center bg-accent/5"
                    >
                      {output}
                    </div>
                  ))}
                </div>
              </div>
            </div>

            <p className="text-sm text-muted-foreground text-center font-mono">
              Assign a task → Run the agent → Review the output → Improve the system.
            </p>
          </div>
        </div>
      </div>
    </section>
  )
}
