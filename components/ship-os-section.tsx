import { Brain, MessagesSquare, Workflow, TrendingUp } from "lucide-react"

const MODULES = [
  {
    icon: Brain,
    name: "Brain",
    os: "Knowledge OS",
    tagline: "Your team finds answers in seconds, not hours",
    points: ["Company knowledge base", "Searchable docs & SOPs", "Tribal knowledge captured"],
  },
  {
    icon: MessagesSquare,
    name: "Portal",
    os: "Client OS",
    tagline: "Clients stop asking 'what's the status?'",
    points: ["Client-facing AI portal", "Automated updates & Q&A", "Live status visibility"],
  },
  {
    icon: Workflow,
    name: "Flow",
    os: "Delivery OS",
    tagline: "Delivery runs itself",
    points: ["Project coordination", "Workflow automation", "Blocker surfacing agents"],
  },
  {
    icon: TrendingUp,
    name: "Rev",
    os: "Revenue OS",
    tagline: "Revenue operations on autopilot",
    points: ["Sales pipeline", "Reporting & forecasts", "Automated rev ops"],
  },
]

const STEPS = [
  {
    step: "01",
    title: "Audit & Architect",
    description: "We map your agency's operations, tools, and workflows — then design the AI Agent OS architecture around how you actually work.",
  },
  {
    step: "02",
    title: "Build & Deploy",
    description: "We ship your modules — Brain, Portal, Flow, Rev — wired into your existing stack with production-grade agentic infrastructure.",
  },
  {
    step: "03",
    title: "Operate & Evolve",
    description: "Your OS runs your agency. We continuously optimize agents, expand coverage, and scale the system as you grow.",
  },
]

const WORKFLOW_TIERS = [
  {
    name: "Company OS",
    description: "Your company's brain, encoded for AI agents",
    details: "Knowledge Architecture, AOPs, Decision Trees, and Organizational Memory System for your agents to execute autonomously",
    outcome: "Structured intelligence for agent operations",
  },
  {
    name: "Workspace OS",
    description: "Your operational workspace for humans and AI agents",
    details: "Complete workspace infrastructure with Project Management, Client Portal, Team Collaboration, and integrated Dashboards",
    outcome: "Unified operations center",
  },
  {
    name: "Workflow OS",
    description: "Your agentic operations integrated with agent swarms",
    details: "Agent Swarm Deployment, 100+ integrations, Workflow Automation, and continuous Agent Orchestration",
    outcome: "Autonomous operations at scale",
  },
]

export function ShipOsSection() {
  return (
    <section id="ship-os" className="relative py-24 px-6 border-t border-hairline">
      <div className="mx-auto max-w-7xl flex flex-col gap-16">
        {/* Header */}
        <div className="flex flex-col gap-6 max-w-2xl">
          <p className="text-xs font-mono tracking-widest uppercase text-muted-foreground">
            How We Operate
          </p>
          <h2 className="text-4xl sm:text-6xl font-semibold tracking-tight leading-[1.05] text-balance text-foreground">
            AI Agent OS
          </h2>
          <p className="text-lg text-muted-foreground leading-relaxed text-pretty">
            We operate our entire business using AI Agent OS. Brain handles knowledge. Portal handles clients. Flow automates delivery. Rev runs revenue operations. This is how we run. This is how clients access our services.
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
          <div className="space-y-4">
            {/* Desktop view - horizontal layout */}
            <div className="hidden lg:grid lg:grid-cols-3 gap-4">
              {WORKFLOW_TIERS.map((tier, index) => (
                <div key={tier.name} className="flex flex-col gap-4">
                  <div className="rounded-sm border border-hairline bg-card hover:bg-surface transition-colors p-6 flex flex-col gap-4 h-full">
                    <div className="flex flex-col gap-2">
                      <h4 className="text-lg font-semibold text-foreground">{tier.name}</h4>
                      <p className="text-xs font-mono text-muted-foreground">{tier.description}</p>
                    </div>
                    <p className="text-sm text-muted-foreground leading-relaxed">{tier.details}</p>
                    <div className="pt-3 border-t border-hairline mt-auto">
                      <p className="text-sm text-foreground font-medium">{tier.outcome}</p>
                    </div>
                  </div>
                  
                  {/* Arrow between cards */}
                  {index < WORKFLOW_TIERS.length - 1 && (
                    <div className="flex justify-center -mx-6 px-2">
                      <svg className="w-6 h-6 text-muted-foreground" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 7l5 5m0 0l-5 5m5-5H6" />
                      </svg>
                    </div>
                  )}
                </div>
              ))}
            </div>

            {/* Mobile view - vertical layout */}
            <div className="lg:hidden space-y-4">
              {WORKFLOW_TIERS.map((tier, index) => (
                <div key={tier.name}>
                  <div className="rounded-sm border border-hairline bg-card hover:bg-surface transition-colors p-6 flex flex-col gap-4">
                    <div className="flex flex-col gap-2">
                      <h4 className="text-lg font-semibold text-foreground">{tier.name}</h4>
                      <p className="text-xs font-mono text-muted-foreground">{tier.description}</p>
                    </div>
                    <p className="text-sm text-muted-foreground leading-relaxed">{tier.details}</p>
                    <div className="pt-3 border-t border-hairline">
                      <p className="text-sm text-foreground font-medium">{tier.outcome}</p>
                    </div>
                  </div>
                  
                  {/* Arrow between cards on mobile */}
                  {index < WORKFLOW_TIERS.length - 1 && (
                    <div className="flex justify-center py-2">
                      <svg className="w-6 h-6 text-muted-foreground" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 14l-7 7m0 0l-7-7m7 7V3" />
                      </svg>
                    </div>
                  )}
                </div>
              ))}
            </div>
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
            <h3 className="text-xl font-semibold text-foreground">Ready to ship your AI Agent OS?</h3>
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
