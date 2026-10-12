import { SITE_CTA_URL, SITE_CTA_LABEL } from '@/lib/site-content'
const GAPS = [
  { title: 'Knowledge is scattered', detail: 'Methods, client context, and previous work live across people, documents, and tools. Agents need that context before they can do useful work.' },
  { title: 'Dashboards are hard to trust', detail: 'A number without its source or definition creates another checking task. Your team needs to see where the data came from.' },
  { title: 'Research starts from zero', detail: 'Every brief repeats the search, collection, and synthesis. The firm’s research method needs to carry into the next project.' },
  { title: 'Reports are rebuilt by hand', detail: 'Experienced people chase updates, copy numbers, and format reports. Agents can prepare that work for review when the workflow is defined.' },
]
export function ProblemSection() {
  return <section id="expertise-gap" className="px-6"><div className="mx-auto max-w-7xl">
    <div className="max-w-2xl mb-12"><p className="section-eyebrow mb-4">The gap</p><h2>Your analysts should not have to rebuild the same work.</h2><p className="mt-5 text-muted-foreground">Firms that sell expertise run on decisions, research, standards, and client knowledge. When those assets sit outside the workflow, people repeat the preparation and agents work with incomplete context. An AI analyst agent needs your methods, source definitions, one job, set permissions, and a human reviewer.</p></div>
    <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4">{GAPS.map(item => <article key={item.title} className="glass-panel glass-interactive p-6"><h3 className="text-lg font-semibold">{item.title}</h3><p className="text-sm text-muted-foreground mt-3">{item.detail}</p></article>)}</div>
    <div className="mt-8"><a href={SITE_CTA_URL} data-cta="primary" target="_blank" rel="noopener noreferrer" className="glass-button glass-button--primary">{SITE_CTA_LABEL}</a></div>
  </div></section>
}
