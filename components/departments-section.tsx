import { SITE_DEPARTMENTS } from '@/lib/site-content'

const groupId = (group: string) => group.toLowerCase().replace(/[^a-z0-9]+/g, '-')

export function DepartmentsSection() {
  const groups = [...new Set(SITE_DEPARTMENTS.map(item => item.group))]

  return (
    <section id="departments">
      <div className="max-w-3xl mb-10">
        <p className="section-eyebrow mb-4">Illustrative business research workflows</p>
        <h1 className="text-4xl sm:text-6xl font-semibold tracking-tight">Business Research Systems</h1>
        <p className="text-lg text-muted-foreground mt-5">
          For agencies, consultancies, and recruitment firms, recurring research can support winning and delivering work, tracking markets, assessing partners, understanding talent, and informing decisions. Build one workflow at a time around approved sources, a documented method, and a named reviewer. These examples use sample data; they are not deployed systems or client results.
        </p>
      </div>

      <nav aria-label="Business research workflow categories" className="flex flex-wrap gap-2 mb-10">
        {groups.map(group => <a key={group} href={`#${groupId(group)}`} className="glass-chip hover:text-foreground">{group}</a>)}
      </nav>

      <div className="space-y-12">
        {groups.map(group => (
          <section key={group} id={groupId(group)} aria-labelledby={`${groupId(group)}-heading`} className="scroll-mt-28">
            <div className="max-w-2xl mb-6">
              <h2 id={`${groupId(group)}-heading`} className="text-2xl sm:text-3xl font-semibold tracking-tight">{group}</h2>
            </div>
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-4">
              {SITE_DEPARTMENTS.filter(item => item.group === group).map((item, index) => (
                <article id={item.name.toLowerCase().replace(/\s+/g, '-')} key={item.name} className="glass-panel glass-interactive p-6 scroll-mt-28">
                  <span className="text-xs font-mono text-muted-foreground">{String(index + 1).padStart(2, '0')}</span>
                  <h3 className="text-xl font-semibold mt-3">{item.name}</h3>
                  <dl className="text-sm mt-5 space-y-3">
                    <div><dt className="font-semibold">Research question</dt><dd className="text-muted-foreground">{item.question}</dd></div>
                    <div><dt className="font-semibold">Inputs to approve</dt><dd className="text-muted-foreground">{item.inputs}</dd></div>
                    <div><dt className="font-semibold">Illustrative output</dt><dd className="text-muted-foreground">{item.output}</dd></div>
                    <div><dt className="font-semibold">Named reviewer</dt><dd className="text-muted-foreground">{item.reviewer}</dd></div>
                  </dl>
                </article>
              ))}
            </div>
          </section>
        ))}
      </div>
    </section>
  )
}
