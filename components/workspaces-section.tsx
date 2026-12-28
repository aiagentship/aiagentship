import { SITE_CTA_URL } from '@/lib/site-content'
const WORKSPACE_FEATURES = [
  {
    "title": "Sources and firm knowledge",
    "description": "Keep approved documents, links, definitions, and prior briefs together.",
    "metric": "Knowledge and shared context"
  },
  {
    "title": "Research tasks and methods",
    "description": "Give agents clear questions, evidence steps, and brief formats.",
    "metric": "Instructions and reusable methods"
  },
  {
    "title": "Connected data and tools",
    "description": "Connect the approved sources and tools your workflow needs. Live connections require configuration.",
    "metric": "Sources and permitted tool access"
  },
  {
    "title": "Briefs and feedback",
    "description": "Keep source references and team feedback with each draft.",
    "metric": "Sources and team input"
  }
]

const RESEARCH_STAGES = ["Scoped", "Gathering Evidence", "Drafting", "review", "Accepted"]

export function WorkspacesSection() {
  return (
    <section id="workspaces" className="relative py-24 px-6 border-t border-hairline">
      <div className="absolute inset-0 grid-dot-bg opacity-20 pointer-events-none" />
      <div className="relative z-10 mx-auto max-w-7xl">
        <div className="flex flex-col gap-16">
          {/* Header */}
          <div id="services" className="max-w-2xl scroll-mt-28">
            <p className="text-sm font-mono tracking-widest uppercase text-muted-foreground mb-4">
              Inside the research workspace
            </p>
            <h2 className="text-4xl sm:text-5xl font-semibold tracking-tight leading-[1.1] text-balance text-foreground">
              Keep sources, tasks, evidence, and briefs together.
            </h2>
            <p className="mt-4 text-base text-muted-foreground leading-relaxed text-pretty">
              Throughput Engineering Starter is a free Notion workspace with a sample workflow and templates for research questions, approved sources, evidence records, briefs, and review. Live source and agent connections require configuration.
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
                <span className="text-xs font-mono text-muted-foreground">Illustrative workflow · Sample data</span>
              </div>

              <div className="p-5 flex flex-col gap-4">
                {/* Header metrics */}
                <div className="grid grid-cols-3 gap-3">
                  {[
                    { label: "Research Requests" },
                    { label: "Evidence Records" },
                    { label: "Briefs Awaiting Review" },
                  ].map((m) => (
                    <div key={m.label} className="glass-inset p-3 border border-hairline">
                      <p className="text-sm font-semibold text-foreground min-h-12 flex items-center">{m.label}</p>
                      <p className="text-xs text-muted-foreground mt-1">Illustrative</p>
                    </div>
                  ))}
                </div>

                {/* Pipeline rows */}
                <div className="flex flex-col gap-2 mt-1">
                  <p className="text-sm font-mono uppercase tracking-wider text-muted-foreground mb-1">
                    Research Pipeline
                  </p>
                  {RESEARCH_STAGES.map((stage, i) => (
                    <div key={stage} className="flex items-center gap-3 py-2 border-b border-hairline/50 last:border-0">
                      <span className="text-xs font-mono text-muted-foreground w-7">0{i + 1}</span>
                      <span className="text-sm text-foreground/80">{stage}</span>
                    </div>
                  ))}
                </div>

                {/* AI activity */}
                <div className="glass-inset border border-hairline p-3 mt-1">
                  <p className="text-sm font-mono text-muted-foreground mb-2">Illustrative workflow · Sample data</p>
                  <div className="flex flex-col gap-1.5">
                    {[
                      "Scope a recurring market question",
                      "Gather and record evidence from approved sources",
                      "Prepare a draft for named review",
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
              Get Throughput Engineering Starter
            </a>
          </div>
        </div>
      </div>
    </section>
  )
}
