import Link from 'next/link'
import { COMPANY_HARNESS_PRICING } from '@/lib/offer'

const AUDIT_HREF = '/billable-hour-leak-audit'

export function CompanyHarnessPricing() {
  const { tiers, runtime, financialFootnote, roi, faqs } = COMPANY_HARNESS_PRICING

  return (
    <section id="company-harness-pricing" className="py-20 px-6" aria-labelledby="company-harness-pricing-h">
      <div className="mx-auto max-w-7xl">
        <div className="mx-auto max-w-3xl text-center">
          <span className="section-eyebrow font-tech">[ PRICING // FORWARD-DEPLOYED INTEGRATION ]</span>
          <h2 id="company-harness-pricing-h" className="mt-3">{COMPANY_HARNESS_PRICING.h2}</h2>
          <p className="mt-4 text-lg text-muted-foreground">{COMPANY_HARNESS_PRICING.body}</p>
        </div>

        <div className="mt-12">
          <p className="font-tech text-[11px] uppercase tracking-wide text-slate-500">Part A · One-time deployment and build · Client-owned infrastructure</p>
          <div className="mt-4 grid gap-5 lg:grid-cols-2">
            {tiers.map((tier) => (
              <article key={tier.name} className={`rounded-2xl border bg-white p-6 shadow-sm md:p-8 ${tier.popular ? 'border-slate-900' : 'border-slate-200'}`}>
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <span className="font-tech rounded-full border border-slate-200 bg-slate-50 px-2.5 py-1 text-[10px] text-slate-600">{tier.badge}</span>
                  {tier.popular && <span className="font-tech text-[10px] text-[#0D4A36]">SYS.READY</span>}
                </div>
                <h3 className="mt-4 text-xl font-semibold">{tier.name}</h3>
                <p className="mt-2 text-2xl font-bold tracking-tight">{tier.price}</p>
                <p className="mt-1 text-[12px] font-semibold uppercase tracking-wide text-slate-500">{tier.meta}</p>
                <p className="mt-3 text-[14px] leading-relaxed text-muted-foreground">{tier.body}</p>
                <p className="mt-3 rounded-xl border border-slate-200 bg-slate-50 p-3 text-[13px] leading-relaxed text-slate-600"><strong>Best for:</strong> {tier.bestFor}</p>
                <ul className="mt-4 space-y-1.5 text-[13.5px] leading-relaxed text-muted-foreground">
                  {tier.includes.map((item) => <li key={item} className="flex gap-2"><span aria-hidden="true" className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-[#0D4A36]" />{item}</li>)}
                </ul>
                <p className="mt-4 text-[12.5px] text-slate-500">{tier.monthly}</p>
                <Link href={AUDIT_HREF} className="glass-button glass-button--primary mt-5 w-full">{tier.cta}</Link>
              </article>
            ))}
          </div>
        </div>

        <div className="mt-12 rounded-2xl border border-slate-200 bg-white p-6 shadow-sm md:p-8">
          <p className="font-tech text-[11px] uppercase tracking-wide text-slate-500">Part B · Ongoing retainer</p>
          <div className="mt-3 flex flex-wrap items-end justify-between gap-4">
            <div>
              <h3 className="text-xl font-semibold">{runtime.name}</h3>
              <p className="mt-2 text-3xl font-bold tracking-tight">{runtime.price}</p>
            </div>
            <span className="font-tech rounded-full border border-[#0D4A36]/30 bg-[#F7FAF8] px-3 py-1 text-[10px] text-[#0D4A36]">MANAGED_RUNTIME // OPTIONAL</span>
          </div>
          <p className="mt-3 max-w-3xl text-[14px] leading-relaxed text-muted-foreground">{runtime.included}</p>

          <div className="mt-6">
            <p className="font-tech text-[10px] uppercase tracking-wide text-slate-500">Monthly usage tier breakdown</p>
            <div className="mt-2 grid gap-2 sm:grid-cols-2 lg:grid-cols-4">
              <div className="rounded-xl border border-[#0D4A36]/30 bg-[#F7FAF8] p-4">
                <p className="text-[10px] font-semibold uppercase tracking-wide text-[#0D4A36]">Included</p>
                <p className="mt-1 text-base font-bold">Up to 100M</p>
                <p className="text-[12px] text-slate-600">tokens in the $500/mo base</p>
              </div>
              {runtime.overage.map((tier) => (
                <div key={tier.range} className="rounded-xl border border-slate-200 bg-slate-50 p-4">
                  <p className="text-[10px] font-semibold uppercase tracking-wide text-slate-500">{tier.range}</p>
                  <p className="mt-1 text-base font-bold">{tier.price}</p>
                  <p className="text-[12px] text-slate-600">pay as you go</p>
                </div>
              ))}
            </div>
          </div>

          <div className="mt-6 grid gap-2 md:grid-cols-2">
            {runtime.includes.map((item) => <p key={item} className="flex gap-2 rounded-xl border border-slate-200 p-3 text-[13px] leading-relaxed text-slate-700"><span aria-hidden="true" className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-[#0D4A36]" />{item}</p>)}
          </div>

          <p className="mt-5 rounded-xl border border-slate-200 bg-slate-50 p-4 text-[13px] leading-relaxed text-slate-600"><strong>Self-hosted option:</strong> {runtime.selfHosted}</p>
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
          <p className="mt-4 rounded-xl border border-slate-200 bg-slate-50 p-4 text-[13.5px] font-semibold text-slate-700">The $500/month retainer is {roi.anchor}</p>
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
