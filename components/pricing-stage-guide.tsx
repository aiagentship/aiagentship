const stages = [
  {
    name: 'Startups / Boutique Firms',
    price: '$5,000 + $500/mo',
    body: 'One Workflow or Department Sprint: a single high-leakage workflow, one Domain-Trained Expert Agent, governed connectors, and Slack or Telegram approvals. Live in two weeks.',
    href: '/diagnostics/billable-hour-leak',
    cta: 'Get My Billable-Hour Recovery Plan →',
  },
  {
    name: 'Growth Businesses',
    price: '$12,000 to $25,000 + usage',
    body: 'The Multi-Department Operating System across Project Ops, Accounting, HR / People Ops, and Sales Ops, with the full 8-Layer Harness and team onboarding.',
    href: '/diagnostics/billable-hour-leak',
    cta: 'Get My Billable-Hour Recovery Plan →',
  },
  {
    name: 'Enterprises',
    price: 'Managed runtime + volume tiers',
    body: 'Heavy usage drops to $2.50 per 1M tokens from 500M and $1 per 1M above 2B, with private VPC options and 24/7 runtime monitoring.',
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
