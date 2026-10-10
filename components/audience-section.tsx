const AUDIENCES = [
  { name: 'Consultancies', benefit: 'Carry your methods and previous work into the next engagement. Data analyst agents prepare market research, engagement reports, and dashboard updates for consultants to review.' },
  { name: 'Recruitment firms', benefit: 'Bring market, role, and candidate sources into one workflow. Data analyst agents build talent-market research and role briefings; your team reviews the evidence and recommendations.' },
  { name: 'Research and advisory teams', benefit: 'Use repeatable research steps and sourced reports. Data analyst agents collect evidence, compare sources, and draft research reports; your analysts check the claims and judgment.' },
]
export function AudienceSection() {
  return <section id="audience" className="px-6"><div className="mx-auto max-w-7xl"><div className="max-w-2xl mb-10"><p className="section-eyebrow mb-4">Who it’s for</p><h2>For teams whose value comes from knowing what matters.</h2><p className="text-muted-foreground mt-5">For founders, partners, heads of operations, analysts, and research leads who want less manual preparation and client work they can stand behind.</p></div><div className="grid md:grid-cols-3 gap-4">{AUDIENCES.map(item => <article key={item.name} className="glass-panel glass-interactive p-6"><h3 className="text-xl font-semibold">{item.name}</h3><p className="text-sm text-muted-foreground mt-3">{item.benefit}</p></article>)}</div></div></section>
}
