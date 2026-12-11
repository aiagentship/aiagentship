const stages = [
  {
    name: 'RECOVER · Revenue Recovery',
    price: 'Map $10,000 → Sprint from $25,000',
    body: 'Recover billable revenue you already earned: unlogged time, unbilled scope, missing client inputs, write-downs, and slow collections. Start with the free Leak Scan, then a credited Recovery Map.',
    href: '/diagnostics/billable-hour-leak',
    cta: 'Run the Free Leak Scan →',
  },
  {
    name: 'DELIVER · Agent-Led Departments',
    price: 'Map $7,500 → Pilot from $30,000',
    body: 'Run one department at software speed: capacity mapping, two to three domain-trained agents, eval sets, and human approval gates. Priced per department, not per seat.',
    href: '/diagnostics',
    cta: 'Find Your Delivery Bottleneck →',
  },
  {
    name: 'ENTERPRISE · Client-to-Cash OS',
    price: 'Custom scope + runtime',
    body: 'Firm-wide deployment across departments, private VPC, custom connectors, dedicated forward-deployed engineering, and volume token tiers down to $1 per 1M above 2B.',
    href: '/pricing',
    cta: 'See Enterprise Terms →',
  },
]

export function PricingStageGuide() {
  return (
    <section className="py-20 px-6" aria-labelledby="stage-guide-h">
      <div className="mx-auto max-w-7xl rounded-2xl border border-slate-200 bg-white p-6 shadow-sm md:p-10">
        <span className="section-eyebrow">Engagements</span>
        <h2 id="stage-guide-h" className="mt-3">Built for Every Engagement</h2>
        <p className="mt-3 max-w-3xl text-[15px] leading-relaxed text-muted-foreground">Forward Deployed Operators deploy across recovery and delivery engagements in all 24 verticals.</p>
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
