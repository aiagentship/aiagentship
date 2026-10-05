const WORKSPACE_FEATURES = [
  {
    title: "Conversational Workspaces",
    description: "Natural language interfaces that let your team query, route, and act on operational data without switching tools.",
    metric: "72% less tool switching",
  },
  {
    title: "AI Command Centers",
    description: "Unified operational dashboards with real-time delivery status, agent activity logs, and workflow intelligence.",
    metric: "Full operational visibility",
  },
  {
    title: "Operational Memory Layers",
    description: "AI systems that retain context across sessions, team members, and projects — building institutional intelligence.",
    metric: "Persistent context retention",
  },
  {
    title: "Agentic Environments",
    description: "Developer-grade AI environments with MCP systems, ACP integrations, and custom agent tooling built in.",
    metric: "Production-ready infrastructure",
  },
]

const DASHBOARD_ROWS = [
  { label: "Client Delivery", status: "On Track", progress: 78, color: "bg-foreground/70" },
  { label: "Content Pipeline", status: "Needs Review", progress: 45, color: "bg-foreground/40" },
  { label: "Onboarding Flow", status: "Automated", progress: 100, color: "bg-foreground/90" },
  { label: "Reporting Cycle", status: "AI Active", progress: 92, color: "bg-foreground/80" },
]

export function WorkspacesSection() {
  return (
    <section id="workspaces" className="relative py-24 px-6 border-t border-hairline">
      <div className="absolute inset-0 grid-dot-bg opacity-20 pointer-events-none" />
      <div className="relative z-10 mx-auto max-w-7xl">
        <div className="flex flex-col gap-16">
          {/* Header */}
          <div className="max-w-2xl">
            <p className="text-xs font-mono tracking-widest uppercase text-muted-foreground mb-4">
              AI Workspaces
            </p>
            <h2 className="text-4xl sm:text-5xl font-semibold tracking-tight leading-[1.1] text-balance text-foreground">
              Harness Operations Workspaces
            </h2>
            <p className="mt-4 text-base text-muted-foreground leading-relaxed text-pretty">
              Purpose-built environments where your team and AI agents work together — coordinating, executing, and optimizing your operations in real time.
            </p>
          </div>

          <div className="grid lg:grid-cols-2 gap-8 items-start">
            {/* Left — Feature cards */}
            <div className="grid sm:grid-cols-2 gap-4">
              {WORKSPACE_FEATURES.map((feature, i) => (
                <div
                  key={i}
                  className="border border-hairline rounded-sm p-5 bg-card hover:bg-surface transition-colors flex flex-col gap-3 group"
                >
                  <div>
                    <p className="text-sm font-semibold text-foreground">{feature.title}</p>
                    <p className="text-xs text-muted-foreground mt-1.5 leading-relaxed">{feature.description}</p>
                  </div>
                  <div className="mt-auto pt-3 border-t border-hairline">
                    <span className="text-xs font-mono text-foreground/50 group-hover:text-foreground/70 transition-colors">
                      {feature.metric}
                    </span>
                  </div>
                </div>
              ))}
            </div>

            {/* Right — Dashboard mockup */}
            <div className="border border-hairline rounded-sm bg-card overflow-hidden">
              <div className="px-4 py-3 border-b border-hairline flex items-center justify-between">
                <div className="flex items-center gap-2.5">
                  <div className="w-2 h-2 rounded-full bg-foreground/60" />
                  <span className="text-xs font-mono text-muted-foreground">Operational Command Center</span>
                </div>
                <span className="text-xs font-mono text-foreground/30">v2.4.1</span>
              </div>

              <div className="p-5 flex flex-col gap-4">
                {/* Header metrics */}
                <div className="grid grid-cols-3 gap-3">
                  {[
                    { label: "Active Workflows", value: "24" },
                    { label: "AI Agents Online", value: "7" },
                    { label: "Tasks Automated", value: "183" },
                  ].map((m) => (
                    <div key={m.label} className="bg-surface rounded-[3px] p-3 border border-hairline">
                      <p className="text-lg font-semibold text-foreground tabular-nums">{m.value}</p>
                      <p className="text-xs text-muted-foreground mt-0.5">{m.label}</p>
                    </div>
                  ))}
                </div>

                {/* Pipeline rows */}
                <div className="flex flex-col gap-2 mt-1">
                  <p className="text-xs font-mono uppercase tracking-wider text-muted-foreground mb-1">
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
                <div className="bg-surface rounded-[3px] border border-hairline p-3 mt-1">
                  <p className="text-xs font-mono text-muted-foreground mb-2">Recent Agent Activity</p>
                  <div className="flex flex-col gap-1.5">
                    {[
                      "Routed 3 client briefs to delivery team",
                      "Generated weekly status report",
                      "Flagged onboarding bottleneck in Project #14",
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
              href="https://agent.jotform.com/019e120506a47a1491cf35b365634d500074/voice?embedMode=popup"
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-2 bg-accent text-accent-foreground text-sm font-semibold px-6 py-3 rounded-sm hover:bg-accent/90 transition-colors"
            >
              What AI worker would you like to ship first?
            </a>
          </div>
        </div>
      </div>
    </section>
  )
}
