const AUDIENCES = [
  { name: 'AI-native Companies', benefit: 'Give your operational team a shared system for business knowledge, agent tasks, and reviewed outputs. An FDO connects agents to approved tools and turns repeated work into workflows your team can run.' },
  { name: 'AI-Native Agencies', benefit: 'Build agent-ready client delivery, onboarding, research, and reporting. An FDO organizes client context, agent responsibilities, and review paths so delivery has a clear owner.' },
  { name: 'AI-Native Professional Firms', benefit: 'Structure expertise so AI agents can apply your methods to research, reports, and dashboards. An FDO connects the workflow while your professionals review evidence and make decisions.' },
]
export function AudienceSection() {
  return <section id="audience" className="px-6"><div className="mx-auto max-w-7xl"><div className="max-w-2xl mb-10"><p className="section-eyebrow mb-4">Who it’s for</p><h2>For operational teams building AI-native operations.</h2><p className="text-muted-foreground mt-5">The Forward-Deployed Operator builds the systems AI agents work in: company knowledge, instructions, tools, tasks, and review. Founders and operations teams set direction and stay responsible for the results.</p></div><div className="grid md:grid-cols-3 gap-4">{AUDIENCES.map(item => <article key={item.name} className="glass-panel glass-interactive p-6"><h3 className="text-xl font-semibold">{item.name}</h3><p className="text-sm text-muted-foreground mt-3">{item.benefit}</p></article>)}</div></div></section>
}
