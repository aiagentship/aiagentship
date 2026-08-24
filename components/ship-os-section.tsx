import { Brain, MessagesSquare, Workflow, TrendingUp } from "lucide-react"

const MODULES = [
  {
    icon: Brain,
    name: "Brain",
    os: "Knowledge OS",
    tagline: "Agents read from structured knowledge before they act",
    points: ["agent rules & business rules", "Decision trees & logic", "Grounding layer"],
  },
  {
    icon: MessagesSquare,
    name: "Portal",
    os: "Visibility Layer",
    tagline: "Full visibility into what agents know and do",
    points: ["Agent decision logs", "Audit trails & compliance", "Real-time monitoring"],
  },
  {
    icon: Workflow,
    name: "Flow",
    os: "AgentOps Integration",
    tagline: "Orchestrate agents reliably across tools",
    points: ["Tool integration", "Workflow automation", "Grounded execution"],
  },
  {
    icon: TrendingUp,
    name: "Rev",
    os: "Specialized Systems",
    tagline: "Custom knowledge systems for complex operations",
    points: ["Domain-specific schemas", "Advanced retrieval", "Multi-agent coordination"],
  },
]

const STEPS = [
  {
    step: "01",
    title: "Audit & Structure",
    description: "We map your operations and rules — then structure them into a Knowledge System that governs how your agents operate reliably.",
  },
  {
    step: "02",
    title: "Build & Connect",
    description: "We deploy the Knowledge System into your agent infrastructure — wired into your tools with production-grade grounding and governance.",
  },
  {
    step: "03",
    title: "Operate & Optimize",
    description: "Your agents run on the Knowledge System. We continuously optimize coverage, expand tool access, and evolve the system as you scale.",
  },
]

const WORKFLOW_TIERS = [
  {
    name: "Knowledge Layer",
    description: "agent rules and business rules grounding your agents",
    details: "Structured Knowledge Architecture, Decision Trees, Business Rules, and Organizational Memory that agents read before acting",
    outcome: "Grounded, rule-based agent operations",
  },
  {
    name: "AgentOps Integration Layer",
    description: "The layer between agents and your tools",
    details: "Governance layer managing what agents can access and do, with audit trails and compliance logging across all integrations",
    outcome: "Controlled, auditable agent execution",
  },
  {
    name: "Custom Systems",
    description: "Specialized knowledge infrastructure for your domain",
    details: "Proprietary schemas, advanced retrieval, multi-agent coordination, and white-label customization built for your operations",
    outcome: "Autonomous operations at machine scale",
  },
]

export function ShipOsSection() {
  return (
    <section id="ship-os" className="relative py-24 px-6 border-t border-hairline">
      <div className="mx-auto max-w-7xl flex flex-col gap-16">
        {/* Header */}
        <div className="flex flex-col gap-6 max-w-2xl">
          <p className="text-xs font-mono tracking-widest uppercase text-accent font-semibold">
            How We Build Your Orchestration System
          </p>
          <h2 className="text-4xl sm:text-6xl font-semibold tracking-tight leading-[1.05] text-balance text-foreground">
            Training Your Agents on How You Work
          </h2>
          <p className="text-lg text-muted-foreground leading-relaxed text-pretty">
            We build knowledge systems for our own operations—and we build them directly into your agent infrastructure to train your agents how to execute reliably. Brain teaches agents your rules and workflows. Portal ensures you see what they're doing. Flow automates reliable operations. Rev trains revenue agents to work your way. This is how we operate. This is how your agents execute without hallucinations.
          </p>
        </div>

        {/* 4 Module cards */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-px bg-hairline rounded-sm overflow-hidden">
          {MODULES.map((mod) => {
            const Icon = mod.icon
            return (
              <div key={mod.name} className="bg-background hover:bg-surface transition-colors p-6 flex flex-col gap-4 group">
                <div className="flex items-center justify-between">
                  <div className="w-10 h-10 border border-hairline rounded-sm flex items-center justify-center group-hover:border-foreground/40 transition-colors">
                    <Icon className="w-5 h-5 text-foreground" strokeWidth={1.5} />
                  </div>
                  <span className="text-xs font-mono text-muted-foreground border border-hairline rounded-[2px] px-1.5 py-0.5">
                    {mod.os}
                  </span>
                </div>
                <div>
                  <h3 className="text-lg font-semibold text-foreground">{mod.name}</h3>
                  <p className="text-xs text-muted-foreground mt-1 leading-relaxed">{mod.tagline}</p>
                </div>
                <div className="mt-auto flex flex-col gap-1.5 pt-3 border-t border-hairline">
                  {mod.points.map((p) => (
                    <div key={p} className="flex items-center gap-2">
                      <div className="w-1 h-1 rounded-full bg-foreground/30 flex-shrink-0" />
                      <span className="text-xs text-muted-foreground">{p}</span>
                    </div>
                  ))}
                </div>
              </div>
            )
          })}
        </div>

        {/* How it works */}
        <div className="flex flex-col gap-8">
          <div className="max-w-2xl">
            <p className="text-xs font-mono tracking-widest uppercase text-muted-foreground mb-3">How it works</p>
            <h3 className="text-2xl sm:text-3xl font-semibold tracking-tight text-foreground text-balance">
              From operational chaos to a system that ships itself
            </h3>
          </div>
          <div className="grid md:grid-cols-3 gap-px bg-hairline rounded-sm overflow-hidden">
            {STEPS.map((s) => (
              <div key={s.step} className="bg-background p-6 flex flex-col gap-3">
                <span className="text-3xl font-mono font-semibold text-foreground/20 tabular-nums">{s.step}</span>
                <h4 className="text-base font-semibold text-foreground">{s.title}</h4>
                <p className="text-xs text-muted-foreground leading-relaxed">{s.description}</p>
              </div>
            ))}
          </div>
        </div>

        {/* Service access tiers - Workflow */}
        <div className="flex flex-col gap-8">
          <div className="max-w-2xl">
            <p className="text-xs font-mono tracking-widest uppercase text-muted-foreground mb-3">How clients access our services</p>
            <h3 className="text-2xl sm:text-3xl font-semibold tracking-tight text-foreground text-balance">
              Productized Business Model
            </h3>
          </div>
          
          {/* Workflow diagram */}
          <div className="grid md:grid-cols-3 gap-4">
            {WORKFLOW_TIERS.map((tier) => (
              <div key={tier.name} className="rounded-sm border border-hairline bg-card hover:bg-surface transition-colors p-6 flex flex-col gap-4">
                <div className="flex flex-col gap-2">
                  <h4 className="text-lg font-semibold text-accent">{tier.name}</h4>
                  <p className="text-xs font-mono text-muted-foreground">{tier.description}</p>
                </div>
                <p className="text-sm text-muted-foreground leading-relaxed">{tier.details}</p>
                <div className="pt-3 border-t border-hairline mt-auto">
                  <p className="text-sm text-accent font-medium">{tier.outcome}</p>
                </div>
              </div>
            ))}
          </div>

          {/* Footer description */}
          <div className="border-t border-hairline pt-6">
            <p className="text-sm text-muted-foreground leading-relaxed">
              Stack these three foundational layers to build your complete AI-Native company. <span className="text-foreground font-medium">Company OS</span> encodes your operational knowledge. <span className="text-foreground font-medium">Workspace OS</span> creates your operations center. <span className="text-foreground font-medium">Workflow OS</span> orchestrates your agent swarms at scale.
            </p>
          </div>
        </div>

        {/* CTA */}
        <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-6 border border-hairline rounded-sm bg-card p-8">
          <div className="max-w-xl">
                <h3 className="text-xl font-semibold text-foreground">Ready to build Knowledge Systems into your agents?</h3>
            <p className="text-sm text-muted-foreground mt-1 leading-relaxed">
              Talk to our AI agent about which modules your agency needs first.
            </p>
          </div>
          <a
            href="https://chat.aiagentship.com"
            target="_blank"
            rel="noopener noreferrer"
            className="flex-shrink-0 inline-flex items-center gap-2 bg-accent text-accent-foreground rounded-sm px-6 py-3 text-sm font-medium hover:opacity-90 transition-opacity"
          >
            Chat with AI Agent
          </a>
        </div>
      </div>
    </section>
  )
}
