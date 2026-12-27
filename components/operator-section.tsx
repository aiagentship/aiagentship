import { SITE_OPERATOR_COPY } from '@/lib/site-content'

const SKILLS = [
  ['Identify the Bottleneck', 'Embed with your firm to find the single operational constraint capping capacity.'],
  ['Install the Stack', 'Deploy Company Brain, Company Harness, and Agent Factory in your environment.'],
  ['Mint Agent Jobs', 'Create governed digital roles deployed directly at your bottleneck.'],
  ['Train via HITL', 'Approve · Edit · Reject in Slack/Telegram feeds back into SKILL.md and eval sets.'],
  ['Scale Capacity', 'Add Agent Jobs as throughput gains materialize, without linear headcount.'],
]
export function OperatorSection() {
  return <section id="operator" className="px-6"><div className="mx-auto max-w-7xl space-y-10">
    <div className="grid lg:grid-cols-2 gap-8 items-start"><div><p className="section-eyebrow mb-4">{SITE_OPERATOR_COPY.eyebrow}</p><h2>{SITE_OPERATOR_COPY.headline}</h2><p className="text-muted-foreground mt-5">{SITE_OPERATOR_COPY.introduction}</p></div><article className="glass-panel p-6 sm:p-8"><h3 className="text-xl font-semibold">{SITE_OPERATOR_COPY.roleQuestion}</h3><p className="text-muted-foreground mt-4">{SITE_OPERATOR_COPY.roleAnswer}</p></article></div>
    <div><h3 className="text-2xl font-semibold mb-6">How the Forward-Deployed Architect works with your firm.</h3><div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">{SKILLS.map(([title, detail], i) => <article key={title} className="glass-inset p-6"><p className="section-eyebrow mb-3">0{i + 1}</p><h4 className="text-lg font-semibold">{title}</h4><p className="text-sm text-muted-foreground mt-3">{detail}</p></article>)}</div></div>
  </div></section>
}
