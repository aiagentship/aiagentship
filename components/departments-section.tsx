const DEPARTMENTS = [
  [
    "Leadership",
    "Executive dashboards and sourced briefings for the decisions partners review."
  ],
  [
    "Product",
    "Agents organize feedback and research into briefs for the product team."
  ],
  [
    "Engineering",
    "Technical context, issue triage, and delivery reporting for human review."
  ],
  [
    "Design",
    "Agents prepare research summaries and retrieve the standards behind design work."
  ],
  [
    "Marketing",
    "Market research, campaign reports, and reusable content briefs."
  ],
  [
    "Sales",
    "Agents prepare account research and pipeline updates for sellers to review."
  ],
  [
    "Customer Success",
    "Client context, onboarding preparation, and delivery reports."
  ],
  [
    "Support",
    "Agents find approved guidance, draft responses, and route exceptions."
  ],
  [
    "Operations",
    "Processes, owners, and action logs for repeated operational work."
  ],
  [
    "Finance",
    "Agents prepare figures and reports with sources for the finance team to check."
  ],
  [
    "Human Team",
    "People processes, onboarding guidance, and clear human responsibilities."
  ],
  [
    "Agent Team",
    "Agent roles, reusable skills, permissions, evaluations, and review queues."
  ]
]
export function DepartmentsSection() {
  return <section id="departments" className="px-6"><div className="mx-auto max-w-7xl"><div className="max-w-2xl mb-10"><p className="section-eyebrow mb-4">AI-native operations</p><h2>Bring AI agents into your systems.</h2><p className="text-muted-foreground mt-5">Build each function for AI agents to work in, with structured knowledge, defined tasks, approved tools, and review queues. Your Forward-Deployed Operator connects these pieces into AI-native operations. Start with one workflow and extend the system across the business.</p></div><div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">{DEPARTMENTS.map(([name, description], index) => <article key={name} className="glass-panel glass-interactive p-4 sm:p-6"><span className="text-xs font-mono text-muted-foreground">{String(index + 1).padStart(2, '0')}</span><h3 className="text-base font-semibold mt-3">{name}</h3><p className="text-sm text-muted-foreground mt-3">{description}</p></article>)}</div></div></section>
}
