const DEPARTMENTS = [
  {
    "name": "Leadership",
    "icon": "👔",
    "workflows": [
      "Executive briefings",
      "Board report preparation",
      "Decision dashboards"
    ],
    "benefit": "Bring sources and operating context into leadership decisions."
  },
  {
    "name": "Product",
    "icon": "📦",
    "workflows": [
      "Customer feedback synthesis",
      "Feature research",
      "Roadmap briefings"
    ],
    "benefit": "Turn scattered feedback into material your team can evaluate."
  },
  {
    "name": "Engineering",
    "icon": "⚙️",
    "workflows": [
      "Technical knowledge retrieval",
      "Issue triage support",
      "Release reporting"
    ],
    "benefit": "Keep technical context available across projects."
  },
  {
    "name": "Design",
    "icon": "🎨",
    "workflows": [
      "Research synthesis",
      "Design feedback summaries",
      "Standards retrieval"
    ],
    "benefit": "Carry customer insight and design standards into the workflow."
  },
  {
    "name": "Marketing",
    "icon": "📣",
    "workflows": [
      "Market research",
      "Campaign reporting",
      "Content brief preparation"
    ],
    "benefit": "Make research and reporting methods reusable."
  },
  {
    "name": "Sales",
    "icon": "💰",
    "workflows": [
      "Account research",
      "Opportunity briefings",
      "Pipeline reporting"
    ],
    "benefit": "Help sellers prepare with relevant company and account context."
  },
  {
    "name": "Client Success",
    "icon": "🤝",
    "workflows": [
      "Client account summaries",
      "Onboarding preparation",
      "Delivery reviews"
    ],
    "benefit": "Keep client history and delivery standards in view."
  },
  {
    "name": "Support",
    "icon": "🛠️",
    "workflows": [
      "Knowledge retrieval",
      "Response drafting",
      "Escalation routing"
    ],
    "benefit": "Use approved guidance and clear escalation paths."
  },
  {
    "name": "Operations",
    "icon": "📊",
    "workflows": [
      "Process documentation",
      "Vendor research",
      "Exception reporting"
    ],
    "benefit": "Make procedures, owners, and exceptions easier to find."
  },
  {
    "name": "Finance",
    "icon": "💳",
    "workflows": [
      "Management report preparation",
      "Document extraction",
      "Reconciliation support"
    ],
    "benefit": "Prepare information for review by the responsible finance team."
  },
  {
    "name": "People Ops",
    "icon": "👥",
    "workflows": [
      "Policy retrieval",
      "Onboarding guidance",
      "Internal reporting"
    ],
    "benefit": "Make approved people processes easier to follow."
  },
  {
    "name": "Agent Ops",
    "icon": "🤖",
    "workflows": [
      "Workflow evaluation",
      "Review queue monitoring",
      "Context maintenance"
    ],
    "benefit": "Keep AI workflows aligned with your sources and standards."
  }
]

export function DepartmentsSection() {
  return <section id="departments" className="px-6">
    <div className="mx-auto max-w-7xl">
      <div className="max-w-2xl mb-12">
        <p className="section-eyebrow mb-4">Use cases</p>
        <h2>Start with the work worth repeating.</h2>
        <p className="mt-5 text-muted-foreground">Examples of where company knowledge can support better preparation and review. Choose one workflow before expanding across the firm.</p>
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
