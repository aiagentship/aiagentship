import { SITE_CTA_URL, SITE_CTA_LABEL, SITE_CONSULTATION_URL, SITE_CONSULTATION_LABEL } from '@/lib/site-content'
import { RunnerGame } from './runner-game'
export function FinalCTA() {
  return <section id="contact" className="px-6"><div className="mx-auto max-w-7xl"><div className="glass-panel glass-strong p-8 sm:p-12 max-w-4xl mx-auto text-center space-y-6">
    <p className="section-eyebrow">Start with one recurring question</p>
    <h2>What research capability does your team need?</h2>
    <p className="text-muted-foreground max-w-2xl mx-auto">Bring one recurring question, the sources your team uses, and the result it needs. Start with the Research OS or discuss a scoped implementation.</p>
    <div className="flex flex-wrap justify-center gap-3"><a href={SITE_CTA_URL} data-cta="primary" target="_blank" rel="noopener noreferrer" className="glass-button glass-button--primary">{SITE_CTA_LABEL}</a><a id="consultation-cta" href={SITE_CONSULTATION_URL} target="_blank" rel="noopener noreferrer" className="glass-button">{SITE_CONSULTATION_LABEL}</a></div>
    <p className="text-sm text-muted-foreground">A Notion workspace with a sample workflow and setup guidance. Live source and agent connections require configuration.</p>
  </div></div></section>
}
const FOOTER_NAV = {
  Systems: [{label:'Research Systems',href:'/research-systems'},{label:'The workspace',href:'/#workspaces'},{label:'Agent workflows',href:'/#systems'},{label:'Plans & support',href:'/#pricing'}],
  Approach: [{label:'Who it’s for',href:'/#audience'},{label:'Founder',href:'/#about'},{label:'Process',href:'/#process'},{label:'Partnerships',href:'/#partnerships'}],
  Resources: [{label:'Get Free Agentic Research OS',href:SITE_CTA_URL},{label:'FAQ',href:'/#faq'},{label:'Research guides',href:'/guides'},{label:'Agent access',href:'/agents'},{label:'Newsletter',href:'https://aiagentship.substack.com'},{label:'GitHub',href:'https://github.com/aiagentship'}],
}
export function Footer() {
  return <footer className="glass-panel glass-footer"><div className="mx-auto max-w-7xl px-6 py-12 space-y-10"><div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-8"><div className="space-y-4"><a href="#main-content" className="flex items-center gap-2"><img src="/logo.png" alt="" width={28} height={28} className="rounded-full" /><span className="text-sm font-semibold">AI Agentship</span></a><p className="text-sm text-muted-foreground">Agentic research systems that build repeatable research capability inside organizations.</p><p className="text-sm text-muted-foreground">Methods, trusted sources, agent tasks, and expert review connected to recurring work.</p></div>{Object.entries(FOOTER_NAV).map(([section, links]) => <nav key={section} aria-label={`Footer ${section}`}><p className="section-eyebrow mb-4">{section}</p><div className="flex flex-col gap-3">{links.map(link => <a key={link.label} href={link.href} className="text-sm text-muted-foreground hover:text-foreground">{link.label}</a>)}</div></nav>)}</div><div className="border-t border-hairline pt-8 space-y-6"><RunnerGame /><div className="flex flex-wrap justify-between gap-4 text-sm text-muted-foreground"><p>&copy; 2026 AI Agentship. All rights reserved.</p><p>Built for AI agents. Operated and reviewed by people.</p></div></div></div></footer>
}
