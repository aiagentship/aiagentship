const AUDIENCES = [
  { name: 'Consultancies and advisory firms', benefit: 'Turn repeated market, account, and strategy questions into briefs with source trails and a clear partner review path.' },
  { name: 'Agencies and research teams', benefit: 'Give client teams a consistent way to gather evidence, compare findings, and prepare drafts without losing account context.' },
  { name: 'Professional services firms', benefit: 'Carry your methods and source standards into research, reports, and decision support while professionals retain responsibility for judgment and delivery.' },
]
export function AudienceSection() {
  return <section id="audience" className="px-6"><div className="mx-auto max-w-7xl"><div className="max-w-2xl mb-10"><p className="section-eyebrow mb-4">Who it’s for</p><h2>For firms whose answers carry their reputation.</h2><p className="text-muted-foreground mt-5">If your team repeatedly turns scattered information into advice, reports, or client decisions, research quality and turnaround both matter. Start with the recurring question that consumes expert time, then build a system around your sources and standards.</p></div><div className="grid md:grid-cols-3 gap-4">{AUDIENCES.map(item => <article key={item.name} className="glass-panel glass-interactive p-6"><h3 className="text-xl font-semibold">{item.name}</h3><p className="text-sm text-muted-foreground mt-3">{item.benefit}</p></article>)}</div></div></section>
}
