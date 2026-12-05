import Link from 'next/link'
import { COMPANY_HARNESS_PRICING, CTAS } from '@/lib/offer'

export function CompanyHarnessPricing() {
  return (
    <section id="company-harness-pricing" className="py-20 px-6" aria-labelledby="company-harness-pricing-h">
      <div className="mx-auto max-w-7xl rounded-2xl border border-slate-200 bg-white p-6 shadow-sm md:p-10">
        <span className="section-eyebrow">Company Harness Pricing</span>
        <h2 id="company-harness-pricing-h" className="mt-3">{COMPANY_HARNESS_PRICING.h2}</h2>
        <p className="mt-4 max-w-3xl text-lg text-muted-foreground">{COMPANY_HARNESS_PRICING.body}</p>
        <div className="mt-8 grid gap-6 lg:grid-cols-3">
          {COMPANY_HARNESS_PRICING.tiers.map((tier) => (
            <article key={tier.name} className={`rounded-xl border border-slate-200 bg-white p-6 shadow-sm ${tier.popular ? 'border-slate-900' : ''}`}>
              {tier.badge && <span className="inline-block rounded-full border border-slate-200 bg-slate-50 px-3 py-1 text-[11px] font-semibold uppercase tracking-wide text-slate-500">{tier.badge}</span>}
              <h3 className="mt-4 text-lg font-semibold">{tier.name}</h3>
              <p className="mt-3 text-3xl font-bold tracking-tight">{tier.price}</p>
              <p className="mt-3 text-[13px] font-semibold text-slate-500">{tier.meta}</p>
              <p className="mt-3 text-[14px] leading-relaxed text-muted-foreground">{tier.body}</p>

              <div className="mt-4 rounded-xl border border-slate-200 bg-slate-50 p-4">
                <p className="text-[11px] font-semibold uppercase tracking-wide text-slate-500">Best for</p>
                <p className="mt-2 text-[13px] leading-relaxed text-muted-foreground">{tier.bestFor}</p>
              </div>

              <p className="mt-4 text-[13px] leading-relaxed text-muted-foreground"><span className="font-semibold text-slate-700">Monthly:</span> {tier.monthly}</p>

              <div className="mt-4 rounded-xl border border-slate-200 bg-white p-3">
                <p className="text-[11px] font-semibold uppercase tracking-wide text-slate-500">Price</p>
                <p className="mt-1 text-xl font-bold tracking-tight">{tier.price}</p>
              </div>

              <ul className="pricing-dots mt-6 flex-1 space-y-2">
                {tier.includes.map((item) => (
                  <li key={item} className="pricing-dots__item text-[14px] leading-relaxed text-muted-foreground">{item}</li>
                ))}
              </ul>

              <Link href={CTAS.booking.url || 'https://cal.com'} className="glass-button glass-button--primary mt-5 w-full">{tier.cta}</Link>
            </article>
          ))}
        </div>
        <article className="mt-6 rounded-xl border border-slate-200 bg-white p-6 shadow-sm">
          <span className="inline-block rounded-full border border-slate-200 bg-slate-50 px-3 py-1 text-[11px] font-semibold uppercase tracking-wide text-slate-500">{COMPANY_HARNESS_PRICING.finOpsCare.meta}</span>
          <h3 className="mt-4 text-lg font-semibold">{COMPANY_HARNESS_PRICING.finOpsCare.name}</h3>
          <p className="mt-3 text-2xl font-bold tracking-tight">{COMPANY_HARNESS_PRICING.finOpsCare.price}</p>
          <p className="mt-3 text-[14px] leading-relaxed text-muted-foreground">{COMPANY_HARNESS_PRICING.finOpsCare.body}</p>
          <p className="mt-3 text-[13px] leading-relaxed text-slate-500">{COMPANY_HARNESS_PRICING.finOpsCare.monthly}</p>
          <ul className="mt-5 space-y-2 text-[14px] leading-relaxed text-muted-foreground">
            {COMPANY_HARNESS_PRICING.finOpsCare.includes.map((item) => <li key={item}>{item}</li>)}
          </ul>
          <Link href={CTAS.booking.url || 'https://cal.com'} className="glass-button mt-5">{COMPANY_HARNESS_PRICING.finOpsCare.cta}</Link>
        </article>
        <p className="mt-6 text-[13px] leading-relaxed text-slate-500">{COMPANY_HARNESS_PRICING.footnote}</p>
      </div>
    </section>
  )
}
