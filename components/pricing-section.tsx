import { SITE_CTA_LABEL, SITE_PACKAGES } from '@/lib/site-content'
export function PricingSection() {
  return <section id="pricing" className="px-6"><div className="mx-auto max-w-7xl">
    <div className="max-w-2xl mb-12"><p className="section-eyebrow mb-4">Packages</p><h2>Notion systems for building AI-native operations.</h2><p className="text-muted-foreground mt-5">Every system is about building AI-native operations: company knowledge, agent workflows, and human review in one working structure. Lite gives you the starter Notion OS. Pro provides the full OS. Max connects one custom workflow to your firm’s tools, data, and company brain.</p></div>
    <div className="grid md:grid-cols-2 xl:grid-cols-3 gap-6">{SITE_PACKAGES.map(tier => <article key={tier.name} data-package={tier.name.toLowerCase()} className={`glass-panel glass-interactive flex flex-col p-6 sm:p-8 ${tier.name === 'Lite' ? 'glass-strong' : ''}`}>
      <p className="section-eyebrow">{tier.name}</p><div className="my-5"><p className="text-4xl font-semibold tracking-tight">{tier.price}</p><p className="text-sm text-muted-foreground mt-2">{'cadence' in tier ? tier.cadence : 'Your starting point for AI-native operations'}</p></div><p className="text-sm text-muted-foreground mb-6">{tier.description}</p>
      <ul className="space-y-3 text-sm text-muted-foreground mb-8 flex-1">{tier.features.map(feature => <li key={feature} className="flex gap-3"><span aria-hidden="true" className="text-accent">✓</span><span>{feature}</span></li>)}</ul>
      <a href={tier.url} data-cta={tier.name === 'Lite' ? 'primary' : tier.name.toLowerCase()} target="_blank" rel="noopener noreferrer" className={`glass-button ${tier.name === 'Lite' ? 'glass-button--primary' : ''}`}>{tier.name === 'Lite' ? SITE_CTA_LABEL : tier.name === 'Max' ? 'Explore Max' : 'Get Pro'}</a>
    </article>)}</div>
    <article id="consulting" className="glass-panel p-6 sm:p-8 mt-6 flex flex-col sm:flex-row sm:items-center justify-between gap-6"><div><p className="section-eyebrow mb-3">Consulting</p><h3 className="text-xl font-semibold">Building it yourself?</h3><p className="text-muted-foreground mt-2">$300 for a 1-hour session. Work through your system, workflow, or agent setup.</p></div><a href="#consulting-enquiry" data-cta="consulting" className="glass-button">Arrange a consulting session</a></article>
  </div></section>
}
