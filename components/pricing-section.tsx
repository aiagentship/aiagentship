import { SITE_CONSULTATION_URL, SITE_PACKAGES } from '@/lib/site-content'

export function PricingSection() {
  return <section id="pricing" className="px-6"><div className="mx-auto max-w-7xl">
    <div className="max-w-2xl mb-12"><p className="section-eyebrow mb-4">Research systems</p><h2>Start with a workflow. Build toward repeatable research.</h2><p className="text-muted-foreground mt-5">Start with the free workspace, build your own workflow, or have AI Agentship operate one recurring research system with your team.</p></div>
    <div className="grid md:grid-cols-2 xl:grid-cols-3 gap-6">{SITE_PACKAGES.map(tier => <article id={tier.name === 'Managed' ? 'managed-enquiry' : undefined} key={tier.name} data-package={tier.name.toLowerCase()} className={`glass-panel glass-interactive flex flex-col p-6 sm:p-8 ${tier.name === 'Managed' ? 'glass-strong' : ''}`}>
      <div className="min-h-20"><h3 className="text-lg font-semibold">{tier.title}</h3>{tier.badge && <p className="glass-chip mt-3 text-accent">{tier.badge}</p>}</div><div className="my-5"><p className="text-4xl font-semibold tracking-tight">{tier.price}</p>{tier.cadence && <p className="text-sm text-muted-foreground mt-2">{tier.cadence}</p>}</div><p className="text-sm text-muted-foreground mb-6">{tier.description}</p>
      <ul className="space-y-3 text-sm text-muted-foreground mb-8 flex-1">{tier.features.map(feature => <li key={feature} className="flex gap-3"><span aria-hidden="true" className="text-accent">✓</span><span>{feature}</span></li>)}</ul>
      <a href={tier.url} data-cta={tier.name === 'Starter' ? 'primary' : tier.name.toLowerCase()} target="_blank" rel="noopener noreferrer" className={`glass-button ${tier.name === 'Starter' ? 'glass-button--primary' : ''}`}>{tier.label}</a>
    </article>)}</div>
    <p className="text-sm text-muted-foreground mt-6 max-w-4xl">Managed output is 4-8 research briefs per month or scope agreed during onboarding. Software subscriptions and AI usage are separate.</p>
    <article id="partnerships" className="glass-inset p-6 sm:p-8 mt-6"><p className="section-eyebrow mb-3">Delivery partnerships</p><h3 className="text-xl font-semibold">Repeatable research inside client delivery.</h3><p className="text-muted-foreground mt-3 max-w-3xl">A separately scoped partnership for agencies and AI businesses that want repeatable research and reporting inside client delivery. We agree responsibilities, access, communication, review, and support around the work you need.</p><a href={SITE_CONSULTATION_URL} target="_blank" rel="noopener noreferrer" className="glass-button mt-5">Discuss a Partnership</a></article>
  </div></section>
}
