const TRUST = [
  { title: 'Sourced', description: 'Keep source references and dates with the evidence in each brief.' },
  { title: 'Reviewable', description: 'Your team decides which findings are appropriate for client or internal use.' },
  { title: 'Scoped to your firm', description: 'Document source ownership, access requirements, and permissions for the agreed workflow.' },
]
export function EcosystemSection() {
  return <section id="infrastructure" className="px-6"><div className="mx-auto max-w-7xl"><div className="max-w-2xl mb-10"><p className="section-eyebrow mb-4">Research quality</p><h2>Sourced. Reviewable. Scoped to your firm.</h2><p className="text-muted-foreground mt-5">Source references, clear ownership, and documented review requirements help teams understand how each agreed research workflow is set up.</p></div><div className="grid md:grid-cols-3 gap-4">{TRUST.map(item => <article key={item.title} className="glass-panel glass-interactive p-6"><h3 className="text-xl font-semibold">{item.title}</h3><p className="text-sm text-muted-foreground mt-3">{item.description}</p></article>)}</div><div className="glass-inset p-6 mt-8"><p className="font-semibold">Document how the system is maintained.</p><p className="text-sm text-muted-foreground mt-3">Record who owns source access, research methods, and workflow updates so your team knows how to keep the system current.</p></div></div></section>
}
