import Link from 'next/link'
import { ADP_PRICING, CTAS } from '@/lib/offer'

export function AdpPricing() {
  return (
    <section id="adp-pricing" className="py-20 px-6">
      <div className="mx-auto max-w-7xl">
        <div className="mt-10 grid gap-6 lg:grid-cols-3">
          {ADP_PRICING.tiers.map((tier) => (
            <div
              key={tier.name}
              className={`glass-panel p-7 flex flex-col ${tier.popular ? 'glass-strong' : ''}`}
              style={tier.popular ? { borderColor: 'var(--accent-ink)' } : undefined}
            >
              {tier.badge && (
                <span className={`glass-chip mb-3 self-start ${tier.popular ? 'glass-chip--accent' : ''}`}>{tier.badge}</span>
              )}
              <h3 className="text-lg font-semibold">{tier.name}</h3>
              <p className="mt-1 text-[13px] text-text-dim">{tier.bestFor}</p>
              <div className="mt-5">
                <p className="text-[11px] font-semibold uppercase tracking-wide text-text-dim">Price</p>
                <p className="mt-1 text-2xl font-bold tracking-tight">{tier.upfront}</p>
                <p className="mt-1 text-[13px] text-text-dim">{tier.monthly}</p>
              </div>
              {(tier as { foundingCohort?: string }).foundingCohort && (
                <p className="mt-3 text-[12.5px] font-semibold" style={{ color: 'var(--accent-ink)' }}>{(tier as { foundingCohort?: string }).foundingCohort}</p>
              )}
              <div className="mt-4 rounded-xl border border-hairline p-3">
                <p className="text-[11px] font-semibold uppercase tracking-wide text-text-dim">Ideal clients</p>
                <p className="mt-1 text-[13px] leading-relaxed text-muted-foreground">{tier.bestFor}</p>
              </div>
              <ul className="pricing-dots mt-6 flex-1">
                {tier.includes.map((item) => (
                  <li key={item} className="pricing-dots__item text-[14.5px] leading-relaxed text-muted-foreground">
                    {item}
                  </li>
                ))}
              </ul>
              <div className="mt-8">
                <Link href={CTAS.booking.url} className={`glass-button w-full ${tier.popular ? 'glass-button--primary' : ''}`}>
                  {tier.cta}
                </Link>
              </div>
            </div>
          ))}
        </div>

        <p className="mt-6 text-[13px] text-text-dim">{ADP_PRICING.footnote}</p>
      </div>
    </section>
  )
}
