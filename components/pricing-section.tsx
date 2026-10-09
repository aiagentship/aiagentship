"use client"

import { SITE_CTA_URL } from '@/lib/site-content'

const PRICING_TIERS = [
  {
    "name": "Internal Intelligent System",
    "layer": "For your team",
    "description": "Make your firm’s knowledge usable in the work your people do every day.",
    "features": [
      "A defined research or reporting workflow",
      "Structured company knowledge and sources",
      "Connected tools and an internal workspace",
      "Evaluation and human review paths",
      "Documentation and agreed handoff"
    ],
    "cta": "Explore Intelligent Systems Lite",
    "highlighted": false
  },
  {
    "name": "External Intelligent System",
    "layer": "For your clients",
    "description": "Turn your methods into a consistent research, reporting, or advisory experience for clients.",
    "features": [
      "A client-facing research or reporting workflow",
      "Your knowledge and delivery standards",
      "Source context for reviewing outputs",
      "Access boundaries and approval paths",
      "Documentation and agreed handoff"
    ],
    "cta": "Explore Intelligent Systems Lite",
    "highlighted": true
  },
  {
    "name": "Embedded Intelligent System",
    "layer": "For your product",
    "description": "Build a proprietary intelligence layer into a product your customers use.",
    "features": [
      "Custom interface and intelligence workflows",
      "Proprietary knowledge and data architecture",
      "Integrations matched to the product",
      "Evaluation, review, and access controls",
      "Engagements starting at $50k"
    ],
    "cta": "Explore Intelligent Systems Lite",
    "highlighted": false
  }
]

export function PricingSection() {
  return (
    <section id="pricing" className="relative py-24 px-6 overflow-hidden">
      <div className="relative z-10 mx-auto max-w-7xl">
        {/* Header */}
        <div className="max-w-2xl mb-16 text-center mx-auto">
          <p className="text-sm font-mono tracking-widest uppercase text-accent mb-4 font-semibold">
            Intelligent Systems
          </p>
          <h2 className="text-4xl sm:text-5xl font-semibold tracking-tight leading-[1.1] text-balance text-foreground">
            Choose where your expertise should go further.
          </h2>
          <p className="mt-4 text-base text-muted-foreground leading-relaxed text-pretty">
            Three custom implementation paths. Choose by who uses the output: your team, your clients, or your product’s customers.
          </p>
        </div>

        <div className="glass-inset max-w-6xl mx-auto p-5 mb-6"><p className="text-sm font-semibold">Build it yourself or commission a system.</p><p className="text-sm text-muted-foreground mt-2">Lite teaches the foundations. These system types describe custom work; Lite access does not include a custom implementation.</p></div>
        {/* Implementation paths */}
        <div className="grid md:grid-cols-2 xl:grid-cols-3 gap-6 max-w-6xl mx-auto">
          {PRICING_TIERS.map((tier, i) => (
            <div
              key={i}
              className={`glass-panel glass-interactive overflow-hidden flex flex-col ${tier.highlighted ? "glass-strong ring-1 ring-accent/20" : ""}`}
            >
              {/* Header */}
              <div className="px-6 py-6 border-b border-hairline">
                {tier.highlighted && (
                  <div className="glass-inset inline-flex items-center gap-1.5 border border-hairline rounded-full px-2 py-1 mb-3">
                    <div className="w-1.5 h-1.5 rounded-full bg-foreground" />
                    <span className="text-xs font-mono text-foreground">Client delivery</span>
                  </div>
                )}
                <h3 className="text-lg font-semibold text-accent">{tier.name}</h3>
                <p className="text-sm text-muted-foreground mt-1">{tier.description}</p>
                <div className="mt-4">
                  <span className="glass-chip glass-inset inline-block text-xs font-mono tracking-wider uppercase text-foreground border border-hairline rounded-full px-2 py-1">
                    {tier.layer}
                  </span>
                </div>
              </div>

              {/* Features */}
              <div className="px-6 py-6 flex-1 flex flex-col gap-4">
                {tier.features.map((feature, j) => (
                  <div key={j} className="flex gap-3">
                    <div className="flex-shrink-0 mt-0.5">
                      <div className="w-4 h-4 border border-hairline rounded-full flex items-center justify-center">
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
                    <p className="text-sm text-muted-foreground leading-relaxed">{feature}</p>
                  </div>
                ))}
              </div>

              {/* CTA */}
              <div className="px-6 py-4 border-t border-hairline">
                <a
                  href={SITE_CTA_URL} data-cta="primary"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="glass-button glass-button--primary w-full"
                >
                  {tier.cta}
                </a>
              </div>
            </div>
          ))}
        </div>

        {/* Footer note */}
        <div className="mt-12 text-center">
          <p className="text-sm text-muted-foreground">
            Custom implementations are scoped separately. The Lite buttons open the learning offer on Whop.
          </p>
          <a href="https://linkedin.com/company/aiagentship" target="_blank" rel="noopener noreferrer" className="glass-button mt-5">Connect with AI Agentship on LinkedIn</a>
        </div>
      </div>
    </section>
  )
}
