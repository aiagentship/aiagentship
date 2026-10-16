import { SITE_TTV } from '@/lib/site-content'

const SKILLS = [
  ['Define value', 'Choose one workflow, its owner, the baseline, and the first result worth reaching.'],
  ['Remove blockers', 'Prepare the knowledge, data, access, and decisions the workflow needs.'],
  ['Build the system', 'Configure the workspace, instructions, tools, permissions, and human review.'],
  ['Verify the result', 'Test real work against agreed standards and document the evidence of value.'],
  ['Make it repeatable', 'Train the owner, record exceptions, and improve the workflow before expanding.'],
]
export function OperatorSection() {
  return <section id="operator" className="px-6"><div className="mx-auto max-w-7xl space-y-10">
    <div className="grid lg:grid-cols-2 gap-8 items-start"><div><p className="section-eyebrow mb-4">{SITE_TTV.eyebrow}</p><h2>{SITE_TTV.headline}</h2><p className="text-muted-foreground mt-5">{SITE_TTV.introduction}</p></div><article className="glass-panel p-6 sm:p-8"><h3 className="text-xl font-semibold">What is a Forward-Deployed Operator?</h3><p className="text-muted-foreground mt-4">An FDO works inside the business to turn an AI opportunity into a working, adopted workflow. Their focus is Time-to-Value (TTV): understanding the work, configuring the system, and helping people adopt it so the team can reach a verified result and repeat it.</p><p className="text-sm text-muted-foreground mt-4">{SITE_TTV.method}</p></article></div>
    <div><p className="text-muted-foreground mb-4">{SITE_TTV.measurement}</p><p className="text-sm text-muted-foreground mb-6">{SITE_TTV.followThrough}</p><h3 className="text-2xl font-semibold mb-6">How an FDO works toward shorter TTV.</h3><div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">{SKILLS.map(([title, detail], i) => <article key={title} className="glass-inset p-6"><p className="section-eyebrow mb-3">0{i + 1}</p><h4 className="text-lg font-semibold">{title}</h4><p className="text-sm text-muted-foreground mt-3">{detail}</p></article>)}</div></div>
  </div></section>
}
