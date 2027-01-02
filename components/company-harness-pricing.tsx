import Link from 'next/link'
import { DELIVERY_ENGINE_PRICING } from '@/lib/pricing-delivery'

type Tier = {
  id: string
  name: string
  badge: string
  price: string
  standardPrice?: string
  foundingPrice?: string
  foundingLabel?: string
  meta: string
  body: string
  paymentTerms?: string
  bestFor: string
  monthly: string
  popular: boolean
  includes: readonly string[]
  cta: string
  href: string
}

function CtaLink({ href, className, children }: { href: string; className?: string; children: React.ReactNode }) {
  if (href.startsWith('http')) {
    return <a href={href} target="_blank" rel="noopener noreferrer" className={className}>{children}</a>
  }
  return <Link href={href} className={className}>{children}</Link>
}

function TierCard({ tier }: { tier: Tier }) {
  const hasFoundingRate = Boolean(tier.standardPrice && tier.foundingPrice)
  return (
    <article className={`flex flex-col rounded-2xl border bg-white p-6 shadow-sm md:p-8 ${tier.popular ? 'border-slate-900 ring-1 ring-slate-900' : 'border-slate-200'}`}>
      <div className="flex flex-wrap items-center justify-between gap-2">
        <span className={`font-tech rounded-full px-2.5 py-1 text-[10px] uppercase tracking-wide ${tier.popular ? 'bg-[#0D4A36] text-white' : 'border border-slate-200 bg-slate-50 text-slate-600'}`}>{tier.badge}</span>
        {tier.popular && <span className="font-tech text-[10px] text-[#0D4A36]">MOST POPULAR</span>}
      </div>
      <h3 className="mt-4 text-xl font-semibold">{tier.name}</h3>

      {hasFoundingRate ? (
        <>
          <div className="mt-3 flex flex-wrap items-end gap-2">
            <span className="text-[15px] font-semibold text-slate-400 line-through">{tier.standardPrice}</span>
            <span className="text-3xl font-bold tracking-tight">{tier.foundingPrice}</span>
          </div>
          <p className="mt-2">
            <span className="inline-flex rounded-full border border-[#0D4A36]/25 bg-[#F7FAF8] px-2.5 py-1 text-[11px] font-semibold uppercase tracking-wide text-[#0D4A36]">{tier.foundingLabel}</span>
          </p>
          <p className="mt-3 rounded-xl border border-[#0D4A36]/25 bg-[#F7FAF8] p-3 text-[12.5px] leading-relaxed text-[#0D4A36]"><strong>Payment terms:</strong> {tier.paymentTerms}</p>
        </>
      ) : (
        <>
          <p className="mt-3 text-3xl font-bold tracking-tight">{tier.price}</p>
          <p className="mt-1 text-[12px] font-semibold uppercase tracking-wide text-slate-500">{tier.meta}</p>
        </>
      )}

      <p className="mt-3 text-[14px] leading-relaxed text-muted-foreground">{tier.body}</p>
      <p className="mt-3 rounded-xl border border-slate-200 bg-slate-50 p-3 text-[13px] leading-relaxed text-slate-600"><strong>Best for:</strong> {tier.bestFor}</p>

      {tier.includes.length > 0 && (
        <ul className="mt-4 flex-1 space-y-1.5 text-[13.5px] leading-relaxed text-muted-foreground">
          {tier.includes.map((item) => (
            <li key={item} className="flex gap-2"><span aria-hidden="true" className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-[#0D4A36]" />{item}</li>
          ))}
        </ul>
      )}

      <p className="mt-4 text-[12.5px] text-slate-500">{tier.monthly}</p>
      <div className="mt-auto pt-5">
        <CtaLink href={tier.href} className={`glass-button w-full text-center ${tier.popular ? 'glass-button--primary' : ''}`}>{tier.cta}</CtaLink>
      </div>
    </article>
  )
}

type CompanyHarnessPricingProps = {
  /** Anchor id. Defaults to "pricing" (homepage #pricing). */
  sectionId?: string
  /** Show the section heading inside this component. */
  showHeading?: boolean
}

export function CompanyHarnessPricing({ sectionId = 'pricing', showHeading = true }: CompanyHarnessPricingProps = {}) {
  const { h2, body, banner, tiers, faqs } = DELIVERY_ENGINE_PRICING
  const tierList: readonly Tier[] = tiers

  return (
    <section id={sectionId} className="py-20 px-6 scroll-mt-24" aria-labelledby={showHeading ? 'pricing-tracks-h' : undefined}>
      <div className="mx-auto max-w-7xl">
        {showHeading && (
          <div className="mx-auto max-w-4xl text-center">
            <span className="section-eyebrow font-tech">[ PRICING // 5-DAY AI-NATIVE SERVICE FIRM SPRINT ]</span>
            <h2 id="pricing-tracks-h" className="mt-3">{h2}</h2>
            <p className="mx-auto mt-4 max-w-3xl text-lg text-muted-foreground">{body}</p>
          </div>
        )}

        <div className="mt-10 rounded-2xl border border-[#0D4A36] bg-[#0D4A36] p-6 text-white md:p-8">
          <span className="font-tech inline-flex items-center rounded-full bg-white/15 px-3 py-1 text-[10px] uppercase tracking-wide text-white">{banner.badge}</span>
          <p className="mt-4 max-w-4xl text-[15px] leading-relaxed text-white/90">{banner.copy}</p>
        </div>

        <div className="mt-8 grid gap-6 lg:grid-cols-3">
          {tierList.map((tier) => <TierCard key={tier.id} tier={tier} />)}
        </div>

        <p className="mx-auto mt-6 max-w-3xl text-center text-[13px] leading-relaxed text-slate-500">Every build is scoped and quoted in writing. You own the Company Brain, the Company Harness configuration, the app code and the infrastructure. Retainers are optional.</p>

        <div className="mx-auto mt-12 max-w-4xl">
          <h3 className="text-xl font-semibold">Pricing questions</h3>
          <div className="mt-4 space-y-2">
            {faqs.map((faq) => (
              <details key={faq.q} className="rounded-xl border border-slate-200 bg-white p-4 shadow-sm">
                <summary className="cursor-pointer font-semibold text-slate-900">{faq.q}</summary>
                <p className="mt-2 text-[14px] leading-relaxed text-muted-foreground">{faq.a}</p>
              </details>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
