const SKILLS = [
  ['Understand the work', 'Map the task, its inputs, its owner, and the output people need.'],
  ['Prepare the knowledge', 'Organize documents, methods, and examples into usable context.'],
  ['Configure the workflow', 'Give agents defined instructions, tools, and approval boundaries.'],
  ['Test the results', 'Check completeness, accuracy, missing inputs, failures, and operating cost.'],
  ['Help people use it', 'Document the process, train its owner, and improve it through feedback.'],
]
export function OperatorSection() {
  return <section id="operator" className="px-6"><div className="mx-auto max-w-7xl space-y-10">
    <div className="grid lg:grid-cols-2 gap-8 items-start"><div><p className="section-eyebrow mb-4">Forward-deployed operation</p><h2>Become the Forward-Deployed Operator behind AI-native operations.</h2><p className="text-muted-foreground mt-5">Useful implementation starts with understanding the business: what needs doing, where the information lives, and who checks the result. Learn to bring those pieces together around a real workflow.</p></div><article className="glass-panel p-6 sm:p-8"><h3 className="text-xl font-semibold">What is a Forward-Deployed Operator?</h3><p className="text-muted-foreground mt-4">The person who builds and runs AI-native operations alongside the business. An FDO designs workspaces and workflows for AI agents, connects approved tools, and helps the operational team review results and improve the system.</p><p className="text-sm text-muted-foreground mt-4">It combines business understanding, hands-on implementation, and responsibility for how the system performs.</p></article></div>
    <div><h3 className="text-2xl font-semibold mb-6">Build the skills behind implementation.</h3><div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">{SKILLS.map(([title, detail], i) => <article key={title} className="glass-inset p-6"><p className="section-eyebrow mb-3">0{i + 1}</p><h4 className="text-lg font-semibold">{title}</h4><p className="text-sm text-muted-foreground mt-3">{detail}</p></article>)}</div></div>
  </div></section>
}
