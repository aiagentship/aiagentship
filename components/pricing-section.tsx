"use client"

const PRICING_TIERS = [
  {
    name: "Orchestration Foundation",
    layer: "Layer 01 — The Intelligence Layer",
    description: "Map your client delivery system and encode the knowledge agents need to coordinate work reliably",
    features: [
      "Knowledge Architecture Design",
      "agent rules & Decision Trees Structuring",
      "Business Rules & Guardrails Encoding",
      "Governance Framework Setup",
      "90-minute handoff session",
    ],
    cta: "Build Your AI-Native Organization",
    highlighted: false,
  },
  {
    name: "AgentOps Integration Layer",
    layer: "Layer 02 — The Nervous System",
    description: "Connect your knowledge system between agents and tools with strict governance",
    features: [
      "Vector/Graph Knowledge Base Integration",
      "MCP / API Gateway Setup",
      "Access Control & Tool Governance",
      "Tool Integration (up to 8 tools)",
      "Audit Trail & Compliance Logging",
      "2-hour training & setup",
    ],
    cta: "Build Your AI-Native Organization",
    highlighted: true,
  },
  {
    name: "Custom Orchestration Infrastructure",
    layer: "Layer 03 — The Company Operating System",
    description: "Build a proprietary orchestration system for complex, high-stakes client delivery",
    features: [
      "Custom Schema & Graph Design",
      "Advanced Retrieval Optimization",
      "Multi-agent Coordination Layer",
      "100+ Tool Integrations",
      "60 days optimization & support",
    ],
    cta: "Build Your AI-Native Organization",
    highlighted: false,
  },
]

export function PricingSection() {
  return (
    <section id="pricing" className="relative py-24 px-6 overflow-hidden">
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_60%_50%_at_50%_0%,oklch(0.18_0_0/0.6),transparent)] pointer-events-none" />
      <div className="relative z-10 mx-auto max-w-7xl">
        {/* Header */}
        <div className="max-w-2xl mb-16 text-center mx-auto">
          <p className="text-xs font-mono tracking-widest uppercase text-accent mb-4 font-semibold">
            Design an AI-Native Organization
          </p>
          <h2 className="text-4xl sm:text-5xl font-semibold tracking-tight leading-[1.1] text-balance text-foreground">
            Operating Models for Human-Agent Organizations
          </h2>
          <p className="mt-4 text-base text-muted-foreground leading-relaxed text-pretty">
            Three layers for designing an AI-native organization—from mapping how your organization creates value, to defining roles and decision rights, to connecting tools, workflows, governance, and human-agent collaboration.
          </p>
        </div>

        {/* Pricing cards */}
        <div className="grid md:grid-cols-3 gap-6 max-w-6xl mx-auto">
          {PRICING_TIERS.map((tier, i) => (
            <div
              key={i}
              className={`border rounded-sm overflow-hidden flex flex-col ${
                tier.highlighted
                  ? "border-foreground/60 bg-foreground/5 ring-1 ring-foreground/20"
                  : "border-hairline bg-card"
              }`}
            >
              {/* Header */}
              <div className="px-6 py-6 border-b border-hairline">
                {tier.highlighted && (
                  <div className="inline-flex items-center gap-1.5 border border-hairline rounded-[2px] px-2 py-1 mb-3 bg-surface">
                    <div className="w-1.5 h-1.5 rounded-full bg-foreground" />
                    <span className="text-xs font-mono text-foreground">Most Popular</span>
                  </div>
                )}
                <h3 className="text-lg font-semibold text-accent">{tier.name}</h3>
                <p className="text-xs text-muted-foreground mt-1">{tier.description}</p>
                <div className="mt-4">
                  <span className="inline-block text-xs font-mono tracking-wider uppercase text-foreground border border-hairline rounded-[2px] px-2 py-1 bg-surface">
                    {tier.layer}
                  </span>
                </div>
              </div>

              {/* Features */}
              <div className="px-6 py-6 flex-1 flex flex-col gap-4">
                {tier.features.map((feature, j) => (
                  <div key={j} className="flex gap-3">
                    <div className="flex-shrink-0 mt-0.5">
                      <div className="w-4 h-4 border border-hairline rounded-[2px] flex items-center justify-center">
                        <svg width="9" height="9" viewBox="0 0 10 10" fill="none" aria-hidden="true">
                          <path
                            d="M2 5l2 2 4-4"
                            stroke="currentColor"
                            strokeWidth="1.5"
                            strokeLinecap="round"
                            strokeLinejoin="round"
                            className="text-foreground/70"
                          />
                        </svg>
                      </div>
                    </div>
                    <p className="text-xs text-muted-foreground leading-relaxed">{feature}</p>
                  </div>
                ))}
              </div>

              {/* CTA */}
              <div className="px-6 py-4 border-t border-hairline">
                <a
                  href="https://calendly.com/chat-aiagentship/30min"
                  target="_blank"
                  rel="noopener noreferrer"
                  className={`w-full py-2.5 rounded-sm font-medium text-sm transition-colors text-center inline-flex items-center justify-center ${
                    tier.highlighted
                      ? "bg-accent text-accent-foreground hover:bg-accent/90"
                      : "bg-accent text-accent-foreground hover:bg-accent/90"
                  }`}
                >
                  {tier.cta}
                </a>
              </div>
            </div>
          ))}
        </div>

        {/* Footer note */}
        <div className="mt-12 text-center">
          <p className="text-xs text-muted-foreground">
            Every engagement is scoped to your client delivery model and orchestration complexity. Start with the foundation, add the tools and skills your agents need, then extend into a coordinated operating system for delivery at scale.
          </p>
        </div>
      </div>
    </section>
  )
}
