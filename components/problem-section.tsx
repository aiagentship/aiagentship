import Link from 'next/link'
import { SITE_CTA_URL, SITE_CTA_LABEL, SITE_GAP } from '@/lib/site-content'
const GAPS = [
  { title: 'Every brief starts over', detail: 'People repeat the same source search, context gathering, and formatting even when the question and method barely change.' },
  { title: 'Evidence gets lost', detail: 'Useful facts sit across documents, data, and outside sources. A fast draft is hard to trust when the trail back to evidence is unclear.' },
  { title: 'Review eats the time saved', detail: 'Experts still have to check claims, resolve conflicts, and rewrite conclusions. Time-to-Value includes that work, not just draft speed.' },
  { title: 'No one owns the system', detail: 'A prototype stalls without someone to manage sources, instructions, exceptions, review, and adoption inside the team.' },
]
export function ProblemSection() {
  return <section id="expertise-gap" className="px-6"><div className="mx-auto max-w-7xl">
    <div className="max-w-2xl mb-12"><p className="section-eyebrow mb-4">The gap</p><h2>{SITE_GAP.headline}</h2><p className="mt-5 text-muted-foreground">{SITE_GAP.description} <Link href="/guides/time-to-value" className="text-accent underline underline-offset-4">How to measure TTV.</Link></p></div>
    <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4">{GAPS.map(item => <article key={item.title} className="glass-panel glass-interactive p-6"><h3 className="text-lg font-semibold">{item.title}</h3><p className="text-sm text-muted-foreground mt-3">{item.detail}</p></article>)}</div>
    <div className="mt-8"><a href={SITE_CTA_URL} data-cta="primary" target="_blank" rel="noopener noreferrer" className="glass-button glass-button--primary">{SITE_CTA_LABEL}</a></div>
  </div></section>
}
