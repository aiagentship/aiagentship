import { SITE_CTA_URL } from '@/lib/site-content'
import { RunnerGame } from './runner-game'
const LITE_TOPICS = [
  { title: 'Context and knowledge', description: 'Learn how company knowledge and instructions shape an agent’s work.' },
  { title: 'Tools and integrations', description: 'Explore tool setup, APIs, and MCP connections.' },
  { title: 'Agent harness foundations', description: 'Understand environments, project structure, and basic workflow patterns.' },
  { title: 'Testing and deployment', description: 'Learn the foundations for evaluating and shipping what you build.' },
]
export function FinalCTA() {
  return <section id="contact" className="px-6">
    <div className="mx-auto max-w-7xl grid lg:grid-cols-2 gap-12 items-center">
      <div className="space-y-6">
        <p className="section-eyebrow">Intelligent Systems Lite</p>
        <h2>Learn to build the systems behind your next stage.</h2>
        <p className="text-muted-foreground">For founders and operators who want to build themselves. Explore agent harness setup, company context, tools, and the foundations of practical AI workflows.</p>
        <a href={SITE_CTA_URL} data-cta="primary" target="_blank" rel="noopener noreferrer" className="glass-button glass-button--primary">Explore Intelligent Systems Lite</a>
        <p className="text-sm text-muted-foreground">Opens the Lite offer on Whop. Custom implementation is a separate engagement.</p>
      </div>
      <div className="glass-panel glass-strong p-6 sm:p-8 space-y-6"><h3 className="text-xl font-semibold">The foundations you’ll explore</h3>{LITE_TOPICS.map(item => <div key={item.title}><p className="text-sm font-semibold">{item.title}</p><p className="text-sm text-muted-foreground mt-1">{item.description}</p></div>)}</div>
    </div>
  </section>
}
const FOOTER_NAV = {
  Systems: [{label:'Internal systems',href:'#pricing'},{label:'Client systems',href:'#pricing'},{label:'Embedded systems',href:'#pricing'},{label:'Workspaces',href:'#workspaces'}],
  Approach: [{label:'Our approach',href:'#about'},{label:'Services',href:'#services'},{label:'Process',href:'#process'},{label:'Review standards',href:'#infrastructure'}],
  Resources: [{label:'Intelligent Systems Lite',href:SITE_CTA_URL},{label:'FAQ',href:'#faq'},{label:'Newsletter',href:'https://aiagentship.substack.com'},{label:'GitHub',href:'https://github.com/aiagentship'}],
}
export function Footer() {
  return <footer className="glass-panel glass-footer">
    <div className="mx-auto max-w-7xl px-6 py-12 space-y-10">
      <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-8">
        <div className="space-y-4"><a href="#main-content" className="flex items-center gap-2"><img src="/logo.png" alt="" width={28} height={28} className="rounded-full" /><span className="text-sm font-semibold">AI Agentship</span></a><p className="text-sm text-muted-foreground">Your expertise. Built to scale.</p><p className="text-sm text-muted-foreground">Intelligent Systems for the research, reporting, and decisions behind valuable client work.</p></div>
        {Object.entries(FOOTER_NAV).map(([section, links]) => <nav key={section} aria-label={`Footer ${section}`}><p className="section-eyebrow mb-4">{section}</p><div className="flex flex-col gap-3">{links.map(link => <a key={link.label} href={link.href} className="text-sm text-muted-foreground hover:text-foreground">{link.label}</a>)}</div></nav>)}
      </div>
      <div className="border-t border-hairline pt-8 space-y-6"><RunnerGame /><div className="flex flex-wrap justify-between gap-4 text-sm text-muted-foreground"><p>&copy; 2026 AI Agentship. All rights reserved.</p><p>Knowledge. Research. Reporting. Judgment.</p></div></div>
    </div>
  </footer>
}
