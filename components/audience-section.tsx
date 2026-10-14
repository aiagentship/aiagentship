const AUDIENCES = [
  { name: 'Consultancies', benefit: 'Carry your methods and previous work into the next engagement. AI analyst agents prepare market research, engagement reports, and dashboard updates for consultants to review.' },
  { name: 'Recruitment firms', benefit: 'Bring market, role, and candidate sources into one workflow. AI analyst agents prepare talent-market research and role briefings; your team reviews the evidence and recommendations.' },
  { name: 'Research and advisory teams', benefit: 'Use repeatable research steps and sourced reports. AI analyst agents collect evidence, compare sources, and draft research reports; your analysts check the claims and judgment.' },
]
export function AudienceSection() {
  return <section id="audience" className="px-6"><div className="mx-auto max-w-7xl"><div className="max-w-2xl mb-10"><p className="section-eyebrow mb-4">Who it’s for</p><h2>For founders and operators ready to put AI to work.</h2><p className="text-muted-foreground mt-5">Build practical implementation skills around the work your business needs. For firms whose product is expertise, that often starts with research, reporting, dashboards, and client delivery.</p></div><div className="grid md:grid-cols-3 gap-4">{AUDIENCES.map(item => <article key={item.name} className="glass-panel glass-interactive p-6"><h3 className="text-xl font-semibold">{item.name}</h3><p className="text-sm text-muted-foreground mt-3">{item.benefit}</p></article>)}</div></div></section>
}
