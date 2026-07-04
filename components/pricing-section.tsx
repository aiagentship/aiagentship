"use client"

const PRICING_TIERS = [
  {
    name: "Starter",
    price: "$1,000",
    period: "/month",
    description: "Entry-level agentic operations",
    features: [
      "1 agentic workflow or landing page",
      "Up to 2 agents with basic integration",
      "Simple AOPs (Agent Operating Procedures)",
      "Email + Slack integration",
      "Basic job skills framework",
      "2 weeks implementation",
      "Monthly check-ins",
    ],
    cta: "Start Agentic",
    highlighted: false,
  },
  {
    name: "Growth",
    price: "$2,000",
    period: "/month",
    description: "Full department agentic operations",
    features: [
      "Up to 3 agentic workflows or landing pages",
      "Up to 5 agents with deep integrations",
      "Advanced AOPs with decision trees",
      "CRM + payments + database integration",
      "Comprehensive job skills + tutorials",
      "Custom landing page agent interactions",
      "3 weeks implementation",
      "Bi-weekly strategy calls",
    ],
    cta: "Scale with Growth",
    highlighted: true,
  },
  {
    name: "Scale",
    price: "$3,000",
    period: "/month",
    description: "Multi-department agentic enterprise",
    features: [
      "Unlimited agentic workflows",
      "10+ agents with full orchestration",
      "Enterprise AOPs + workflow automation",
      "Full tech stack integration (custom APIs)",
      "Advanced AI agent capabilities",
      "Agentic landing pages + conversion agents",
      "4 weeks implementation + optimization",
      "Weekly strategy + quarterly reviews",
      "Priority support",
    ],
    cta: "Go Enterprise",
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
          <p className="text-xs font-mono tracking-widest uppercase text-muted-foreground mb-4">
            Productized Services
          </p>
          <h2 className="text-4xl sm:text-5xl font-semibold tracking-tight leading-[1.1] text-balance text-foreground">
            Agentic Operations, Starting at $1000/month
          </h2>
          <p className="mt-4 text-base text-muted-foreground leading-relaxed text-pretty">
            Pick a department. Pick a tier. We build agents, workflows, and AOPs that connect to your business.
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
                <h3 className="text-lg font-semibold text-foreground">{tier.name}</h3>
                <p className="text-xs text-muted-foreground mt-1">{tier.description}</p>
                <div className="mt-4 flex items-baseline gap-1">
                  <span className="text-3xl font-bold text-foreground">{tier.price}</span>
                  <span className="text-xs text-muted-foreground">{tier.period}</span>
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
                  href="https://chat.aiagentship.com"
                  target="_blank"
                  rel="noopener noreferrer"
                  className={`w-full py-2.5 rounded-sm font-medium text-sm transition-colors text-center inline-flex items-center justify-center ${
                    tier.highlighted
                      ? "bg-foreground text-background hover:bg-foreground/90"
                      : "border border-hairline text-foreground/80 hover:text-foreground hover:border-foreground/40"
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
            All packages include implementation, AOPs, job skills framework, and agent integrations. Custom enterprise pricing available.
          </p>
        </div>
      </div>
    </section>
  )
}
