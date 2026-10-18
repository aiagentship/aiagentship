import Link from 'next/link'
import { SITE_CTA_URL, SITE_CTA_LABEL, SITE_GAP } from '@/lib/site-content'
const GAPS = [
  { title: 'Value is not defined', detail: 'A working demo is not yet a business result. Without an agreed outcome, baseline, and owner, the team cannot tell when AI has delivered value.' },
  { title: 'Context and access block progress', detail: 'Client knowledge is scattered, sources are unclear, and tools are not connected. Agents wait for the same inputs people have to chase.' },
  { title: 'Review becomes the bottleneck', detail: 'A fast draft can still take hours to check and correct. Missing acceptance standards hide the real time and cost of usable work.' },
  { title: 'Nobody owns the workflow', detail: 'A prototype stalls when handoffs, exceptions, and adoption sit between teams. Someone needs to connect building the system with running it.' },
]
export function ProblemSection() {
  return <section id="expertise-gap" className="px-6"><div className="mx-auto max-w-7xl">
    <div className="max-w-2xl mb-12"><p className="section-eyebrow mb-4">The gap</p><h2>{SITE_GAP.headline}</h2><p className="mt-5 text-muted-foreground">{SITE_GAP.description} <Link href="/guides/time-to-value" className="text-accent underline underline-offset-4">How to measure TTV.</Link></p></div>
    <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4">{GAPS.map(item => <article key={item.title} className="glass-panel glass-interactive p-6"><h3 className="text-lg font-semibold">{item.title}</h3><p className="text-sm text-muted-foreground mt-3">{item.detail}</p></article>)}</div>
    <div className="mt-8"><a href={SITE_CTA_URL} data-cta="primary" target="_blank" rel="noopener noreferrer" className="glass-button glass-button--primary">{SITE_CTA_LABEL}</a></div>
  </div></section>
}
