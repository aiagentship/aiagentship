import { ArrowUpRight, Database, FileText, Search } from 'lucide-react'
import { SITE_CTA_URL, SITE_HEADLINE, SITE_SUBHEADLINE, SITE_CONSULTATION_URL, SITE_CONSULTATION_LABEL } from '@/lib/site-content'

const sampleResearch = [
  { name: 'Market landscape', sources: 18, status: 'Approved' },
  { name: 'Client opportunity brief', sources: 12, status: 'Approved' },
  { name: 'Quarterly outlook', sources: 24, status: 'In review' },
]

export function Hero() {
  return (
    <section className="hero-section">
      <div className="mx-auto max-w-7xl grid lg:grid-cols-2 gap-12 lg:gap-16 items-center">
        <div className="flex flex-col items-start gap-7">
          <div className="glass-chip gap-2"><span className="h-1.5 w-1.5 rounded-full bg-accent" />Data analyst agents · AI Agentship</div>
          <h1 className="hero-title">{SITE_HEADLINE}</h1>
          <p className="text-[17px] sm:text-lg text-muted-foreground leading-relaxed max-w-xl">
            {SITE_SUBHEADLINE}
          </p>
          <div className="flex flex-wrap gap-3">
            <a href={SITE_CTA_URL} data-cta="primary" target="_blank" rel="noopener noreferrer" className="glass-button glass-button--primary">
              Get your free Intelligent Systems OS<ArrowUpRight size={17} aria-hidden="true" />
            </a>
            <a href={SITE_CONSULTATION_URL} target="_blank" rel="noopener noreferrer" className="glass-button">{SITE_CONSULTATION_LABEL}</a>
          </div>
          <p className="text-sm text-muted-foreground">We build data analyst agents that run tasks and build research, reports, and dashboards inside consultancies, recruitment, research, and advisory firms. A Notion OS provides the structure. Custom builds connect the workflow. Human review drives improvement.</p>
          <div className="grid grid-cols-3 gap-3 w-full pt-3">
            {[{ icon: Database, name: 'Knowledge', detail: 'Company brain' }, { icon: Search, name: 'Research', detail: 'Agent workflows' }, { icon: FileText, name: 'Reporting', detail: 'Human review' }].map(({ icon: Icon, name, detail }) => (
              <div key={name} className="glass-inset px-3 sm:px-4 py-4">
                <Icon className="text-accent mb-3" size={18} aria-hidden="true" />
                <p className="text-sm font-semibold">{name}</p>
                <p className="text-[11px] text-muted-foreground mt-1">{detail}</p>
              </div>
            ))}
          </div>
        </div>

        <div className="glass-panel glass-strong glass-interactive hero-dashboard">
          <div className="flex items-start justify-between gap-4 pb-5 border-b border-hairline">
            <div><p className="text-[11px] font-medium text-muted-foreground mb-1">Data analyst agent workspace</p><h2 className="!text-lg !font-semibold">Research &amp; reporting</h2></div>
            <span className="glass-chip whitespace-nowrap">Sample data</span>
          </div>
          <div className="grid grid-cols-3 gap-2 sm:gap-3 py-5">
            {[{ label: 'Knowledge sources', value: '128', note: 'Connected' }, { label: 'Research briefs', value: '24', note: 'This month' }, { label: 'Reports ready', value: '12', note: 'For review' }].map(metric => (
              <div key={metric.label} className="glass-inset p-3 sm:p-4">
                <p className="text-[10px] sm:text-[11px] leading-snug text-muted-foreground min-h-7">{metric.label}</p>
                <p className="text-2xl sm:text-3xl font-semibold tracking-tight mt-2">{metric.value}</p>
                <p className="dashboard-caption mt-1">{metric.note}</p>
              </div>
            ))}
          </div>
          <div className="glass-inset dashboard-chart p-4">
            <div className="flex items-center justify-between"><p className="text-sm font-semibold">Research activity</p><span className="dashboard-caption">Last 6 months</span></div>
            <svg viewBox="0 0 440 150" role="img" aria-label="Sample research activity rises from January through June">
              <defs><linearGradient id="hero-chart-fill" x1="0" y1="0" x2="0" y2="1"><stop stopColor="#c15f3c" stopOpacity=".2" /><stop offset="1" stopColor="#c15f3c" stopOpacity="0" /></linearGradient></defs>
              {[35, 75, 115].map(y => <path key={y} d={`M 0 ${y} H 440`} stroke="rgba(92,68,49,.1)" strokeDasharray="3 5" />)}
              <path d="M0 119 C36 119 48 86 85 94 S145 109 175 66 S230 87 263 44 S318 61 351 27 S408 28 440 12 L440 140 L0 140 Z" fill="url(#hero-chart-fill)" />
              <path d="M0 119 C36 119 48 86 85 94 S145 109 175 66 S230 87 263 44 S318 61 351 27 S408 28 440 12" fill="none" stroke="#c15f3c" strokeWidth="3" strokeLinecap="round" />
            </svg>
            <div className="flex justify-between dashboard-caption"><span>Jan</span><span>Feb</span><span>Mar</span><span>Apr</span><span>May</span><span>Jun</span></div>
          </div>
          <div className="pt-5">
            <p className="text-sm font-semibold mb-3">Agent task queue</p>
            <table className="w-full text-left text-[11px] sm:text-xs">
              <caption className="sr-only">Sample research queue with source counts and review states</caption>
              <thead className="text-muted-foreground"><tr><th className="pb-2 font-normal">Brief</th><th className="pb-2 font-normal text-center">Sources</th><th className="pb-2 font-normal text-right">Review</th></tr></thead>
              <tbody>{sampleResearch.map(row => <tr key={row.name} className="border-t border-hairline"><td className="py-3 pr-2 font-medium">{row.name}</td><td className="text-center">{row.sources}</td><td className="text-right"><span className="dashboard-status">{row.status}</span></td></tr>)}</tbody>
            </table>
          </div>
          <p className="dashboard-caption pt-3 border-t border-hairline">Sample data. Assign tasks. Review outputs. Improve the agent.</p>
        </div>
      </div>
    </section>
  )
}
