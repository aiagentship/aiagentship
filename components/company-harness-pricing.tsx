import Link from 'next/link'
import { COMPANY_HARNESS_PRICING } from '@/lib/offer'

const auditFor = (name: string) => name === 'Company Brain Deployment' ? '/diagnostics/billable-hour-leak' : name === 'Company Harness & Agent Factory' ? '/diagnostics/billable-hour-leak' : '/diagnostics/billable-hour-leak'

export function CompanyHarnessPricing() {
  return (
    <section id="company-harness-pricing" className="py-20 px-6" aria-labelledby="company-harness-pricing-h">
      <div className="mx-auto max-w-7xl rounded-2xl border border-slate-200 bg-white p-6 shadow-sm md:p-10">
        <span className="section-eyebrow">Core Infrastructure Offers</span>
        <h2 id="company-harness-pricing-h" className="mt-3">{COMPANY_HARNESS_PRICING.h2}</h2>
        <p className="mt-4 max-w-3xl text-lg text-muted-foreground">{COMPANY_HARNESS_PRICING.body}</p>
        <div className="mt-8 grid gap-6 lg:grid-cols-3">
          {COMPANY_HARNESS_PRICING.tiers.map((tier) => (
            <article key={tier.name} className={`rounded-xl border border-slate-200 bg-white p-6 shadow-sm ${tier.popular ? 'border-slate-900' : ''}`}>
              <span className="inline-block rounded-full border border-slate-200 bg-slate-50 px-3 py-1 text-[11px] font-semibold uppercase tracking-wide text-slate-500">{tier.badge}</span>
              <h3 className="mt-4 text-lg font-semibold break-words">{tier.name}</h3>
              <p className="mt-3 text-xl font-bold tracking-tight break-words">{tier.price}</p>
              <p className="mt-2 text-[12px] font-semibold uppercase tracking-wide text-slate-500">{tier.meta}</p>
              <p className="mt-3 text-[14px] leading-relaxed text-muted-foreground">{tier.body}</p>
              <div className="mt-4 rounded-xl border border-slate-200 bg-slate-50 p-4"><p className="text-[11px] font-semibold uppercase tracking-wide text-slate-500">Best for</p><p className="mt-2 text-[13px] leading-relaxed text-muted-foreground">{tier.bestFor}</p></div>
              <p className="mt-4 text-[13px] leading-relaxed text-slate-500">{tier.monthly}</p>
              <ul className="mt-5 space-y-2 text-[14px] leading-relaxed text-muted-foreground">{tier.includes.map((item) => <li key={item}>{item}</li>)}</ul>
              <Link href={auditFor(tier.name)} className="glass-button glass-button--primary mt-5 w-full">{tier.cta}</Link>
            </article>
          ))}
        </div>
        <div className="mt-6 rounded-xl border border-slate-200 bg-slate-50 p-5"><h3 className="text-base font-semibold">FinOps &amp; Ownership Guarantee</h3><p className="mt-2 text-[14px] leading-relaxed text-muted-foreground">{COMPANY_HARNESS_PRICING.financialFootnote}</p></div>
      </div>
    </section>
  )
}
