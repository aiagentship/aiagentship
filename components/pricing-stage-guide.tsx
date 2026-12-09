const stages = [
  {
    name: 'Startups / Boutique Firms',
    price: 'Build + $1 / 1M tokens',
    body: 'Start with the Phase 01 infrastructure build, then run the managed runtime at $1 per 1M tokens with a $250/mo minimum. One high-value workflow, live in one week.',
    href: '/diagnostics/billable-hour-leak',
    cta: 'Get My Billable-Hour Recovery Plan →',
  },
  {
    name: 'Growth Businesses',
    price: 'Scale token volume',
    body: 'Layer departmental Expert Agents on the same Harness. Token volume grows with the work, and context caching plus smart routing keep the direct API bill down.',
    href: '/diagnostics/billable-hour-leak',
    cta: 'Get My Billable-Hour Recovery Plan →',
  },
  {
    name: 'Enterprises',
    price: 'Private VPC + volume tiers',
    body: 'Deploy private VPC Company Harnesses with Model Router, Precision RAG and Fine-Tuning, broader MCP governance, and enterprise volume tiers at 1B+ tokens per month.',
    href: '/diagnostics/billable-hour-leak',
    cta: 'Get My Billable-Hour Recovery Plan →',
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
