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
            <article key={tier.name} className="rounded-xl border border-slate-200 bg-white p-6 shadow-sm">
              <h3 className="text-lg font-semibold">{tier.name}</h3>
              <p className="mt-3 text-2xl font-bold tracking-tight">{tier.price}</p>
              <p className="mt-3 text-[14px] leading-relaxed text-muted-foreground">{tier.body}</p>
              <p className="mt-3 text-[13px] font-semibold text-slate-500">{tier.meta}</p>
              <Link href={CTAS.booking.url || 'https://cal.com'} className="glass-button glass-button--primary mt-5 w-full">Book 15-Min Scoping Call</Link>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}
