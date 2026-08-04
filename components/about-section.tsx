const WORKSPACE_TYPES = [
  {
    name: "agent rules Knowledge Base",
    description: "Your business rules and agent rules structured into a machine-readable knowledge base agents read before every action — no guessing, no drift, no hallucinated steps.",
    features: ["Structured agent rules", "Business rules engine", "Decision trees", "Version control"],
  },
  {
    name: "AgentOps Integration Layer",
    description: "The secure layer between your agents and your tools. It governs what agents can access and do across CRM, database, email, and Slack — every call grounded in your knowledge base.",
    features: ["MCP / API layer", "Access governance", "Grounded tool calls", "Audit trails"],
  },
  {
    name: "Custom Knowledge Systems",
    description: "Bespoke knowledge infrastructure designed from the ground up for your operations — proprietary schemas, custom retrieval, and grounding tuned to your specific workflows.",
    features: ["Custom schema", "Retrieval tuning", "White-label options", "Full ownership"],
  },
]

const PARTNER_PRINCIPLES = [
  {
    title: "Knowledge Before Automation",
    description: "Raw AI hallucinates because it has no grounding. We structure your agent rules and decision trees into a Knowledge System your agents read before they act—so every action is grounded in how your business actually works.",
  },
  {
    title: "The Layer Between Agents and Tools",
    description: "Your agents don't touch your tools blindly. The Knowledge System sits in the middle—governing what agents know, decide, and do across CRM, database, email, and Slack. Reliable operations, not guesswork.",
  },
  {
    title: "Proof, Not Theory",
    description: "I built this for myself first. Everything I show you, I've tested and validated running my own Operator Agents. This is the exact knowledge layer I run my company on. That's your playbook.",
  },
]

export function AboutSection() {
  return (
    <section id="about" className="relative py-24 px-6 border-t border-hairline bg-surface/30">
      <div className="mx-auto max-w-7xl flex flex-col gap-20">
        {/* Main intro */}
        <div className="grid lg:grid-cols-2 gap-12 items-start">
          <div className="flex flex-col gap-6">
            <div>
              <p className="text-xs font-mono tracking-widest uppercase text-muted-foreground mb-4">
                Who I Am
              </p>
              <h2 className="text-4xl sm:text-5xl font-semibold tracking-tight leading-[1.1] text-balance text-foreground">
                I Build the Knowledge Layer for Agent Operations
              </h2>
            </div>
            <p className="text-base text-muted-foreground leading-relaxed text-pretty">
              My thesis: <span className="text-foreground font-medium">AI agents won't become useful because models get smarter—they'll become useful because they learn how your organization actually works</span>. Models keep upgrading and changing, but knowledge systems create stable, reliable execution. Raw AI hallucinates because it has no training on your operations. I structure your agent rules and business rules into a secure Knowledge System that teaches your agents how to execute reliably.
            </p>
            <p className="text-base text-muted-foreground leading-relaxed text-pretty">
              That&apos;s what turns raw AI into <span className="text-foreground font-medium">reliable Operator Agents</span> that run real operational workflows. I built this for my own company first. Now I build it into yours—so your agents operate reliably, not randomly.
            </p>
            <div className="flex flex-col gap-4 mt-4 pt-4 border-t border-hairline">
              <p className="text-xs font-mono tracking-widest uppercase text-muted-foreground">Who I Work With</p>
              <div className="space-y-2">
                <p className="text-xs text-muted-foreground"><span className="text-foreground">→</span> Operator-led companies deploying AI agents on real workflows</p>
                <p className="text-xs text-muted-foreground"><span className="text-foreground">→</span> Teams whose automations break from hallucinations and drift</p>
                <p className="text-xs text-muted-foreground"><span className="text-foreground">→</span> Founders burning tokens on unreliable, ungrounded AI</p>
                <p className="text-xs text-muted-foreground"><span className="text-foreground">→</span> Businesses ready to make their agents dependable</p>
              </div>
            </div>
          </div>

          {/* Partner principles */}
          <div className="flex flex-col gap-4">
            <p className="text-xs font-mono tracking-widest uppercase text-muted-foreground mb-2">
              Partnership Principles
            </p>
            {PARTNER_PRINCIPLES.map((principle, i) => (
              <div
                key={i}
                className="border border-hairline rounded-sm p-5 bg-card hover:bg-surface transition-colors"
              >
                <div className="flex items-start gap-3">
                  <div className="w-6 h-6 border border-foreground/30 rounded-sm flex items-center justify-center flex-shrink-0 mt-0.5">
                    <span className="text-xs font-mono text-foreground/60">{String(i + 1).padStart(2, "0")}</span>
                  </div>
                  <div>
                    <p className="text-sm font-semibold text-accent">{principle.title}</p>
                    <p className="text-xs text-muted-foreground mt-1.5 leading-relaxed">{principle.description}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Workspace types */}
        <div className="flex flex-col gap-8">
          <div className="flex flex-col gap-2">
            <p className="text-xs font-mono tracking-widest uppercase text-muted-foreground">
              What We Build
            </p>
            <h3 className="text-2xl sm:text-3xl font-semibold tracking-tight text-foreground">
              Knowledge System Types
            </h3>
            <p className="text-sm text-muted-foreground max-w-2xl">
              Every organization grounds its agents differently. We build three layers of the Knowledge System — each optimized for different contexts, tool stacks, and ownership models.
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-4">
            {WORKSPACE_TYPES.map((ws, i) => (
              <div
                key={i}
                className="border border-hairline rounded-sm bg-card hover:bg-surface transition-colors flex flex-col"
              >
                <div className="p-5 flex flex-col gap-4 flex-1">
                  <div className="flex items-center gap-3">
                    <div className="w-8 h-8 border border-foreground/30 rounded-sm flex items-center justify-center">
                      {i === 0 && (
                        <svg width="16" height="16" viewBox="0 0 16 16" fill="none" aria-hidden="true">
                          <rect x="2" y="2" width="12" height="12" rx="1" stroke="currentColor" strokeWidth="1.2" className="text-foreground/60" />
                          <path d="M5 6h6M5 8h4M5 10h5" stroke="currentColor" strokeWidth="1" strokeLinecap="round" className="text-foreground/40" />
                        </svg>
                      )}
                      {i === 1 && (
                        <svg width="16" height="16" viewBox="0 0 16 16" fill="none" aria-hidden="true">
                          <circle cx="8" cy="8" r="5.5" stroke="currentColor" strokeWidth="1.2" className="text-foreground/60" />
                          <path d="M8 5v3l2 1.5" stroke="currentColor" strokeWidth="1" strokeLinecap="round" strokeLinejoin="round" className="text-foreground/40" />
                        </svg>
                      )}
                      {i === 2 && (
                        <svg width="16" height="16" viewBox="0 0 16 16" fill="none" aria-hidden="true">
                          <path d="M4 8l3 3 5-6" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" className="text-foreground/60" />
                        </svg>
                      )}
                    </div>
                    <h4 className="text-sm font-semibold text-accent">{ws.name}</h4>
                  </div>
                  <p className="text-xs text-muted-foreground leading-relaxed flex-1">{ws.description}</p>
                </div>
                <div className="border-t border-hairline px-5 py-4 bg-surface/50">
                  <div className="flex flex-wrap gap-2">
                    {ws.features.map((feature) => (
                      <span
                        key={feature}
                        className="text-xs font-mono text-foreground/50 bg-background border border-hairline rounded-[2px] px-2 py-1"
                      >
                        {feature}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Why agentic operations */}
        <div className="border border-hairline rounded-sm bg-card p-8 sm:p-10">
          <div className="max-w-3xl mx-auto text-center flex flex-col gap-6">
            <p className="text-xs font-mono tracking-widest uppercase text-muted-foreground">
              The Thesis
            </p>
            <h3 className="text-2xl sm:text-3xl font-semibold tracking-tight text-foreground text-balance">
              Agents Will Do the Vast Majority of Technical Work
            </h3>
            <p className="text-base text-muted-foreground leading-relaxed text-pretty">
              Real AI operations aren't about pretty interfaces. They're about <span className="text-foreground font-medium">structured knowledge, complex workflows, and integrated systems that let agent swarms execute autonomously</span>. Agents orchestrate themselves. They work in parallel. They scale infinitely. That's how operators compete at 100X speed.
            </p>
            <div className="flex flex-wrap justify-center gap-6 pt-4">
              {[
                { metric: "100X", label: "Operational speed" },
                { metric: "24/7", label: "Autonomous execution" },
                { metric: "∞", label: "Scalable agents" },
              ].map((stat) => (
                <div key={stat.label} className="text-center">
                  <p className="text-3xl font-semibold text-accent tabular-nums">{stat.metric}</p>
                  <p className="text-xs text-muted-foreground mt-1">{stat.label}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
