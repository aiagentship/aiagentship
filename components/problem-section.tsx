const PAIN_POINTS = [
  { title: 'Knowledge stays with individuals', detail: 'Important context lives in inboxes, documents, and the people who remember the last project.' },
  { title: 'Research starts over', detail: 'Your team searches, checks, and assembles similar information for every new brief.' },
  { title: 'Reporting absorbs attention', detail: 'Experienced people spend time collecting updates and formatting work that follows a familiar pattern.' },
  { title: 'Quality depends on who is available', detail: 'Your methods exist, but applying them consistently still relies on individual oversight.' },
]
export function ProblemSection() {
  return <section id="expertise-gap" className="px-6">
    <div className="mx-auto max-w-7xl">
      <div className="max-w-2xl mb-12"><p className="section-eyebrow mb-4">The opportunity</p><h2>Your best people should spend more time on your best work.</h2><p className="mt-5 text-muted-foreground">When delivery depends on searching, rebuilding, and chasing context, expertise becomes harder to scale. A well-designed system makes the preparation repeatable and gives your specialists more room for judgment.</p></div>
      <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4">{PAIN_POINTS.map(item => <article key={item.title} className="glass-panel glass-interactive p-6"><h3 className="text-lg font-semibold">{item.title}</h3><p className="text-sm text-muted-foreground mt-3">{item.detail}</p></article>)}</div>
      <div className="glass-panel p-6 sm:p-8 mt-8"><p className="text-lg font-semibold">The opportunity is in the workflow.</p><p className="text-muted-foreground mt-3 max-w-3xl">Connect approved knowledge, useful tools, repeatable methods, and human review. Then evaluate the result against the standard your clients already expect.</p></div>
    </div>
  </section>
}
