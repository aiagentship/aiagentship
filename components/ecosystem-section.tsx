const CONTROLS = [
  { title: 'Approved sources', description: 'Define which documents, data, and external sources a workflow can use. Keep the source context available for review.' },
  { title: 'Purposeful access', description: 'Connect tools through APIs and MCP where appropriate. Match permissions and approval requirements to the actions involved.' },
  { title: 'Evaluation and oversight', description: 'Test representative tasks, inspect failures, and decide which work needs a person’s approval before it moves forward.' },
]
export function EcosystemSection() {
  return <section id="infrastructure" className="px-6">
    <div className="mx-auto max-w-7xl">
      <div className="max-w-2xl mb-12"><p className="section-eyebrow mb-4">Built for responsible use</p><h2>Confidence comes from how the work is controlled.</h2><p className="text-muted-foreground mt-5">Professional work needs more than a capable model. We design the source context, tool access, and review process around the demands of the workflow.</p></div>
      <div className="grid md:grid-cols-3 gap-4">{CONTROLS.map(item => <article key={item.title} className="glass-panel glass-interactive p-6"><h3 className="text-lg font-semibold">{item.title}</h3><p className="text-sm text-muted-foreground mt-3">{item.description}</p></article>)}</div>
      <div className="glass-inset p-6 mt-8"><p className="text-sm font-semibold">Designed to evolve with your firm.</p><p className="text-sm text-muted-foreground mt-2">Your knowledge and working standards remain central as tools and models change. Updates are evaluated against the workflow before wider adoption.</p></div>
    </div>
  </section>
}
