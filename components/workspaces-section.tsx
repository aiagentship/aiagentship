import { SITE_CTA_URL } from '@/lib/site-content'
const WORKSPACE_FEATURES = [
  {
    "title": "Notion OS and company brain",
    "description": "Structure knowledge, decisions, processes, standards, and memory where agents and people can find the context they need.",
    "metric": "Knowledge and shared context"
  },
  {
    "title": "Agent-ready templates and skills",
    "description": "Give agents defined tasks, inputs, outputs, and reusable procedures for research, reporting, and dashboard work.",
    "metric": "Instructions and reusable methods"
  },
  {
    "title": "Connected data and tools",
    "description": "Pro includes MCP and API connection guides for your tools. With Max, we build and connect the agent team and organize data for the chosen workflow.",
    "metric": "Sources and permitted tool access"
  },
  {
    "title": "Review queues and action logs",
    "description": "Keep sources beside claims, set per-agent permissions, and make work available for human review. Record actions and handle exceptions.",
    "metric": "Traceability and human judgment"
  }
]

const DASHBOARD_ROWS = [
  { label: "Client Analysis", status: "On Track", progress: 78, color: "bg-foreground/70" },
  { label: "Research Briefs", status: "Needs Review", progress: 45, color: "bg-foreground/40" },
  { label: "Source Collection", status: "Automated", progress: 100, color: "bg-foreground/90" },
  { label: "Reporting Cycle", status: "AI Active", progress: 92, color: "bg-foreground/80" },
]

export function WorkspacesSection() {
  return (
    <section id="workspaces" className="relative py-24 px-6 border-t border-hairline">
      <div className="absolute inset-0 grid-dot-bg opacity-20 pointer-events-none" />
      <div className="relative z-10 mx-auto max-w-7xl">
        <div className="flex flex-col gap-16">
          {/* Header */}
          <div id="services" className="max-w-2xl scroll-mt-28">
            <p className="text-sm font-mono tracking-widest uppercase text-muted-foreground mb-4">
              The workspace
            </p>
            <h2 className="text-4xl sm:text-5xl font-semibold tracking-tight leading-[1.1] text-balance text-foreground">
              A workspace for running and improving agent tasks.
            </h2>
            <p className="mt-4 text-base text-muted-foreground leading-relaxed text-pretty">
              A Notion-based structure for company knowledge, AI analyst task briefs, reusable skills, dashboards, and review. Track the work each agent prepared and the expert corrections. Agents are improved week by week through testing, expert corrections, and updated instructions. The systems help you build AI-native operations. Lite provides sample data to explore the structure. Pro includes all agent types, templates, and connection guides so you can build and deploy your own agents. Max delivers an agent team connected inside your business tools.
            </p>
          </div>

          <div className="grid lg:grid-cols-2 gap-8 items-start">
            {/* Left  -  Feature cards */}
            <div className="grid sm:grid-cols-2 gap-4">
              {WORKSPACE_FEATURES.map((feature, i) => (
                <div
                  key={i}
                  className="glass-panel glass-interactive border border-hairline  p-5  hover:bg-surface transition-colors flex flex-col gap-3 group"
                >
                  <div>
                    <p className="text-sm font-semibold text-foreground">{feature.title}</p>
                    <p className="text-sm text-muted-foreground mt-1.5 leading-relaxed">{feature.description}</p>
                  </div>
                  <div className="mt-auto pt-3 border-t border-hairline">
                    <span className="text-xs font-mono text-foreground/50 group-hover:text-foreground/70 transition-colors">
                      {feature.metric}
                    </span>
                  </div>
                </div>
              ))}
            </div>

            {/* Right  -  Dashboard mockup */}
            <div className="glass-panel glass-interactive border border-hairline   overflow-hidden">
              <div className="px-4 py-3 border-b border-hairline flex items-center justify-between">
                <div className="flex items-center gap-2.5">
                  <div className="w-2 h-2 rounded-full bg-foreground/60" />
                  <span className="text-xs font-mono text-muted-foreground">OS dashboard</span>
                </div>
                <span className="text-xs font-mono text-muted-foreground">Sample data</span>
              </div>

              <div className="p-5 flex flex-col gap-4">
                {/* Header metrics */}
                <div className="grid grid-cols-3 gap-3">
                  {[
                    { label: "Active Workflows", value: "24" },
                    { label: "AI Agents Online", value: "7" },
                    { label: "Tasks Automated", value: "183" },
                  ].map((m) => (
                    <div key={m.label} className="glass-inset p-3 border border-hairline">
                      <p className="text-lg font-semibold text-foreground tabular-nums">{m.value}</p>
                      <p className="text-sm text-muted-foreground mt-0.5">{m.label}</p>
                    </div>
                  ))}
                </div>

                {/* Pipeline rows */}
                <div className="flex flex-col gap-2 mt-1">
                  <p className="text-sm font-mono uppercase tracking-wider text-muted-foreground mb-1">
                    Delivery Pipelines
                  </p>
                  {DASHBOARD_ROWS.map((row, i) => (
                    <div key={i} className="flex items-center gap-3 py-2 border-b border-hairline/50 last:border-0">
                      <span className="text-xs text-foreground/70 w-32 flex-shrink-0">{row.label}</span>
                      <div className="flex-1 h-1 bg-foreground/10 rounded-full overflow-hidden">
                        <div
                          className={`h-full rounded-full ${row.color} transition-all`}
                          style={{ width: `${row.progress}%` }}
                        />
                      </div>
                      <span className="text-xs font-mono text-muted-foreground flex-shrink-0 w-24 text-right">
                        {row.status}
                      </span>
                    </div>
                  ))}
                </div>

                {/* AI activity */}
                <div className="glass-inset border border-hairline p-3 mt-1">
                  <p className="text-sm font-mono text-muted-foreground mb-2">Recent Agent Activity</p>
                  <div className="flex flex-col gap-1.5">
                    {[
                      "Collected sources for a market research brief",
                      "Drafted weekly status report for review",
                      "Flagged a missing source in the dashboard update",
                    ].map((activity, i) => (
                      <div key={i} className="flex items-start gap-2 text-xs">
                        <div className="w-1 h-1 rounded-full bg-foreground/40 mt-1.5 flex-shrink-0" />
                        <span className="text-foreground/60">{activity}</span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </div>

          <div className="flex justify-center">
            <a
              href={SITE_CTA_URL} data-cta="primary"
              target="_blank"
              rel="noopener noreferrer"
              className="glass-button glass-button--primary"
            >
              Free Intelligent Agent OS
            </a>
          </div>
        </div>
      </div>
    </section>
  )
}
