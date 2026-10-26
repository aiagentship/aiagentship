import { ArrowUpRight, Database, FileText, Search } from 'lucide-react'
import { SITE_CTA_URL, SITE_HEADLINE, SITE_SUBHEADLINE } from '@/lib/site-content'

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
          <div className="glass-chip gap-2"><span className="h-1.5 w-1.5 rounded-full bg-accent" />Agentic research systems · Forward-Deployed Operators</div>
          <h1 className="hero-title">{SITE_HEADLINE}</h1>
          <p className="text-[17px] sm:text-lg text-muted-foreground leading-relaxed max-w-xl">
            {SITE_SUBHEADLINE}
          </p>
          <div className="flex flex-wrap gap-3">
            <a href={SITE_CTA_URL} data-cta="primary" target="_blank" rel="noopener noreferrer" className="glass-button glass-button--primary">
              Get Free Agentic Research OS<ArrowUpRight size={17} aria-hidden="true" />
            </a>
            <a href="#consulting" className="glass-button">Discuss a Research System</a>
          </div>
          <p className="text-sm text-muted-foreground">Join the free Forward Deployed Operator community on Whop to access the research system. Connect your own sources and agents when you are ready.</p>
          <div className="grid grid-cols-3 gap-3 w-full pt-3">
            {[{ icon: Database, name: 'Sources', detail: 'Firm knowledge + data' }, { icon: Search, name: 'Research', detail: 'Evidence gathering' }, { icon: FileText, name: 'Briefs', detail: 'Expert review' }].map(({ icon: Icon, name, detail }) => (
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
            <div><p className="text-[11px] font-medium text-muted-foreground mb-1">Illustrative research workflow</p><h2 className="!text-lg !font-semibold">From question to reviewed brief</h2></div>
            <span className="glass-chip whitespace-nowrap">Sample data</span>
          </div>
          <div className="grid grid-cols-3 gap-2 sm:gap-3 py-5">
            {[{ label: 'Source set', value: '01', note: 'Approved' }, { label: 'Evidence log', value: '02', note: 'Traceable' }, { label: 'Brief', value: '03', note: 'Expert review' }].map(metric => (
              <div key={metric.label} className="glass-inset p-3 sm:p-4">
                <p className="text-[10px] sm:text-[11px] leading-snug text-muted-foreground min-h-7">{metric.label}</p>
                <p className="text-2xl sm:text-3xl font-semibold tracking-tight mt-2">{metric.value}</p>
                <p className="dashboard-caption mt-1">{metric.note}</p>
              </div>
            ))}
          </div>
          <div className="glass-inset dashboard-chart p-4">
            <div className="flex items-center justify-between"><p className="text-sm font-semibold">Evidence gathered across a sample brief</p><span className="dashboard-caption">Illustration</span></div>
            <svg viewBox="0 0 440 150" role="img" aria-label="Illustrative evidence gathering over six steps">
              <defs><linearGradient id="hero-chart-fill" x1="0" y1="0" x2="0" y2="1"><stop stopColor="#c15f3c" stopOpacity=".2" /><stop offset="1" stopColor="#c15f3c" stopOpacity="0" /></linearGradient></defs>
              {[35, 75, 115].map(y => <path key={y} d={`M 0 ${y} H 440`} stroke="rgba(92,68,49,.1)" strokeDasharray="3 5" />)}
              <path d="M0 119 C36 119 48 86 85 94 S145 109 175 66 S230 87 263 44 S318 61 351 27 S408 28 440 12 L440 140 L0 140 Z" fill="url(#hero-chart-fill)" />
              <path d="M0 119 C36 119 48 86 85 94 S145 109 175 66 S230 87 263 44 S318 61 351 27 S408 28 440 12" fill="none" stroke="#c15f3c" strokeWidth="3" strokeLinecap="round" />
            </svg>
            <div className="flex justify-between dashboard-caption"><span>Scope</span><span>Find</span><span>Read</span><span>Check</span><span>Draft</span><span>Review</span></div>
          </div>
          <div className="pt-5">
            <p className="text-sm font-semibold mb-3">Agent task queue</p>
            <table className="w-full text-left text-[11px] sm:text-xs">
              <caption className="sr-only">Sample research queue with source counts and review states</caption>
              <thead className="text-muted-foreground"><tr><th className="pb-2 font-normal">Brief</th><th className="pb-2 font-normal text-center">Sources</th><th className="pb-2 font-normal text-right">Review</th></tr></thead>
              <tbody>{sampleResearch.map(row => <tr key={row.name} className="border-t border-hairline"><td className="py-3 pr-2 font-medium">{row.name}</td><td className="text-center">{row.sources}</td><td className="text-right"><span className="dashboard-status">{row.status}</span></td></tr>)}</tbody>
            </table>
          </div>
          <p className="dashboard-caption pt-3 border-t border-hairline">Illustration with sample data. Agents prepare evidence and drafts; experts review conclusions. Corrections inform tested improvements.</p>
        </div>
      </div>
    </section>
  )
}
