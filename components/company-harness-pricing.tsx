import Link from 'next/link'
import { COMPANY_HARNESS_PRICING, DELIVERY_PRICING, FREE_DIAGNOSTICS } from '@/lib/offer'

type Tier = {
  name: string
  badge: string
  price: string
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
        {tier.popular && <span className="font-tech text-[10px] text-[#0D4A36]">SYS.READY</span>}
      </div>
      <h4 className="mt-4 text-xl font-semibold">{tier.name}</h4>
      <p className="mt-2 text-2xl font-bold tracking-tight">{tier.price}</p>
      <p className="mt-1 text-[12px] font-semibold uppercase tracking-wide text-slate-500">{tier.meta}</p>
      <p className="mt-3 text-[14px] leading-relaxed text-muted-foreground">{tier.body}</p>
      <p className="mt-3 rounded-xl border border-slate-200 bg-slate-50 p-3 text-[13px] leading-relaxed text-slate-600"><strong>Best for:</strong> {tier.bestFor}</p>
      <ul className="mt-4 space-y-1.5 text-[13.5px] leading-relaxed text-muted-foreground">
        {tier.includes.map((item) => <li key={item} className="flex gap-2"><span aria-hidden="true" className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-[#0D4A36]" />{item}</li>)}
      </ul>
      <p className="mt-4 text-[12.5px] text-slate-500">{tier.monthly}</p>
      <div className="mt-auto pt-5">
        <CtaLink href={tier.href} className="glass-button glass-button--primary w-full">{tier.cta}</CtaLink>
      </div>
    </article>
  )
}

function OfferLine({ eyebrow, title, tagline, body, tiers }: { eyebrow: string; title: string; tagline: string; body: string; tiers: readonly Tier[] }) {
  return (
    <div className="mt-14">
      <div className="mx-auto max-w-3xl text-center">
        <span className="section-eyebrow font-tech">{eyebrow}</span>
        <h3 className="mt-3 text-2xl font-semibold md:text-3xl">{title} <span className="text-muted-foreground">· {tagline}</span></h3>
        <p className="mt-3 text-[15px] leading-relaxed text-muted-foreground">{body}</p>
      </div>
      <div className="mt-6 grid gap-5 lg:grid-cols-3">
        {tiers.map((tier) => <TierCard key={tier.name} tier={tier} />)}
      </div>
    </div>
  )
}

export function CompanyHarnessPricing() {
  const { h2, body, tiers, runtime, financialFootnote, roi, faqs } = COMPANY_HARNESS_PRICING

  return (
    <section id="company-harness-pricing" className="py-20 px-6" aria-labelledby="company-harness-pricing-h">
      <div className="mx-auto max-w-7xl">
        <div className="mx-auto max-w-3xl text-center">
          <span className="section-eyebrow font-tech">[ PRICING // RECOVER + DELIVER ]</span>
          <h2 id="company-harness-pricing-h" className="mt-3">{h2}</h2>
          <p className="mt-4 text-lg text-muted-foreground">{body}</p>
        </div>

        <div className="mt-10 rounded-2xl border border-[#0D4A36]/25 bg-[#F7FAF8] p-6 md:p-8">
          <div className="flex flex-wrap items-end justify-between gap-3">
            <div>
              <p className="font-tech text-[10px] uppercase tracking-wide text-[#0D4A36]">Step 0 · Free diagnostic</p>
              <h3 className="mt-2 text-xl font-semibold">Find your leak before you buy anything.</h3>
            </div>
            <Link href="/diagnostics" className="text-[13px] font-semibold text-[#0D4A36] underline underline-offset-4">All diagnostics →</Link>
          </div>
          <div className="mt-4 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
            {FREE_DIAGNOSTICS.map((item) => (
              <Link key={item.name} href={item.href} className="rounded-xl border border-slate-200 bg-white p-4 transition hover:border-[#0D4A36]/40">
                <p className="text-[13.5px] font-semibold text-slate-900">{item.name}</p>
                <p className="mt-1 text-[12.5px] leading-relaxed text-muted-foreground">{item.body}</p>
                <p className="mt-2 font-tech text-[10px] uppercase tracking-wide text-[#0D4A36]">60 seconds · Free →</p>
              </Link>
            ))}
          </div>
        </div>

        <OfferLine
          eyebrow="[ RECOVER // REVENUE LEAKAGE ]"
          title="RECOVER"
          tagline="Every earned dollar, collected."
          body="For firms losing billable revenue between client requests, delivery, and invoicing. Start with a Map, prove it with a Sprint, then let us run the Desk."
          tiers={tiers}
        />

        <OfferLine
          eyebrow="[ DELIVER // AGENT-LED DEPARTMENTS ]"
          title="DELIVER"
          tagline="From people-led to agent-led."
          body={DELIVERY_PRICING.body}
          tiers={DELIVERY_PRICING.tiers}
        />

        <div className="mt-14 rounded-2xl border border-slate-200 bg-white p-6 shadow-sm md:p-8">
          <p className="font-tech text-[11px] uppercase tracking-wide text-slate-500">Part B · Ongoing runtime</p>
          <div className="mt-3 flex flex-wrap items-end justify-between gap-4">
            <div>
              <h3 className="text-xl font-semibold">{runtime.name}</h3>
              <p className="mt-2 text-3xl font-bold tracking-tight">{runtime.price}</p>
            </div>
            <span className="font-tech rounded-full border border-[#0D4A36]/30 bg-[#F7FAF8] px-3 py-1 text-[10px] text-[#0D4A36]">MANAGED_RUNTIME // OPTIONAL</span>
          </div>
          <p className="mt-3 max-w-3xl text-[14px] leading-relaxed text-muted-foreground">{runtime.included}</p>
          <p className="mt-3 max-w-3xl rounded-xl border border-[#0D4A36]/25 bg-[#F7FAF8] p-4 text-[13.5px] leading-relaxed text-slate-700"><strong>$500/mo is infrastructure only:</strong> token governance, MCP uptime and SKILL.md retraining for teams that self-operate the Harness. The Recovery Desk ($7,500+/mo) and Delivery Desk ($10,000+/mo) include full forward-deployed operations, and the runtime fee is already included in both.</p>

          <div className="mt-6">
            <p className="font-tech text-[10px] uppercase tracking-wide text-slate-500">Monthly usage tier breakdown</p>
            <div className="mt-2 grid gap-2 sm:grid-cols-2 lg:grid-cols-4">
              {runtime.overage.map((tier, index) => (
                <div key={tier.range} className={index === 0 ? 'rounded-xl border border-[#0D4A36]/30 bg-[#F7FAF8] p-4' : 'rounded-xl border border-slate-200 bg-slate-50 p-4'}>
                  <p className={`text-[10px] font-semibold uppercase tracking-wide ${index === 0 ? 'text-[#0D4A36]' : 'text-slate-500'}`}>{index === 0 ? 'Included' : tier.range}</p>
                  <p className="mt-1 text-base font-bold">{tier.price}</p>
                  <p className="text-[12px] text-slate-600">{index === 0 ? 'up to 100M tokens' : 'pay as you go'}</p>
                </div>
              ))}
            </div>
          </div>

          <div className="mt-6 grid gap-2 md:grid-cols-2">
            {runtime.includes.map((item) => <p key={item} className="flex gap-2 rounded-xl border border-slate-200 p-3 text-[13px] leading-relaxed text-slate-700"><span aria-hidden="true" className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-[#0D4A36]" />{item}</p>)}
          </div>

          <p className="mt-5 rounded-xl border border-slate-200 bg-slate-50 p-4 text-[13px] leading-relaxed text-slate-600"><strong>Self-hosted option:</strong> {runtime.selfHosted}</p>
          <p className="mt-4 text-[13px] leading-relaxed text-slate-600"><strong>Firm-wide or private VPC?</strong> The Client-to-Cash OS and Agent Factory are scoped custom, with dedicated forward-deployed engineering. <a href="https://cal.com/rajivbhusalapp/ai-recovery-plan-call" target="_blank" rel="noopener noreferrer" className="font-semibold text-[#0D4A36] underline underline-offset-4">Book an architecture call →</a></p>
        </div>

        <div className="mt-6 rounded-2xl border border-[#0D4A36]/25 bg-[#F7FAF8] p-6">
          <p className="font-tech text-[10px] uppercase tracking-wide text-[#0D4A36]">Billing note</p>
          <p className="mt-2 text-[14px] leading-relaxed text-slate-700">{financialFootnote}</p>
        </div>

        <div className="mt-14 rounded-2xl border border-slate-200 bg-white p-6 shadow-sm md:p-8">
          <span className="section-eyebrow font-tech">[ ROI ANCHOR ]</span>
          <h3 className="mt-2 text-2xl font-semibold">{roi.h2}</h3>
          <p className="mt-2 text-[14px] text-muted-foreground">{roi.body}</p>
          <div className="mt-5 overflow-x-auto rounded-xl border border-slate-200">
            <table className="w-full min-w-[640px] text-left text-[13.5px]">
              <thead><tr className="border-b border-slate-200 bg-slate-50"><th className="p-3"> </th><th className="p-3">Hiring 1 full-time AI / automation engineer</th><th className="p-3">AI Agentship managed integration + Harness</th></tr></thead>
              <tbody>
                {roi.rows.map((row) => (
                  <tr key={row.label} className="border-b border-slate-200 last:border-0">
                    <td className="p-3 font-semibold">{row.label}</td>
                    <td className="p-3 text-muted-foreground">{row.inHouse}</td>
                    <td className="p-3 text-muted-foreground">{row.agentship}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <p className="mt-4 rounded-xl border border-slate-200 bg-slate-50 p-4 text-[13.5px] font-semibold text-slate-700">{roi.anchor}</p>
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
