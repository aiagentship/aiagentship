const AUDIENCES = [
  { name: 'Consultancies and advisory firms', benefit: 'Research briefs for market, account, and strategy questions.' },
  { name: 'Agencies and research teams', benefit: 'A consistent way to gather findings across client engagements.' },
  { name: 'Professional services firms', benefit: 'Research methods and source standards carried into reports and client work.' },
]
export function AudienceSection() {
  return <section id="audience" className="px-6"><div className="mx-auto max-w-7xl"><div className="max-w-2xl mb-10"><p className="section-eyebrow mb-4">Who it’s for</p><h2>For firms whose expertise depends on well-sourced answers.</h2><p className="text-muted-foreground mt-5">Build around the recurring questions behind your advice, client work, reports, and decisions.</p></div><div className="grid md:grid-cols-3 gap-4">{AUDIENCES.map(item => <article key={item.name} className="glass-panel glass-interactive p-6"><h3 className="text-xl font-semibold">{item.name}</h3><p className="text-sm text-muted-foreground mt-3">{item.benefit}</p></article>)}</div></div></section>
}
