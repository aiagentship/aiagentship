"use client"

const PRICING_TIERS = [
  {
    name: "Internal AI Worker",
    layer: "INTERNAL WORKER | Your team",
    description: "For teams that need one useful AI worker inside support, research, internal operations, or another workflow.",
    features: [
      "Audit of current AI usage",
      "Company brain + designed tool layer",
      "Reusable skills and procedures",
      "Basic evals to prove it is better",
      "From $2k per worker",
      "Workspace setup included",
    ],
    cta: "Get the Free AI Worker OS →",
    highlighted: false,
  },
  {
    name: "External AI Worker",
    layer: "EXTERNAL WORKER | Your customers",
    description: "For businesses that need an AI worker to handle customer conversations, requests, research, or service delivery outside the internal team.",
    features: [
      "Customer-facing workflow design",
      "Company brain and approved knowledge",
      "Designed tools, skills, and guardrails",
      "Human handoff and escalation paths",
      "Evals for quality and safety",
      "From $2k per worker",
      "Workspace setup included",
    ],
    cta: "Get the Free AI Worker OS →",
    highlighted: true,
  },
  {
    name: "Embedded AI Worker",
    layer: "EMBEDDED WORKER | Product infrastructure",
    description: "For product teams that want to make AI a core part of their customer experience, not add another standalone tool. We design and build the worker into your product, infrastructure, and operating model.",
    features: [
      "Embedded worker product strategy",
      "Custom company brain and knowledge architecture",
      "Model-agnostic orchestration and tool layer",
      "Product-native guardrails, permissions, and handoffs",
      "Evaluation, observability, and upgrade paths",
      "Custom scope, starting at $50k",
    ],
    cta: "Get the Free AI Worker OS →",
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
            Harness Operations
          </p>
          <h2 className="text-4xl sm:text-5xl font-semibold tracking-tight leading-[1.1] text-balance text-foreground">
            The right AI worker for where the work lives
          </h2>
          <p className="mt-4 text-base text-muted-foreground leading-relaxed text-pretty">
            Each worker is built around a real job, connected to the company brain, and delivered with a workspace your team can use to manage context, tools, skills, approvals, and results. Start at $2k per worker.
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
                  href="https://whop.com/ai-agentship-com/company-brain-lite"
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
            You are not buying another prompt. You are getting a working AI worker, the workspace around it, and a foundation that can grow as your team adds more workflows.
          </p>
        </div>
      </div>
    </section>
  )
}
