'use client'

const DEPARTMENTS = [
  {
    name: "Leadership",
    icon: "👔",
    workflows: ["Strategic decision support", "Board reporting automation", "Executive dashboards"],
    benefit: "Real-time operational intelligence across all departments"
  },
  {
    name: "Product",
    icon: "📦",
    workflows: ["Feature request processing", "Product roadmap automation", "Release coordination"],
    benefit: "Agents handle triage, prioritization, and cross-team coordination"
  },
  {
    name: "Engineering",
    icon: "⚙️",
    workflows: ["Ticket routing & assignment", "Code review automation", "Deployment workflows"],
    benefit: "CI/CD orchestration and intelligent task distribution"
  },
  {
    name: "Design",
    icon: "🎨",
    workflows: ["Design feedback collection", "Asset management", "Design system maintenance"],
    benefit: "Automated design reviews and component documentation"
  },
  {
    name: "Marketing",
    icon: "📣",
    workflows: ["Campaign automation", "Lead nurturing sequences", "Content calendar management"],
    benefit: "Agentic landing pages + automated customer engagement"
  },
  {
    name: "Sales",
    icon: "💰",
    workflows: ["Lead qualification agents", "Deal pipeline automation", "Sales forecasting"],
    benefit: "Agentic revenue operations—qualify leads, close deals 24/7"
  },
  {
    name: "Customer Success",
    icon: "🤝",
    workflows: ["Customer onboarding agents", "Health score automation", "Churn prevention workflows"],
    benefit: "Proactive customer intelligence and automated support"
  },
  {
    name: "Support",
    icon: "🛠️",
    workflows: ["Ticket routing intelligence", "FAQ automation", "Escalation workflows"],
    benefit: "AI agents as first responders, intelligent escalation"
  },
  {
    name: "Operations",
    icon: "📊",
    workflows: ["Process optimization", "Vendor management", "Compliance tracking"],
    benefit: "Agents automate operational procedures and rule-based tasks"
  },
  {
    name: "Finance",
    icon: "💳",
    workflows: ["Invoice processing", "Expense automation", "Financial reporting"],
    benefit: "Agentic accounting—agents handle data entry, reconciliation, analysis"
  },
  {
    name: "People Ops",
    icon: "👥",
    workflows: ["Recruitment automation", "Onboarding agents", "Compliance workflows"],
    benefit: "Agentic HR—agents handle hiring, learning, payroll coordination"
  },
]

export function DepartmentsSection() {
  return (
    <section id="departments" className="py-16 sm:py-20 lg:py-24 border-t border-hairline">
      <div className="container mx-auto max-w-7xl px-6">
        {/* Header */}
        <div className="max-w-2xl mb-16 text-center mx-auto">
          <p className="text-xs font-mono tracking-widest uppercase text-muted-foreground mb-4">
            Departments
          </p>
          <h2 className="text-4xl sm:text-5xl font-semibold tracking-tight leading-[1.1] text-balance text-foreground">
            Agentic Operations for Every Department
          </h2>
          <p className="mt-4 text-base text-muted-foreground leading-relaxed text-pretty">
            Every department has rule-based, repetitive workflows. Every department benefits from agentic operations. We build agents for 11 core organizational functions.
          </p>
        </div>

        {/* Departments Grid */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4 mb-12">
          {DEPARTMENTS.map((dept, i) => (
            <div
              key={i}
              className="border border-hairline rounded-sm bg-card hover:bg-surface transition-colors p-5 flex flex-col gap-4"
            >
              <div className="flex items-start gap-3">
                <span className="text-2xl">{dept.icon}</span>
                <div className="flex-1">
                  <h3 className="text-sm font-semibold text-foreground">{dept.name}</h3>
                </div>
              </div>

              <div className="flex flex-col gap-2 flex-1">
                <p className="text-xs text-muted-foreground font-mono tracking-widest uppercase">
                  Agentic Workflows
                </p>
                <ul className="flex flex-col gap-1.5">
                  {dept.workflows.map((workflow, j) => (
                    <li key={j} className="text-xs text-muted-foreground leading-relaxed">
                      • {workflow}
                    </li>
                  ))}
                </ul>
              </div>

              <div className="border-t border-hairline pt-3">
                <p className="text-xs text-foreground/70 leading-relaxed italic">
                  {dept.benefit}
                </p>
              </div>
            </div>
          ))}
        </div>

        {/* Tree Diagram */}
        <div className="mt-16 border border-hairline rounded-sm bg-card p-8">
          <p className="text-xs font-mono tracking-widest uppercase text-muted-foreground mb-6">
            Organizational Structure — AI Native
          </p>
          <div className="font-mono text-sm text-foreground/70 space-y-2 whitespace-pre-wrap break-words">
            <div>
              <span className="text-foreground font-semibold">AI Native Organization</span>
            </div>
            <div className="ml-4">
              <div>├── Leadership (Strategic Decisions)</div>
              <div>├── Product (Feature Management)</div>
              <div>├── Engineering (Code + Deployment)</div>
              <div>├── Design (Component Systems)</div>
              <div>├── Marketing (Campaign Automation)</div>
              <div>├── Sales (Revenue Operations)</div>
              <div>├── Customer Success (Retention)</div>
              <div>├── Support (Ticket Intelligence)</div>
              <div>├── Operations (Process Automation)</div>
              <div>├── Finance (Accounting Automation)</div>
              <div>└── People (HR Automation)</div>
            </div>
            <div className="mt-4 pt-4 border-t border-foreground/10">
              <div className="text-xs text-muted-foreground">
                All departments integrated. All workflows agentic. All people are agent operators.
              </div>
            </div>
          </div>
        </div>

        {/* Bottom CTA */}
        <div className="mt-12 text-center">
          <p className="text-sm text-muted-foreground mb-6">
            Start with one department. Scale to the entire organization.
          </p>
          <a
            href="https://whop.com/joined/ai-agentship-com/"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 px-6 py-2.5 bg-accent text-accent-foreground rounded-sm text-sm font-semibold hover:bg-accent/90 transition-colors"
          >
            Book Operational Audit
          </a>
        </div>
      </div>
    </section>
  )
}
