import { AUDIT_SECTION, PRICING, FAQS, FINAL_CTA, CTAS, GUARDRAILS } from '@/lib/offer'
import { pricingStructuredData, serializeJsonLd } from '@/lib/site-discovery'
import { AuditForm } from '@/components/audit-form'
import { TrackLink } from '@/components/track-link'

export function AuditSection() {
  return (
    <section id="audit" aria-labelledby="audit-h">
      <div className="mx-auto max-w-7xl px-6">
        <div className="glass-panel glass-strong grid gap-10 p-8 md:grid-cols-2 md:p-12">
          <div>
            <span className="section-eyebrow">{AUDIT_SECTION.eyebrow}</span>
            <h2 id="audit-h" className="mt-3">{AUDIT_SECTION.h2}</h2>
            <p className="mt-5 text-lg leading-relaxed text-muted-foreground">{AUDIT_SECTION.body}</p>
          </div>
          <div className="flex flex-col justify-center">
            <AuditForm id="audit-section" />
          </div>
        </div>
      </div>
    </section>
  )
}

export function PricingSection() {
  return (
    <section id="pricing" aria-labelledby="pricing-h">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: serializeJsonLd(pricingStructuredData()) }} />
      <div className="mx-auto max-w-7xl px-6">
        <div className="section-head">
          <span className="section-eyebrow">Pricing</span>
          <h2 id="pricing-h">{PRICING.h2}</h2>
        </div>
        <div className="grid gap-6 lg:grid-cols-3">
          {PRICING.plans.map((plan, index) => (
            <div key={plan.id} className={`glass-panel p-8 md:p-10 ${index === 1 ? 'glass-strong' : ''}`}>
              <div className="flex flex-wrap items-start justify-between gap-4">
                <div>
                  <h3 className="text-xl font-semibold">{plan.name}</h3>
                  <p className="mt-2 max-w-md text-[15px] leading-relaxed text-muted-foreground">{plan.purpose}</p>
                </div>
                <div className="text-right">
                  <div className="text-3xl font-bold tracking-tight">{plan.price}</div>
                  <p className="mt-1 text-[12.5px] text-text-dim">{plan.pricingLogic}</p>
                </div>
              </div>
              <p className="mt-4 text-[13px] font-medium text-text-dim">Best for: {plan.bestFor}</p>
              <ul className="pricing-dots mt-8">
                {plan.includes.map((item) => (
                  <li key={item} className="pricing-dots__item text-[15px] leading-relaxed text-muted-foreground">
                    {item}
                  </li>
                ))}
              </ul>
              <TrackLink
                href={plan.ctaUrl}
                event="pricing_cta_click"
                properties={{ plan: plan.id, price: plan.price }}
                className={`glass-button mt-8 w-full ${index === 1 ? 'glass-button--primary' : ''}`}
              >
                {plan.cta}
              </TrackLink>
            </div>
          ))}
        </div>
        <p className="mt-6 max-w-3xl text-[13.5px] leading-relaxed text-text-dim">{PRICING.footnote}</p>
      </div>
    </section>
  )
}

export function FaqSection() {
  return (
    <section id="faq" aria-labelledby="faq-h">
      <div className="mx-auto max-w-7xl px-6">
        <div className="section-head">
          <span className="section-eyebrow">FAQ</span>
          <h2 id="faq-h">Questions about AI-native organizations, answered.</h2>
        </div>
        <div className="mx-auto max-w-3xl">
          {FAQS.map((item) => (
            <details key={item.q} className="glass-panel glass-faq-item">
              <summary className="flex w-full cursor-pointer list-none items-center justify-between gap-4 px-6 py-5 text-[16px] font-semibold">
                {item.q}
                <span aria-hidden="true" className="text-text-dim">+</span>
              </summary>
              <div className="px-6 pb-6 text-[15.5px] leading-relaxed text-muted-foreground">{item.a}</div>
            </details>
          ))}
        </div>
        <p className="mx-auto mt-6 max-w-3xl text-[13px] text-text-dim">
          <strong>Claims discipline:</strong> {GUARDRAILS.neverClaim.join(' · ')}. We never claim these.
        </p>
      </div>
    </section>
  )
}

export function FinalCta() {
  return (
    <section id="contact" aria-labelledby="final-cta-h">
      <div className="mx-auto max-w-7xl px-6">
        <div className="glass-panel glass-strong p-10 text-center md:p-16">
          <h2 id="final-cta-h" className="mx-auto max-w-3xl">{FINAL_CTA.h2}</h2>
          <p className="mx-auto mt-6 max-w-2xl text-lg leading-relaxed text-muted-foreground">
            {FINAL_CTA.subheadline}
          </p>
          <div className="mt-9 flex flex-wrap items-center justify-center gap-3">
            <TrackLink href={CTAS.booking.url} event="booking_click" properties={{ location: 'final_cta' }} className="glass-button glass-button--primary">
              {CTAS.booking.label}
            </TrackLink>
            <TrackLink href={CTAS.primary.url} event="cta_click" properties={{ location: 'final_cta', label: CTAS.primary.label }} className="glass-button">
              {CTAS.primary.label}
            </TrackLink>
          </div>
        </div>
      </div>
    </section>
  )
}
