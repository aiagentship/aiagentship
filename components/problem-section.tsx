import { SITE_CTA_URL, SITE_CTA_LABEL, SITE_GAP } from '@/lib/site-content'
const GAPS = [
  { title: 'Billable time goes to baseline research', detail: 'Advisors, strategists, and recruiters spend delivery capacity gathering information, checking sources, and formatting briefs.' },
  { title: 'Past work is hard to reuse', detail: 'Evidence and context sit across proposal, project, and researcher files, so teams rebuild what they have already learned.' },
  { title: 'Preparation slows growth', detail: 'Manual research limits how many accounts, proposals, and client questions a team can prepare for at once.' },
  { title: 'AI drafts need a review path', detail: 'Without approved sources, traceable evidence, and a named reviewer, teams cannot confidently use generated research.' },
]
export function ProblemSection() {
  return <section id="expertise-gap" className="px-6"><div className="mx-auto max-w-7xl">
    <div className="max-w-2xl mb-12"><p className="section-eyebrow mb-4">The cost of manual research</p><h2>{SITE_GAP.headline}</h2><p className="mt-5 text-muted-foreground">{SITE_GAP.description}</p></div>
    <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4">{GAPS.map(item => <article key={item.title} className="glass-panel glass-interactive p-6"><h3 className="text-lg font-semibold">{item.title}</h3><p className="text-sm text-muted-foreground mt-3">{item.detail}</p></article>)}</div>
    <div className="mt-8"><a href={SITE_CTA_URL} data-cta="primary" target="_blank" rel="noopener noreferrer" className="glass-button glass-button--primary">{SITE_CTA_LABEL}</a></div>
  </div></section>
}
