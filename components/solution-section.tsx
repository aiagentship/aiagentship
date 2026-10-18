import Link from 'next/link'
import { SITE_CTA_URL, SITE_SOLUTION } from '@/lib/site-content'
const INTEGRATIONS = [
  "Opus", "GPT", "Gemini", "Your model",
  "Company brain", "MCP tools", "Skills", "Evals",
]

const CAPABILITIES = [
  {
    "title": "BRAIN → Company knowledge",
    "description": "Give the workflow the methods, client context, standards, and examples it needs. A company brain helps people and agents find approved knowledge without rebuilding the context for every task."
  },
  {
    "title": "DATA → Connected sources and tools",
    "description": "Remove access and data blockers through approved MCP and API connections. Match sources, inputs, and permissions to the first result the team needs."
  },
  {
    "title": "AGENTS → Reusable skills and workflows",
    "description": "Give each agent a defined job, instructions, and a handoff. Agents prepare research, reports, and dashboard updates while people own priorities, exceptions, and acceptance."
  },
  {
    "title": "REVIEW → Evaluation and human judgment",
    "description": "Verify real work against an agreed standard. Measure TTV to the first accepted result alongside quality, total cost, and review effort, then test whether the team can repeat it."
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
                {SITE_SOLUTION.headline}
              </h2>
              <p className="mt-4 text-base text-muted-foreground leading-relaxed text-pretty">
                {SITE_SOLUTION.description} <Link href="/guides/ai-implementation-roadmap" className="text-accent underline underline-offset-4">See the implementation roadmap.</Link>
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
              Get Free AI-Native Workspace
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
              Define value. Build the workflow. Verify the result. Improve through testing, expert corrections, and updated instructions.
            </p>
          </div>
        </div>
      </div>
    </section>
  )
}
