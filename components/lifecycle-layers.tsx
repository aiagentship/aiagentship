import type { CSSProperties } from 'react'

const lifecycles = [
  {
    name: 'Client lifecycle',
    color: '#8FB8DC',
    steps: ['Request', 'Proposal', 'Intake', 'Onboarding', 'Approvals', 'Renewal'],
    agent: 'Client Input Recovery Agent',
    job: 'Captures every request, collects missing inputs, and routes complete work.',
  },
  {
    name: 'Delivery lifecycle',
    color: '#9AD9A8',
    steps: ['Brief', 'Work', 'Review', 'Deliverable', 'Revision', 'Completion'],
    agent: 'Delivery Control Agent',
    job: 'Owns the task record, version, dependency, blocker, and status.',
  },
  {
    name: 'Revenue lifecycle',
    color: '#C9A6E8',
    steps: ['Time capture', 'Scope change', 'Invoice', 'Collections', 'Cash'],
    agent: 'Billing Readiness Agent',
    job: 'Turns approved work into billing evidence and follows up on receivables.',
  },
]

export function LifecycleLayers() {
  return (
    <section className="py-20 px-6" aria-labelledby="lifecycle-h">
      <div className="mx-auto max-w-7xl rounded-2xl border border-slate-200 bg-white p-6 shadow-sm md:p-10">
        <span className="section-eyebrow font-tech">[ SERVICE AS SOFTWARE ]</span>
        <h2 id="lifecycle-h" className="mt-3">Three lifecycles, one operating system.</h2>
        <p className="mt-3 max-w-4xl text-[15px] leading-relaxed text-muted-foreground">The client lifecycle, the delivery lifecycle and the revenue lifecycle meet in one operating system. Agents sit at each handoff so work does not wait, scope does not slip, and billing does not lag. That is how a service firm becomes a Service-as-Software business: expertise delivered like software, without linear headcount.</p>
        <div className="mt-8 space-y-3">
          {lifecycles.map((lifecycle) => (
            <article key={lifecycle.name} className="rounded-xl border border-slate-200 bg-white p-5 shadow-sm" style={{ '--lifecycle-color': lifecycle.color } as CSSProperties}>
              <div className="flex flex-wrap items-center justify-between gap-2">
                <h3 className="text-base font-semibold">{lifecycle.name}</h3>
                <span className="rounded-full border border-slate-200 bg-slate-50 px-2.5 py-1 text-[10.5px] font-semibold text-slate-600">{lifecycle.agent}</span>
              </div>
              <div className="mt-3 flex flex-wrap items-center gap-1.5">
                {lifecycle.steps.map((step, index) => (
                  <span key={step} className="flex items-center gap-1.5">
                    <span className="rounded-full border border-slate-200 px-2.5 py-1 text-[11.5px] font-medium text-slate-700" style={{ background: index === 0 ? 'color-mix(in srgb, var(--lifecycle-color) 12%, white)' : undefined }}>{step}</span>
                    {index < lifecycle.steps.length - 1 && <span aria-hidden="true" className="text-slate-300">→</span>}
                  </span>
                ))}
              </div>
              <p className="mt-3 text-[13px] leading-relaxed text-muted-foreground">{lifecycle.job}</p>
            </article>
          ))}
        </div>
        <p className="mt-5 text-[12.5px] font-semibold text-slate-500">Every handoff is a place where billable time, documents, or cash can disappear. The Harness puts an owner and an approval there.</p>
      </div>
    </section>
  )
}
