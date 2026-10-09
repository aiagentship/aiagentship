const CASE_STUDIES = [
  {
    client: "Full-Service Marketing Agency",
    size: "28 employees",
    challenge: "AI agents deployed for delivery coordination were hallucinating - wrong client names, incorrect status updates, accessing unauthorized data. Manual fixes burned more time than automation saved.",
    solution: "Built a Knowledge System encoding their operational rules and data access policies. Agents now read from the knowledge layer before every action - no hallucinations, full governance.",
    results: [
      { metric: "100%", label: "Hallucinations eliminated" },
      { metric: "15 hrs", label: "Weekly time freed (operations)" },
      { metric: "Zero", label: "Manual agent intervention" },
    ],
    industry: "Marketing Agency",
    modules: ["Brain", "Gateway"],
    moduleLabel: "Knowledge System",
  },
  {
    client: "Creative Production Studio",
    size: "15 employees",
    challenge: "Agents used for onboarding were applying inconsistent rules. Some onboarding workflows skipped compliance steps. No visibility into why agents made certain decisions.",
    solution: "Structured all onboarding rules and compliance requirements into a Knowledge System. Agents now execute from structured decision trees with full audit trails.",
    results: [
      { metric: "100%", label: "Compliance on every execution" },
      { metric: "3x", label: "Faster onboarding" },
      { metric: "Full", label: "Audit trail + traceability" },
    ],
    industry: "Creative Agency",
    modules: ["Brain", "Audit"],
    moduleLabel: "Knowledge System",
  },
  {
    client: "AI-Native Consulting Firm",
    size: "12 employees",
    challenge: "Agents using Claude Code were making unauthorized changes to client systems. Token costs were high due to constant context re-reading and hallucination recovery.",
    solution: "Built a proprietary Knowledge System with strict governance rules. Agents read their authorization boundaries and required data access patterns before every operation.",
    results: [
      { metric: "10x", label: "Token efficiency gain" },
      { metric: "Zero", label: "Unauthorized operations" },
      { metric: "98%", label: "First-execution success rate" },
    ],
    industry: "AI Consulting",
    modules: ["Brain", "Gateway", "Audit"],
    moduleLabel: "Custom Knowledge System",
  },
]

export function CaseStudiesSection() {
  return (
    <section id="case-studies" className="relative py-24 px-6 border-t border-hairline">
      <div className="mx-auto max-w-7xl flex flex-col gap-12">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-6">
          <div className="max-w-2xl">
            <p className="text-sm font-mono tracking-widest uppercase text-accent mb-4 font-semibold">
              Case Studies
            </p>
            <h2 className="text-4xl sm:text-5xl font-semibold tracking-tight leading-[1.1] text-balance text-foreground">
              Knowledge Systems in Practice
            </h2>
          </div>
        </div>

        <div className="flex flex-col gap-4">
          {CASE_STUDIES.map((cs, i) => (
            <div
              key={i}
              className="glass-panel glass-interactive border border-hairline   hover:bg-surface transition-colors overflow-hidden group"
            >
              <div className="p-6 grid md:grid-cols-3 gap-8">
                {/* Left */}
                <div className="flex flex-col gap-3">
                  <div className="flex items-center gap-2 flex-wrap">
                    <span className="glass-chip text-xs font-mono text-muted-foreground border border-hairline rounded-full px-1.5 py-0.5">{cs.industry}</span>
                    <span className="text-xs text-muted-foreground">{cs.size}</span>
                  </div>
                  <h3 className="text-lg font-semibold text-foreground">{cs.client}</h3>
                  <div className="flex flex-col gap-2">
                    <span className="glass-chip inline-flex w-fit items-center text-xs font-mono text-foreground border border-foreground/30 rounded-full px-1.5 py-0.5">
                      {cs.moduleLabel}
                    </span>
                    <div className="flex flex-wrap gap-1.5">
                      {cs.modules.map((m) => (
                        <span
                          key={m}
                          className="glass-chip glass-inset text-xs font-mono text-muted-foreground  border border-hairline rounded-full px-1.5 py-0.5"
                        >
                          {m}
                        </span>
                      ))}
                    </div>
                  </div>
                  <div>
                    <p className="text-sm font-mono uppercase tracking-wider text-muted-foreground mb-1.5">Challenge</p>
                    <p className="text-sm text-muted-foreground leading-relaxed">{cs.challenge}</p>
                  </div>
                  <div>
                    <p className="text-sm font-mono uppercase tracking-wider text-muted-foreground mb-1.5">Solution</p>
                    <p className="text-sm text-muted-foreground leading-relaxed">{cs.solution}</p>
                  </div>
                </div>

                {/* Right  -  results */}
                <div className="md:col-span-2 flex flex-col gap-4">
                  <p className="text-sm font-mono uppercase tracking-wider text-muted-foreground">Operational Outcomes</p>
                  <div className="grid grid-cols-3 gap-4">
                    {cs.results.map((result, j) => (
                      <div key={j} className="glass-panel glass-interactive border border-hairline  p-4 bg-surface group-hover:bg-card transition-colors">
                        <p className="text-2xl font-semibold text-foreground tabular-nums">{result.metric}</p>
                        <p className="text-sm text-muted-foreground mt-1 leading-snug">{result.label}</p>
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
