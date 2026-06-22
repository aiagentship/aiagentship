const CASE_STUDIES = [
  {
    client: "Full-Service Marketing Agency",
    size: "28 employees",
    challenge: "Delivery coordination across 40+ active clients required daily manual status syncs. Team spending 15+ hours/week on operational overhead.",
    solution: "Built an AI operational command center with automated delivery tracking, client update agents, and a conversational status interface.",
    results: [
      { metric: "68%", label: "Reduction in coordination time" },
      { metric: "40+", label: "Client workflows automated" },
      { metric: "3 hrs", label: "Weekly meetings eliminated" },
    ],
    industry: "Marketing Agency",
    modules: ["Flow", "Portal"],
    moduleLabel: "Full AI Agent OS",
  },
  {
    client: "Creative Production Studio",
    size: "15 employees",
    challenge: "Onboarding new clients took 2+ weeks. SOPs were scattered across Notion, Google Drive, and team memory — inconsistently applied.",
    solution: "Deployed an AI knowledge and SOP infrastructure with conversational onboarding agents and automated workflow initialization.",
    results: [
      { metric: "4 days", label: "Client onboarding (from 14)" },
      { metric: "100%", label: "SOP compliance achieved" },
      { metric: "Zero", label: "Manual onboarding handoffs" },
    ],
    industry: "Creative Agency",
    modules: ["Brain"],
    moduleLabel: "Brain Module",
  },
  {
    client: "AI-Native Consulting Firm",
    size: "12 employees",
    challenge: "Technical founders spending 30% of time on internal operational tasks. No unified system connecting their AI tooling to business operations.",
    solution: "Architected a full MCP/ACP infrastructure connecting Claude Code, Cursor, and internal systems to a unified agentic operational layer.",
    results: [
      { metric: "30%", label: "Engineering time reclaimed" },
      { metric: "8 agents", label: "Active operational agents" },
      { metric: "2 wks", label: "Implementation timeline" },
    ],
    industry: "AI Consulting",
    modules: ["Brain", "Portal", "Flow", "Rev"],
    moduleLabel: "Full AI Agent OS",
  },
]

export function CaseStudiesSection() {
  return (
    <section id="case-studies" className="relative py-24 px-6 border-t border-hairline">
      <div className="mx-auto max-w-7xl flex flex-col gap-12">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-6">
          <div className="max-w-2xl">
            <p className="text-xs font-mono tracking-widest uppercase text-muted-foreground mb-4">
              Case Studies
            </p>
            <h2 className="text-4xl sm:text-5xl font-semibold tracking-tight leading-[1.1] text-balance text-foreground">
              Operational Intelligence in Practice
            </h2>
          </div>
        </div>

        <div className="flex flex-col gap-4">
          {CASE_STUDIES.map((cs, i) => (
            <div
              key={i}
              className="border border-hairline rounded-sm bg-card hover:bg-surface transition-colors overflow-hidden group"
            >
              <div className="p-6 grid md:grid-cols-3 gap-8">
                {/* Left */}
                <div className="flex flex-col gap-3">
                  <div className="flex items-center gap-2 flex-wrap">
                    <span className="text-xs font-mono text-muted-foreground border border-hairline rounded-[2px] px-1.5 py-0.5">{cs.industry}</span>
                    <span className="text-xs text-muted-foreground">{cs.size}</span>
                  </div>
                  <h3 className="text-sm font-semibold text-foreground">{cs.client}</h3>
                  <div className="flex flex-col gap-2">
                    <span className="inline-flex w-fit items-center text-xs font-mono text-foreground border border-foreground/30 rounded-[2px] px-1.5 py-0.5">
                      {cs.moduleLabel}
                    </span>
                    <div className="flex flex-wrap gap-1.5">
                      {cs.modules.map((m) => (
                        <span
                          key={m}
                          className="text-xs font-mono text-muted-foreground bg-surface border border-hairline rounded-[2px] px-1.5 py-0.5"
                        >
                          {m}
                        </span>
                      ))}
                    </div>
                  </div>
                  <div>
                    <p className="text-xs font-mono uppercase tracking-wider text-muted-foreground mb-1.5">Challenge</p>
                    <p className="text-xs text-muted-foreground leading-relaxed">{cs.challenge}</p>
                  </div>
                  <div>
                    <p className="text-xs font-mono uppercase tracking-wider text-muted-foreground mb-1.5">Solution</p>
                    <p className="text-xs text-muted-foreground leading-relaxed">{cs.solution}</p>
                  </div>
                </div>

                {/* Right — results */}
                <div className="md:col-span-2 flex flex-col gap-4">
                  <p className="text-xs font-mono uppercase tracking-wider text-muted-foreground">Operational Outcomes</p>
                  <div className="grid grid-cols-3 gap-4">
                    {cs.results.map((result, j) => (
                      <div key={j} className="border border-hairline rounded-sm p-4 bg-surface group-hover:bg-card transition-colors">
                        <p className="text-2xl font-semibold text-foreground tabular-nums">{result.metric}</p>
                        <p className="text-xs text-muted-foreground mt-1 leading-snug">{result.label}</p>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
