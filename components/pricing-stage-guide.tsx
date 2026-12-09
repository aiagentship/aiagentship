const stages = [
  {
    name: 'Startups / Boutique Firms',
    price: '$2,500 + $500/mo',
    body: 'Start with the fixed Company Brain deployment and optional FinOps Care. One high-value workflow, live in 5-7 days, to scale Service-as-Software fast without linear headcount.',
    href: '/audits/billable-hour-leak',
    cta: 'Get My Billable-Hour Leak Audit →',
  },
  {
    name: 'Growth Businesses',
    price: 'Layer on Expert Agents',
    body: 'Add departmental Domain-Trained Expert Agents on the Company Harness once the first workflow proves quality, approval flow, and cost per completed task.',
    href: '/audits/billable-hour-leak',
    cta: 'Get My Billable-Hour Leak Audit → →',
  },
  {
    name: 'Enterprises',
    price: 'Private VPC Scope',
    body: 'Deploy private VPC Company Harnesses with Model Router, Precision RAG & Fine-Tuning, broader MCP governance, and Agentic Document Processing across departments.',
    href: '/audits/billable-hour-leak',
    cta: 'Scope Enterprise Architecture (60s) →',
  },
]

export function PricingStageGuide() {
  return (
    <section className="py-20 px-6" aria-labelledby="stage-guide-h">
      <div className="mx-auto max-w-7xl rounded-2xl border border-slate-200 bg-white p-6 shadow-sm md:p-10">
        <span className="section-eyebrow">Segments</span>
        <h2 id="stage-guide-h" className="mt-3">Built for Every Stage</h2>
        <p className="mt-3 max-w-3xl text-[15px] leading-relaxed text-muted-foreground">Forward Deployed Operators deploy across Startups, Growth Businesses, and Enterprises in all 24 verticals.</p>
        <div className="mt-8 grid gap-5 md:grid-cols-3">
          {stages.map((stage) => (
            <article key={stage.name} className="flex flex-col rounded-xl border border-slate-200 bg-white p-6 shadow-sm">
              <h3 className="text-lg font-semibold">{stage.name}</h3>
              <p className="mt-2 text-[12px] font-semibold uppercase tracking-wide text-slate-500">{stage.price}</p>
              <p className="mt-3 flex-1 text-[14px] leading-relaxed text-muted-foreground">{stage.body}</p>
              <a href={stage.href} className="glass-button mt-5">{stage.cta}</a>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}
