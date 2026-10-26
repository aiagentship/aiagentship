import { SITE_FOUNDER } from '@/lib/site-content'

export function AboutSection() {
  return <section id="about" className="px-6"><div className="mx-auto max-w-7xl grid lg:grid-cols-2 gap-10 items-start">
    <div className="space-y-5"><p className="section-eyebrow">About the operator</p><h2>Make your firm’s research method usable across recurring work.</h2><p className="text-muted-foreground">Rajiv Bhusal works with firms to organize research standards, company knowledge, and tool access around client and internal questions.</p><div className="glass-inset p-6 space-y-3"><p className="section-eyebrow">The thesis</p><p className="text-lg font-semibold">{SITE_FOUNDER.thesis}</p><p className="text-sm text-muted-foreground">{SITE_FOUNDER.thesisExplanation}</p></div></div>
    <div className="glass-panel p-6 sm:p-8 space-y-4"><h3 className="text-2xl font-semibold">{SITE_FOUNDER.name}</h3><p className="text-sm font-medium text-accent">Founder · Forward-Deployed Operator</p><p className="text-muted-foreground">Rajiv works with firms to connect knowledge, data, and tools to research workflows that gather evidence and prepare briefs.</p><p className="text-sm text-muted-foreground">His focus is practical integration: company knowledge, connected tools, research methods, and focused agent tasks. He documents how the team can run and maintain the system.</p></div>
  </div></section>
}
