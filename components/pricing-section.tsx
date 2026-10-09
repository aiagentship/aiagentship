import { SITE_CTA_URL, SITE_CTA_LABEL, SITE_PACKAGES } from '@/lib/site-content'
export function PricingSection() {
  return <section id="pricing" className="px-6"><div className="mx-auto max-w-7xl">
    <div className="max-w-2xl mb-12"><p className="section-eyebrow mb-4">Packages</p><h2>Start free. Add systems. Scope a custom build.</h2><p className="text-muted-foreground mt-5">Lite gives you the starter OS. Pro provides the full system library. Max connects one workflow to your firm’s tools, data, and company brain.</p></div>
    <div className="grid md:grid-cols-2 xl:grid-cols-3 gap-6">{SITE_PACKAGES.map(tier => <article key={tier.name} data-package={tier.name.toLowerCase()} className={`glass-panel glass-interactive flex flex-col p-6 sm:p-8 ${tier.name === 'Lite' ? 'glass-strong' : ''}`}>
      <p className="section-eyebrow">{tier.name}</p><div className="my-5"><p className="text-4xl font-semibold tracking-tight">{tier.price}</p><p className="text-sm text-muted-foreground mt-2">{'cadence' in tier ? tier.cadence : 'One free system in each department'}</p></div><p className="text-sm text-muted-foreground mb-6">{tier.description}</p>
      <ul className="space-y-3 text-sm text-muted-foreground mb-8 flex-1">{tier.features.map(feature => <li key={feature} className="flex gap-3"><span aria-hidden="true" className="text-accent">✓</span><span>{feature}</span></li>)}</ul>
      {tier.name === 'Lite' ? <a href={SITE_CTA_URL} data-cta="primary" target="_blank" rel="noopener noreferrer" className="glass-button glass-button--primary">{SITE_CTA_LABEL}</a> : <a href={tier.name === 'Max' ? '#max-call' : '#pro-enquiry'} data-cta={tier.name.toLowerCase()} className="glass-button">{tier.name === 'Max' ? 'Discuss your Max workflow' : 'Ask about Pro'}</a>}
    </article>)}</div>
    <article id="consulting" className="glass-panel p-6 sm:p-8 mt-6 flex flex-col sm:flex-row sm:items-center justify-between gap-6"><div><p className="section-eyebrow mb-3">Consulting</p><h3 className="text-xl font-semibold">Building it yourself?</h3><p className="text-muted-foreground mt-2">$300 for a 1-hour session. Work through your system, workflow, or agent setup.</p></div><a href="#consulting-enquiry" data-cta="consulting" className="glass-button">Arrange a consulting session</a></article>
  </div></section>
}
