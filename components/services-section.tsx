const SERVICES = [
  {
    title: "AI Worker Build",
    description: "A tightly scoped first worker designed around one workflow, one model environment, and the business context it needs to execute reliably.",
    outcomes: ["Workflow definition", "Company context setup", "Working worker handoff"],
    category: "Core offer",
  },
  {
    title: "Conversational Operational Interfaces",
    description: "Natural language layers over your business operations — query, act, and route without leaving the conversation.",
    outcomes: ["Eliminate status meetings", "Instant operational queries", "Agent-driven escalation"],
    category: "Interface",
  },
  {
    title: "Custom AI Worker Systems",
    description: "Extend the first worker with the company brain, designed tools, reusable skills, workflow orchestration, and human approval where it matters.",
    outcomes: ["MCP tool integrations", "Reusable skills", "Approval and escalation"],
    category: "Custom build",
  },
  {
    title: "Harness Engineering Services",
    description: "Developer environments configured for agentic workflows, durable execution, evaluations, tool use, and MCP systems.",
    outcomes: ["Agentic IDE setup", "MCP infrastructure", "Agent tooling libraries"],
    category: "Dev Environment",
  },
  {
    title: "Harness Setup",
    description: "Configure the instructions, skills, MCP tools, routing logic, approvals, and observability that let a model operate at its actual ceiling.",
    outcomes: ["Decision-rights mapping", "Work allocation", "Escalation design"],
    category: "Workflow",
  },
  {
    title: "AI Knowledge & SOP Infrastructure",
    description: "Living operational knowledge bases that AI agents actively maintain, surface, and enforce across your team.",
    outcomes: ["Always-current SOPs", "AI-assisted onboarding", "Knowledge retrieval agents"],
    category: "Knowledge",
  },
  {
    title: "AI-Enabled Work Allocation Systems",
    description: "Intelligent project coordination that tracks, routes, and escalates delivery milestones via AI agents.",
    outcomes: ["Automated status tracking", "Blocker surface agents", "Client update automation"],
    category: "Delivery",
  },
  {
    title: "MCP Tooling & Agent Infrastructure",
    description: "Low-level infrastructure for AI agent communication, context sharing, and tool access.",
    outcomes: ["Production-grade MCP servers", "ACP coordination layers", "Custom API bridges"],
    category: "Infrastructure",
  },
  {
    title: "Operational AI Command Centers",
    description: "Centralized dashboards that surface operational intelligence across every workflow, team, and system.",
    outcomes: ["Cross-tool visibility", "AI alert systems", "Executive operational layer"],
    category: "Command Center",
  },
  {
    title: "AI Workflow Automation",
    description: "Replace manual operational work with AI-driven automation that learns and adapts over time.",
    outcomes: ["Eliminate manual handoffs", "Adaptive workflow logic", "Time-to-execution reduction"],
    category: "Automation",
  },
  {
    title: "Harness Audit & Roadmap",
    description: "Find the gaps keeping your agents at 20%: missing context, weak tool access, brittle prompts, unclear feedback, and model-specific dependencies.",
    outcomes: ["Organization assessment", "AI operating model", "Transformation roadmap"],
    category: "Consulting",
  },
  {
    title: "AI Memory & Context Systems",
    description: "Persistent memory infrastructure that gives AI agents long-term context about your business, team, and operations.",
    outcomes: ["Cross-session memory", "Team knowledge persistence", "Contextual agent intelligence"],
    category: "Memory",
  },
]

export function ServicesSection() {
  return (
    <section id="services" className="relative py-24 px-6 border-t border-hairline">
      <div className="mx-auto max-w-7xl flex flex-col gap-12">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-6">
          <div className="max-w-2xl">
            <p className="text-xs font-mono tracking-widest uppercase text-accent mb-4 font-semibold">
What We Build
            </p>
            <h2 className="text-4xl sm:text-5xl font-semibold tracking-tight leading-[1.1] text-balance text-foreground">
              Your first AI worker, built around your workflow
            </h2>
          </div>
          <a
            href="https://agent.jotform.com/019e120506a47a1491cf35b365634d500074/voice?embedMode=popup"
            target="_blank"
            rel="noopener noreferrer"
            className="flex-shrink-0 flex items-center gap-2 border border-hairline rounded-sm px-5 py-2.5 text-sm font-medium text-foreground/80 hover:text-foreground hover:border-foreground/40 transition-colors"
          >
What AI worker would you like to ship first?
          </a>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-px bg-hairline rounded-sm overflow-hidden">
          {SERVICES.map((service, i) => (
            <div
              key={i}
              className="bg-background hover:bg-surface transition-colors p-6 flex flex-col gap-4 group"
            >
              <div className="flex items-start justify-between gap-3">
                <h3 className="text-sm font-semibold text-foreground leading-snug">{service.title}</h3>
                <span className="text-xs font-mono text-muted-foreground border border-hairline rounded-[2px] px-1.5 py-0.5 flex-shrink-0 group-hover:border-foreground/20 transition-colors">
                  {service.category}
                </span>
              </div>

              <p className="text-xs text-muted-foreground leading-relaxed">{service.description}</p>

              <div className="mt-auto flex flex-col gap-1.5 pt-3 border-t border-hairline">
                {service.outcomes.map((outcome, j) => (
                  <div key={j} className="flex items-center gap-2">
                    <div className="w-1 h-1 rounded-full bg-foreground/30 flex-shrink-0" />
                    <span className="text-xs text-muted-foreground">{outcome}</span>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
