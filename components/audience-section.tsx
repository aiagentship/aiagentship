const AUDIENCES = [
  { name: 'AI-native Companies', benefit: 'Bring knowledge, tasks, tools, and review into one working system. An FDO helps your team define a useful first outcome, remove deployment blockers, and build a workflow people can adopt.' },
  { name: 'AI-Native Agencies', benefit: 'Start with a client report, onboarding task, or research brief. An FDO connects client context, agent responsibilities, and review so the team can reach and verify its first useful result.' },
  { name: 'AI-Native Professional Firms', benefit: 'Carry your methods and sources into research, reports, and dashboards. Define the first valuable result while professionals retain responsibility for evidence, judgment, and client delivery.' },
]
export function AudienceSection() {
  return <section id="audience" className="px-6"><div className="mx-auto max-w-7xl"><div className="max-w-2xl mb-10"><p className="section-eyebrow mb-4">Who it’s for</p><h2>For teams turning expertise into client results.</h2><p className="text-muted-foreground mt-5">For founders and operational teams building human + AI workflows, especially agencies and professional firms. Choose the repeated work that slows delivery today, define a useful first result, and build the system around it.</p></div><div className="grid md:grid-cols-3 gap-4">{AUDIENCES.map(item => <article key={item.name} className="glass-panel glass-interactive p-6"><h3 className="text-xl font-semibold">{item.name}</h3><p className="text-sm text-muted-foreground mt-3">{item.benefit}</p></article>)}</div></div></section>
}
