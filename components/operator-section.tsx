import { SITE_TTV } from '@/lib/site-content'

const SKILLS = [
  ['Choose the question', 'Pick recurring research with a named owner, baseline, and useful first brief.'],
  ['Map the method', 'Capture trusted sources, expert judgment, output format, and approval rules.'],
  ['Configure agents', 'Connect bounded tools; assign source finding, evidence extraction, and drafting tasks.'],
  ['Review real work', 'Test citations, gaps, and conclusions with the experts who will use the brief.'],
  ['Make it repeatable', 'Train the owner, record corrections, and retest before expanding to more questions.'],
]
export function OperatorSection() {
  return <section id="operator" className="px-6"><div className="mx-auto max-w-7xl space-y-10">
    <div className="grid lg:grid-cols-2 gap-8 items-start"><div><p className="section-eyebrow mb-4">{SITE_TTV.eyebrow}</p><h2>{SITE_TTV.headline}</h2><p className="text-muted-foreground mt-5">{SITE_TTV.introduction}</p></div><article className="glass-panel p-6 sm:p-8"><h3 className="text-xl font-semibold">What is a Forward-Deployed Operator?</h3><p className="text-muted-foreground mt-4">The FDO is the operator behind your research engine: part workflow designer, part hands-on builder, and part adoption partner. They work with your people to turn a valuable research question into a working system and a reviewed result.</p><p className="text-sm text-muted-foreground mt-4">{SITE_TTV.method}</p></article></div>
    <div><p className="text-muted-foreground mb-4">{SITE_TTV.measurement}</p><p className="text-sm text-muted-foreground mb-6">{SITE_TTV.followThrough}</p><h3 className="text-2xl font-semibold mb-6">How the operator gets to the first accepted insight.</h3><div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">{SKILLS.map(([title, detail], i) => <article key={title} className="glass-inset p-6"><p className="section-eyebrow mb-3">0{i + 1}</p><h4 className="text-lg font-semibold">{title}</h4><p className="text-sm text-muted-foreground mt-3">{detail}</p></article>)}</div></div>
  </div></section>
}
