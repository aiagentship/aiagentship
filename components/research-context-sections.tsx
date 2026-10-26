import { SITE_RESEARCH_EXAMPLES } from '@/lib/site-content'

export function WhereItRunsSection() {
  return <section id="deployment" className="relative px-6 py-16 border-t border-hairline bg-surface/20">
    <div className="mx-auto max-w-7xl">
      <article className="glass-inset p-6 sm:p-8">
        <h2 className="text-2xl sm:text-3xl font-semibold tracking-tight">On your infrastructure or ours.</h2>
        <p className="text-muted-foreground mt-3">Firms with sensitive client data can keep everything in their own environment.</p>
      </article>
    </div>
  </section>
}

export function ResearchExamplesSection() {
  return <section id="examples" className="relative py-24 px-6 border-t border-hairline">
    <div className="mx-auto max-w-7xl">
      <div className="max-w-2xl mb-10">
        <p className="section-eyebrow mb-4">Examples, not client results</p>
        <h2>Examples of research systems</h2>
        <p className="text-muted-foreground mt-5">Illustrative workflows show the kind of recurring research an organization could configure.</p>
      </div>
      <div className="grid md:grid-cols-2 gap-4">
        {SITE_RESEARCH_EXAMPLES.map(example => <article key={example.title} className="glass-panel glass-interactive p-6 sm:p-8">
          <h3 className="text-xl font-semibold">{example.title}</h3>
          <p className="text-sm text-accent mt-2">For a {example.audience.toLowerCase()}</p>
          <dl className="mt-5 space-y-4">
            <div><dt className="text-xs font-mono uppercase tracking-wide text-muted-foreground">Recurring question</dt><dd className="text-sm text-foreground mt-1">{example.question}</dd></div>
            <div><dt className="text-xs font-mono uppercase tracking-wide text-muted-foreground">Produces</dt><dd className="text-sm text-muted-foreground mt-1">{example.output}</dd></div>
          </dl>
        </article>)}
      </div>
    </div>
  </section>
}
