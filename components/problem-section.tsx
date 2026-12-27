import { SITE_CTA_URL, SITE_CTA_LABEL, SITE_GAP } from '@/lib/site-content'
const GAPS = [
  { title: 'Partner Review Time Caps Revenue', detail: 'Every project funnels through partner review. You cannot take on more clients because senior review time is the bottleneck.' },
  { title: 'Junior Coordination Layer', detail: 'Intake, coordination, status reporting, and QA land on junior staff who lack judgment, creating rework and delays.' },
  { title: 'Missing Client Inputs Stall Projects', detail: 'Documents, approvals, and credentials go missing. Work stalls before it starts, and milestone billing slips.' },
  { title: 'Tribal Memory Is Lost', detail: 'When staff leave or switch projects, institutional context resets. Output quality fluctuates and every new hire relearns from scratch.' },
]
export function ProblemSection() {
  return <section id="expertise-gap" className="px-6"><div className="mx-auto max-w-7xl">
    <div className="max-w-2xl mb-12"><p className="section-eyebrow mb-4">The Throughput Bottleneck</p><h2>{SITE_GAP.headline}</h2><p className="mt-5 text-muted-foreground">{SITE_GAP.description}</p></div>
    <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4">{GAPS.map(item => <article key={item.title} className="glass-panel glass-interactive p-6"><h3 className="text-lg font-semibold">{item.title}</h3><p className="text-sm text-muted-foreground mt-3">{item.detail}</p></article>)}</div>
    <div className="mt-8"><a href={SITE_CTA_URL} data-cta="primary" target="_blank" rel="noopener noreferrer" className="glass-button glass-button--primary">{SITE_CTA_LABEL}</a></div>
  </div></section>
}
