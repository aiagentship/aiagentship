import Link from 'next/link'
import { FREE_DIAGNOSTICS } from '@/lib/offer'
import { DELIVERY_ENGINE_PRICING } from '@/lib/pricing-delivery'

type Tier = {
  name: string
  badge: string
  price: string
  foundingOffer?: string
  meta: string
  body: string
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
  return (
    <article className={`flex flex-col rounded-2xl border bg-white p-6 shadow-sm md:p-8 ${tier.popular ? 'border-slate-900' : 'border-slate-200'}`}>
      <div className="flex flex-wrap items-center justify-between gap-2">
        <span className="font-tech rounded-full border border-slate-200 bg-slate-50 px-2.5 py-1 text-[10px] text-slate-600">{tier.badge}</span>
        {tier.popular && <span className="font-tech text-[10px] text-[#0D4A36]">MOST CHOSEN</span>}
      </div>
      <h4 className="mt-4 text-xl font-semibold">{tier.name}</h4>
      <p className="mt-2 text-3xl font-bold tracking-tight">{tier.price}</p>
      {tier.foundingOffer && (
        <p className="mt-2 rounded-xl border border-[#0D4A36]/25 bg-[#F7FAF8] px-3 py-2 text-[12.5px] font-semibold leading-relaxed text-[#0D4A36]">{tier.foundingOffer}</p>
      )}
      <p className="mt-1 text-[12px] font-semibold uppercase tracking-wide text-slate-500">{tier.meta}</p>
      <p className="mt-3 text-[14px] leading-relaxed text-muted-foreground">{tier.body}</p>
      <p className="mt-3 rounded-xl border border-slate-200 bg-slate-50 p-3 text-[13px] leading-relaxed text-slate-600"><strong>Best for:</strong> {tier.bestFor}</p>
      <ul className="mt-4 flex-1 space-y-1.5 text-[13.5px] leading-relaxed text-muted-foreground">
        {tier.includes.map((item) => <li key={item} className="flex gap-2"><span aria-hidden="true" className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-[#0D4A36]" />{item}</li>)}
      </ul>
      <p className="mt-4 text-[12.5px] text-slate-500">{tier.monthly}</p>
      <div className="mt-auto pt-5">
        <CtaLink href={tier.href} className="glass-button glass-button--primary w-full">{tier.cta}</CtaLink>
      </div>
    </article>
  )
}

export function CompanyHarnessPricing() {
  const { h2, body, line, tiers, faqs } = DELIVERY_ENGINE_PRICING

  return (
    <section id="company-harness-pricing" className="py-20 px-6" aria-labelledby="company-harness-pricing-h">
      <div className="mx-auto max-w-7xl">
        <div className="mx-auto max-w-3xl text-center">
          <span className="section-eyebrow font-tech">[ PRICING // AI-NATIVE OPERATIONS ]</span>
          <h2 id="company-harness-pricing-h" className="mt-3">{h2}</h2>
          <p className="mt-4 text-lg text-muted-foreground">{body}</p>
        </div>

        <div className="mt-10 rounded-2xl border border-[#0D4A36]/25 bg-[#F7FAF8] p-6 md:p-8">
          <div className="flex flex-wrap items-end justify-between gap-3">
            <div>
              <p className="font-tech text-[10px] uppercase tracking-wide text-[#0D4A36]">Step 0 · Free diagnostic</p>
              <h3 className="mt-2 text-xl font-semibold">Start with a free diagnostic. It scores both halves of your AI-Native Operations.</h3>
            </div>
            <Link href="/diagnostics" className="text-[13px] font-semibold text-[#0D4A36] underline underline-offset-4">All diagnostics →</Link>
          </div>
          <div className="mt-4 grid gap-3 sm:grid-cols-2">
            {FREE_DIAGNOSTICS.map((item) => (
              <Link key={item.name} href={item.href} className="rounded-xl border border-slate-200 bg-white p-4 transition hover:border-[#0D4A36]/40">
                <p className="text-[13.5px] font-semibold text-slate-900">{item.name}</p>
                <p className="mt-1 text-[12.5px] leading-relaxed text-muted-foreground">{item.body}</p>
                <p className="mt-2 font-tech text-[10px] uppercase tracking-wide text-[#0D4A36]">Free →</p>
              </Link>
            ))}
          </div>
        </div>

        <div className="mt-14">
          <div className="mx-auto max-w-3xl text-center">
            <span className="section-eyebrow font-tech">{line.eyebrow}</span>
            <h3 className="mt-3 text-2xl font-semibold md:text-3xl">{line.title} <span className="text-muted-foreground">· {line.tagline}</span></h3>
            <p className="mt-3 text-[15px] leading-relaxed text-muted-foreground">{line.body}</p>
          </div>
          <div className="mt-8 grid gap-6 md:grid-cols-2">
            {tiers.map((tier) => <TierCard key={tier.name} tier={tier} />)}
          </div>
          <p className="mx-auto mt-6 max-w-3xl text-center text-[13px] leading-relaxed text-slate-500">Every build is scoped and quoted in writing. You own the Company Brain, the Company Harness configuration, the app code and the infrastructure. Retainers are optional.</p>
        </div>

        <div className="mt-12 mx-auto max-w-4xl">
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
