import { ArrowUpRight, Database, FileText, Search } from 'lucide-react'
import { SITE_CTA_URL, SITE_CONSULTATION_URL, SITE_HEADLINE, SITE_SUBHEADLINE } from '@/lib/site-content'

const sampleResearch = [
  { name: 'Market landscape', stage: 'Gathering Evidence' },
  { name: 'Client opportunity brief', stage: 'Drafting' },
  { name: 'Quarterly outlook', stage: 'Human Review' },
]

export function Hero() {
  return (
    <section className="hero-section">
      <div className="mx-auto max-w-7xl grid lg:grid-cols-2 gap-12 lg:gap-16 items-center">
        <div className="flex flex-col items-start gap-7">
          <div className="glass-chip gap-2"><span className="h-1.5 w-1.5 rounded-full bg-accent" />AGENTIC BUSINESS RESEARCH</div>
          <h1 className="hero-title">{SITE_HEADLINE}</h1>
          <p className="text-[17px] sm:text-lg text-muted-foreground leading-relaxed max-w-xl">
            {SITE_SUBHEADLINE}
          </p>
          <div className="flex flex-wrap gap-3">
            <a href={SITE_CTA_URL} data-cta="primary" target="_blank" rel="noopener noreferrer" className="glass-button glass-button--primary">
              Get Research System Starter<ArrowUpRight size={17} aria-hidden="true" />
            </a>
            <a href={SITE_CONSULTATION_URL} target="_blank" rel="noopener noreferrer" className="glass-button">Discuss a Managed Research System</a>
          </div>
          <p className="text-sm text-muted-foreground">Start with a Notion workspace, sample workflow, and setup guidance. Live sources and agent connections require configuration.</p>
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
            <span className="glass-chip">Illustrative workflow · Sample data</span>
          </div>
          <div className="grid grid-cols-3 gap-2 sm:gap-3 py-5">
            {[{ label: 'Source set', value: 'Approved sources' }, { label: 'Evidence log', value: 'Source references' }, { label: 'Brief', value: 'For expert review' }].map(metric => (
              <div key={metric.label} className="glass-inset p-3 sm:p-4">
                <p className="text-[10px] sm:text-[11px] leading-snug text-muted-foreground min-h-7">{metric.label}</p>
                <p className="text-sm sm:text-base font-semibold leading-snug mt-2 min-h-12 flex items-center">{metric.value}</p>
              </div>
            ))}
          </div>
          <div className="glass-inset dashboard-chart p-4">
            <p className="text-sm font-semibold mb-3">Research stages</p>
            <div className="flex flex-wrap gap-2" aria-label="Research stages: Scoped, Gathering Evidence, Drafting, Human Review, Accepted">
              {["Scoped", "Gathering Evidence", "Drafting", "Human Review", "Accepted"].map(stage => <span key={stage} className="glass-chip">{stage}</span>)}
            </div>
          </div>
          <div className="pt-5">
            <p className="text-sm font-semibold mb-3">Agent task queue · Illustrative workflow · Sample data</p>
            <table className="w-full text-left text-[11px] sm:text-xs">
              <caption className="sr-only">Illustrative workflow with sample research requests and stages</caption>
              <thead className="text-muted-foreground"><tr><th className="pb-2 font-normal">Research request</th><th className="pb-2 font-normal text-right">Stage</th></tr></thead>
              <tbody>{sampleResearch.map(row => <tr key={row.name} className="border-t border-hairline"><td className="py-3 pr-2 font-medium">{row.name}</td><td className="text-right"><span className="dashboard-status">{row.stage}</span></td></tr>)}</tbody>
            </table>
          </div>
          <p className="dashboard-caption pt-3 border-t border-hairline">Illustrative workflow · Sample data. Drafts can include source context and open questions.</p>
        </div>
      </div>
    </section>
  )
}
