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
    benefit: "Agentic revenue operations - qualify leads, close deals 24/7"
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
    benefit: "Agentic accounting - agents handle data entry, reconciliation, analysis"
  },
  {
    name: "People Ops",
    icon: "👥",
    workflows: ["Recruitment automation", "Onboarding agents", "Compliance workflows"],
    benefit: "Agentic HR - agents handle hiring, learning, payroll coordination"
  },
  {
    name: "Agent Ops",
    icon: "🤖",
    workflows: ["Agent swarm orchestration", "Performance monitoring", "Workflow optimization"],
    benefit: "Monitor and optimize your entire agent infrastructure"
  },
]

export function DepartmentsSection() {
  return <section id="departments" className="px-6">
    <div className="mx-auto max-w-7xl">
      <div className="max-w-2xl mb-12">
        <p className="section-eyebrow mb-4">Use cases</p>
        <h2>Intelligent Systems across your firm</h2>
        <p className="mt-5 text-muted-foreground">Connect company knowledge, data, and tools to the work each team does. Research, reporting, and decision support, with human review where it matters.</p>
      </div>
      <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-3 sm:gap-4">
        {DEPARTMENTS.map(dept => <article key={dept.name} className="glass-panel glass-interactive p-4 sm:p-6 flex flex-col gap-4">
          <span className="text-2xl" aria-hidden="true">{dept.icon}</span>
          <h3 className="text-base font-semibold">{dept.name}</h3>
          <ul className="space-y-2 text-xs sm:text-sm text-muted-foreground leading-relaxed">
            {dept.workflows.map(workflow => <li key={workflow}>{workflow}</li>)}
          </ul>
          <p className="text-xs text-muted-foreground border-t border-hairline pt-4 mt-auto">{dept.benefit}</p>
        </article>)}
      </div>
    </div>
  </section>
}
