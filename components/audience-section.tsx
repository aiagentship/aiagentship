const AUDIENCES = [
  {
    name: 'B2B marketing and GTM agencies',
    description: 'Turn account, client, and competitor research into repeatable delivery. Prepare sourced briefs for outbound, discovery calls, proposals, and campaign planning.',
    outputs: ['Account research briefs', 'Competitor intelligence updates', 'Campaign research briefs'],
  },
  {
    name: 'Boutique B2B consultancies',
    description: 'Turn market and client research into reusable advisory capability. Prepare evidence-backed market scans and client opportunity briefs.',
    outputs: ['Market landscape briefs', 'Competitor benchmarking', 'Client opportunity briefs'],
  },
  {
    name: 'Recruitment and executive search firms',
    description: 'Give recruiters sourced company and buyer context before meaningful conversations. Turn target accounts into reviewed briefs for outreach, discovery, and pipeline development.',
    outputs: ['Account research briefs', 'ICP and buyer research', 'Pre-call briefs'],
  },
]

export function AudienceSection() {
  return (
    <section id="audience" className="px-6">
      <div className="mx-auto max-w-7xl">
        <div className="max-w-3xl mb-10">
          <p className="section-eyebrow mb-4">Who it’s for</p>
          <h2>For agencies, consultancies, and recruitment firms whose growth depends on well-sourced answers.</h2>
          <p className="text-muted-foreground mt-5">Especially suited to lean expert teams of 5-50 people, with recurring research behind outbound, proposals, client delivery, and GTM decisions.</p>
        </div>
        <div className="grid md:grid-cols-3 gap-4">
          {AUDIENCES.map(item => (
            <article key={item.name} className="glass-panel glass-interactive p-6 flex flex-col">
              <h3 className="text-xl font-semibold">{item.name}</h3>
              <p className="text-sm text-muted-foreground mt-3">{item.description}</p>
              <div className="mt-6 pt-5 border-t border-hairline">
                <p className="section-eyebrow mb-3">Typical outputs</p>
                <ul className="space-y-2 text-sm text-muted-foreground">
                  {item.outputs.map(output => <li key={output}>{output}</li>)}
                </ul>
              </div>
            </article>
          ))}
        </div>
        <div className="glass-inset mt-6 p-6 sm:p-8 flex flex-col sm:flex-row sm:items-center justify-between gap-5">
          <div className="max-w-3xl">
            <p className="section-eyebrow mb-3">Recommended starting point</p>
            <h3 className="text-xl font-semibold">Start with account research.</h3>
            <p className="text-sm text-muted-foreground mt-2">We turn a lead list into sourced, reviewed account briefs your team can use before outreach, discovery calls, and proposals.</p>
          </div>
          <a href="#managed-enquiry" className="glass-button glass-button--primary shrink-0">Book a Throughput Engineering Scoping Call</a>
        </div>
      </div>
    </section>
  )
}
