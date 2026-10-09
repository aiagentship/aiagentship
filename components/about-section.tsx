const PRINCIPLES = [
  { title: 'Your expertise sets the standard', description: 'Your methods, source material, and decision rules shape the system. The output should reflect how your firm does good work.' },
  { title: 'One valuable workflow first', description: 'Start where repeated research, fragmented knowledge, or manual reporting creates friction. Define a useful result before expanding the scope.' },
  { title: 'Judgment stays with your people', description: 'Clear permissions, review points, and exception paths make responsibility visible. AI prepares and coordinates; your team decides where it matters.' },
]
const FOUNDATIONS = [
  { title: 'Company knowledge', description: 'Bring methods, policies, previous work, and institutional memory into a structure your team and AI workflows can use.' },
  { title: 'Connected tools', description: 'Connect the sources and systems the workflow needs, with access boundaries matched to the task.' },
  { title: 'Working standards', description: 'Translate your expectations into reusable procedures, evaluation criteria, and review paths.' },
]
export function AboutSection() {
  return <section id="about" className="px-6">
    <div className="mx-auto max-w-7xl space-y-16">
      <div className="grid lg:grid-cols-2 gap-12 items-start">
        <div className="space-y-6">
          <p className="section-eyebrow">The AI Agentship approach</p>
          <h2>Built around the way your firm creates value.</h2>
          <p className="text-muted-foreground">Your expertise lives in more than documents. It is in the questions you ask, the sources you trust, and the standards you apply before work reaches a client.</p>
          <p className="text-muted-foreground">We turn that context into Intelligent Systems for research, reporting, and decisions. Each system connects your knowledge to the work your team actually needs to deliver.</p>
          <div className="glass-inset p-6 space-y-3">
            <p className="text-sm font-semibold">A strong fit when your firm:</p>
            <ul className="text-sm text-muted-foreground space-y-2">
              <li>Repeats valuable research across clients or projects.</li>
              <li>Relies on knowledge that is scattered across people and tools.</li>
              <li>Needs consistent reports without rebuilding them each time.</li>
              <li>Wants to turn its methods into a client experience or product.</li>
            </ul>
          </div>
        </div>
        <div className="space-y-4">{PRINCIPLES.map((item, index) => <article key={item.title} className="glass-panel glass-interactive p-6">
          <p className="text-xs font-mono text-muted-foreground mb-3">0{index + 1}</p>
          <h3 className="text-lg font-semibold">{item.title}</h3>
          <p className="text-sm text-muted-foreground mt-3">{item.description}</p>
        </article>)}</div>
      </div>
      <div>
        <p className="section-eyebrow mb-4">The foundations</p>
        <h3 className="text-2xl font-semibold mb-8">Your knowledge becomes a working asset.</h3>
        <div className="grid md:grid-cols-3 gap-4">{FOUNDATIONS.map(item => <article key={item.title} className="glass-panel glass-interactive p-6"><h3 className="text-lg font-semibold">{item.title}</h3><p className="text-sm text-muted-foreground mt-3">{item.description}</p></article>)}</div>
      </div>
    </div>
  </section>
}
