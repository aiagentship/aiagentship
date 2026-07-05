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

const TIERS = [
  {
    name: "Company OS",
    builds: "We build Brain OS",
    description: "We equip your AI Agents with the skills, knowledge, and prompts they need to operate your business. Your agents become intelligent, contextual, and autonomous. This is the foundation—giving your agents the brain and operational intelligence to handle rule-based work at scale.",
    outcome: "Your team finds answers in seconds",
    modules: ["Brain"],
    level: "Entry-level tier",
    featured: false,
  },
  {
    name: "Client OS",
    builds: "We build Portal OS",
    description: "We provide your clients access to a dedicated portal with AI Agents managing their projects. Agents handle project coordination, answer questions, deliver status updates, and manage deliverables. Your clients have full visibility into their work while our agents manage execution. It's white-glove service, powered by AI.",
    outcome: "Clients stop asking 'what's the status?'",
    modules: ["Brain", "Portal"],
    level: "Mid-tier",
    featured: true,
  },
  {
    name: "Productized OS",
    builds: "We build all modules",
    description: "We design and build complete agentic operating systems scaled to your pricing tier. This is both digital products—software systems, dashboards, workflows—and technology integration services. We integrate your entire tech stack, automate cross-department operations, and turn your business into an agentic organization. This is productized: repeatable, scalable, measurable.",
    outcome: "The complete agentic system that runs your business",
    modules: ["Brain", "Portal", "Flow", "Rev"],
    level: "Full suite",
    featured: false,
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

        {/* Service access tiers */}
        <div className="flex flex-col gap-8">
          <div className="max-w-2xl">
            <p className="text-xs font-mono tracking-widest uppercase text-muted-foreground mb-3">How clients access our services</p>
            <h3 className="text-2xl sm:text-3xl font-semibold tracking-tight text-foreground text-balance">
              Productized Business Model
            </h3>
          </div>
          <div className="grid md:grid-cols-3 gap-4">
            {TIERS.map((tier) => (
              <div
                key={tier.name}
                className={`rounded-sm border flex flex-col gap-5 p-6 transition-colors ${
                  tier.featured
                    ? "border-foreground/40 bg-surface"
                    : "border-hairline bg-card hover:bg-surface"
                }`}
              >
                <div className="flex items-center justify-between">
                  <span className="text-xs font-mono uppercase tracking-wider text-muted-foreground">{tier.level}</span>
                  {tier.featured && (
                    <span className="text-xs font-mono text-foreground border border-foreground/40 rounded-[2px] px-1.5 py-0.5">
                      Popular
                    </span>
                  )}
                </div>
                <div className="flex flex-col gap-1">
                  <h4 className="text-xl font-semibold text-foreground">{tier.name}</h4>
                  <p className="text-xs font-mono text-muted-foreground">{tier.builds}</p>
                </div>
                <p className="text-sm text-muted-foreground leading-relaxed">{tier.description}</p>

                <div className="flex flex-wrap gap-1.5">
                  {tier.modules.map((m) => (
                    <span
                      key={m}
                      className="text-xs font-mono text-foreground/70 bg-background border border-hairline rounded-[2px] px-2 py-0.5"
                    >
                      {m}
                    </span>
                  ))}
                </div>

                <div className="mt-auto pt-4 border-t border-hairline">
                  <p className="text-sm text-foreground font-medium leading-snug">{tier.outcome}</p>
                </div>
              </div>
            ))}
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
            className="flex-shrink-0 inline-flex items-center gap-2 bg-foreground text-background rounded-sm px-6 py-3 text-sm font-medium hover:opacity-90 transition-opacity"
          >
            Chat with AI Agent
          </a>
        </div>
      </div>
    </section>
  )
}
