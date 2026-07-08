const WORKSPACE_TYPES = [
  {
    name: "Notion Workspaces",
    description: "Fully configured operational environments built inside Notion — databases, dashboards, automations, and AI integrations that transform Notion into an intelligent command center.",
    features: ["Database architecture", "Workflow automation", "AI agent integration", "Template systems"],
  },
  {
    name: "Control Plane Workspaces",
    description: "Centralized operational dashboards that connect all your tools into a unified control interface — real-time visibility, agent orchestration, and cross-platform intelligence.",
    features: ["Multi-tool integration", "Real-time monitoring", "Agent coordination", "Decision routing"],
  },
  {
    name: "Custom Workspaces",
    description: "Bespoke operational environments designed from the ground up for your specific workflows — proprietary interfaces, custom agent tooling, and infrastructure tailored to your operations.",
    features: ["Custom architecture", "Proprietary tooling", "White-label options", "Full ownership"],
  },
]

const PARTNER_PRINCIPLES = [
  {
    title: "You Get the Blueprint",
    description: "I share exactly how I built my AI-Native Company. Same architecture, same agent structure, same integration patterns. You're building from a proven template.",
  },
  {
    title: "Agent Operators, Not Replacements",
    description: "Your team becomes agent operators—coordinating AI agents, making judgment calls, handling relationships. Agents handle the operations.",
  },
  {
    title: "Proof Over Promise",
    description: "I don't consult on theory. I built this for myself first. Everything I recommend, I've tested and validated in my own company.",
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
                AI Operations Architect
              </h2>
            </div>
            <p className="text-base text-muted-foreground leading-relaxed text-pretty">
              I run AI Agentship as a one-person company. Zero full-time employees. Just AI departments handling sales, support, operations, and delivery. I'm not selling you a theory—I'm living proof that <span className="text-foreground font-medium">AI-Native Companies actually work</span>.
            </p>
            <p className="text-base text-muted-foreground leading-relaxed text-pretty">
              Now I help founders like you build the same. Small teams of agent operators working alongside AI agents. No massive hiring. No headcount chaos. Just AI departments scaled to your business. That's how modern companies win.
            </p>
            <div className="flex flex-wrap gap-3 mt-2">
              {["Workspace Architecture", "Agent Infrastructure", "Operational Design", "AI Integration"].map((tag) => (
                <span
                  key={tag}
                  className="text-xs font-mono text-foreground/60 border border-hairline rounded-sm px-3 py-1.5 bg-card"
                >
                  {tag}
                </span>
              ))}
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
                    <p className="text-sm font-semibold text-foreground">{principle.title}</p>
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
              Workspace Types
            </h3>
            <p className="text-sm text-muted-foreground max-w-2xl">
              Every organization has different operational needs. We build three types of agentic workspaces — each optimized for different contexts, budgets, and ownership models.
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
                    <h4 className="text-sm font-semibold text-foreground">{ws.name}</h4>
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
              Our Core Belief
            </p>
            <h3 className="text-2xl sm:text-3xl font-semibold tracking-tight text-foreground text-balance">
              Rule-Based Work Belongs to Agents
            </h3>
            <p className="text-base text-muted-foreground leading-relaxed text-pretty">
              Every department has repetitive, rule-based workflows. People operations. Sales operations. Finance. Engineering. Customer success. Most of these are perfect for AI agents—scalable, consistent, 24/7. We build agentic operations so people focus on strategy, creativity, and relationships. Agents handle the ops.
            </p>
            <div className="flex flex-wrap justify-center gap-6 pt-4">
              {[
                { metric: "10x", label: "Faster decision routing" },
                { metric: "24/7", label: "Operational coverage" },
                { metric: "∞", label: "Scalable coordination" },
              ].map((stat) => (
                <div key={stat.label} className="text-center">
                  <p className="text-3xl font-semibold text-foreground tabular-nums">{stat.metric}</p>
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
