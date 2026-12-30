import Link from 'next/link'
import { SERVICE_PRICING, CTAS } from '@/lib/offer'

export function ServicePricing() {
  return (
    <section id="service-pricing" className="py-20 px-6">
      <div className="mx-auto max-w-7xl">
        <div className="section-head">
          <span className="section-eyebrow">Service-as-software pricing</span>
          <h2>{SERVICE_PRICING.h2}</h2>
          <p className="mt-4 max-w-3xl text-lg text-muted-foreground">{SERVICE_PRICING.body}</p>
        </div>

        {/* Setup tiers */}
        <div className="mt-10">
          <h3 className="text-lg font-semibold">Setup. Choose your deployment.</h3>
          <div className="mt-6 grid gap-6 md:grid-cols-2">
            {SERVICE_PRICING.setup.map((tier) => (
              <div key={tier.name} className="glass-panel p-7">
                <div className="flex items-start justify-between gap-4">
                  <h4 className="text-base font-semibold">{tier.name}</h4>
                  <span className="text-xl font-bold tracking-tight">{tier.price}</span>
                </div>
                <p className="mt-3 text-[14.5px] leading-relaxed text-muted-foreground">{tier.body}</p>
              </div>
            ))}
          </div>
        </div>

        {/* Pillars */}
        <div className="mt-14">
          <h3 className="text-lg font-semibold">The 3D model. Per workflow, per month.</h3>
          <p className="mt-2 max-w-2xl text-[14.5px] text-muted-foreground">
            Distribution, Development, Delivery. Each pillar is a workflow your agent team runs. Add pillars as demand grows.
          </p>
          <div className="mt-6 grid gap-6 md:grid-cols-3">
            {SERVICE_PRICING.pillars.map((pillar) => (
              <div key={pillar.name} className="glass-panel glass-interactive p-7">
                <span className="glass-chip glass-chip--accent">{pillar.name}</span>
                <div className="mt-4 text-2xl font-bold tracking-tight">{pillar.price}</div>
                <p className="mt-3 text-[14.5px] leading-relaxed text-muted-foreground">{pillar.body}</p>
              </div>
            ))}
          </div>
        </div>

        {/* Full stack */}
        <div className="mt-14 glass-panel glass-strong p-8 md:p-10">
          <div className="flex flex-wrap items-start justify-between gap-4">
            <div>
              <span className="glass-chip glass-chip--accent">Full 3D Operating Stack</span>
              <h3 className="mt-3 text-xl font-semibold">{SERVICE_PRICING.stack.name}</h3>
              <p className="mt-2 max-w-2xl text-[15px] leading-relaxed text-muted-foreground">{SERVICE_PRICING.stack.body}</p>
            </div>
            <div className="text-right">
              <div className="text-3xl font-bold tracking-tight">{SERVICE_PRICING.stack.price}</div>
              <p className="mt-1 text-[12.5px] text-text-dim">3 workflows, one price</p>
            </div>
          </div>
          <div className="mt-8 flex flex-wrap gap-3">
            <Link href={CTAS.booking.url} className="glass-button glass-button--primary">
              Book 15-minute scoping call
            </Link>
            <Link href="/diagnostics/ai-native-ops" className="glass-button">
              Audit Your Service-as-Software Potential
            </Link>
          </div>
        </div>

        <p className="mt-6 text-[13px] text-text-dim">{SERVICE_PRICING.footnote}</p>
      </div>
    </section>
  )
}
