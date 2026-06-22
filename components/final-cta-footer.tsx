import { RunnerGame } from "./runner-game"

export function FinalCTA() {
  return (
    <section className="relative py-32 px-6 border-t border-hairline overflow-hidden">
      <div className="absolute inset-0 grid-dot-bg opacity-30 pointer-events-none" />
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_70%_60%_at_50%_50%,oklch(0.18_0_0/0.5),transparent)] pointer-events-none" />

      <div className="relative z-10 mx-auto max-w-7xl grid lg:grid-cols-2 gap-16 items-center">
        {/* Left */}
        <div className="flex flex-col gap-6">
          <h2 className="text-4xl sm:text-5xl lg:text-6xl font-semibold tracking-tight leading-[1.05] text-balance text-foreground">
            Your Business Doesn&apos;t Need More Tools. It Needs Operational Intelligence.
          </h2>
          <p className="text-base text-muted-foreground leading-relaxed text-pretty max-w-lg">
            Build AI-native operational systems, conversational workspaces, and agentic infrastructure with AI Agentship.
          </p>
          <div className="flex flex-col sm:flex-row gap-3">
            <a
              href="https://chat.aiagentship.com"
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center justify-center gap-2.5 bg-foreground text-background font-semibold text-sm px-6 py-3 rounded-sm hover:bg-foreground/90 transition-colors"
            >
              <span className="relative flex h-2 w-2">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-background/50 opacity-75" />
                <span className="relative inline-flex rounded-full h-2 w-2 bg-background/80" />
              </span>
              Chat with AI Agent
            </a>
            <a
              href="#systems"
              className="flex items-center justify-center gap-2 border border-hairline text-foreground/80 hover:text-foreground hover:border-foreground/40 font-medium text-sm px-6 py-3 rounded-sm transition-colors"
            >
              Explore AI Systems
            </a>
          </div>
        </div>

        {/* Right — Final chat preview */}
        <div className="border border-hairline rounded-sm bg-card overflow-hidden shadow-2xl">
          <div className="px-4 py-3 border-b border-hairline flex items-center justify-between">
            <div className="flex items-center gap-2">
              <div className="w-2 h-2 rounded-full bg-foreground/60" />
              <span className="text-xs font-mono text-muted-foreground">chat.aiagentship.com</span>
            </div>
            <div className="flex items-center gap-1.5">
              <span className="relative flex h-1.5 w-1.5">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-foreground/30" />
                <span className="relative inline-flex rounded-full h-1.5 w-1.5 bg-foreground/60" />
              </span>
              <span className="text-xs font-mono text-muted-foreground">Online</span>
            </div>
          </div>
          <div className="p-5 flex flex-col gap-3">
            <div className="flex gap-2.5">
              <div className="w-6 h-6 rounded-sm bg-foreground/10 border border-hairline flex items-center justify-center flex-shrink-0">
                <div className="w-2 h-2 rounded-[2px] bg-foreground/60" />
              </div>
              <div className="bg-surface border border-hairline rounded-sm px-3 py-2 text-xs text-foreground/80 leading-relaxed max-w-[80%]">
                Welcome. I&apos;m the AI Agentship operational advisor. What does your team&apos;s current workflow look like, and where are the biggest friction points?
              </div>
            </div>
            <div className="flex justify-end">
              <div className="bg-foreground/8 border border-hairline rounded-sm px-3 py-2 text-xs text-foreground/70 leading-relaxed max-w-[80%]">
                We&apos;re a 45-person dev agency. Delivery visibility is non-existent and our PM workflow is completely manual.
              </div>
            </div>
            <div className="flex gap-2.5">
              <div className="w-6 h-6 rounded-sm bg-foreground/10 border border-hairline flex items-center justify-center flex-shrink-0">
                <div className="w-2 h-2 rounded-[2px] bg-foreground/60" />
              </div>
              <div className="bg-surface border border-hairline rounded-sm px-3 py-2 text-xs text-foreground/80 leading-relaxed max-w-[80%]">
                That&apos;s exactly what our AI Delivery Coordination System solves. Let&apos;s map your current workflow and I&apos;ll show you what an AI operational layer would look like for a 45-person dev agency.
              </div>
            </div>
          </div>
          <div className="border-t border-hairline px-4 py-3 flex items-center gap-2">
            <div className="flex-1 h-8 bg-input rounded-[3px] border border-hairline flex items-center px-3">
              <span className="text-xs text-text-dim">Start your operational audit...</span>
            </div>
            <button className="w-8 h-8 bg-foreground rounded-[3px] flex items-center justify-center hover:bg-foreground/90 transition-colors flex-shrink-0">
              <svg width="14" height="14" viewBox="0 0 14 14" fill="none" aria-hidden="true">
                <path d="M2 7h10M8 3l4 4-4 4" stroke="oklch(0.08 0 0)" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
            </button>
          </div>
        </div>
      </div>
    </section>
  )
}

const FOOTER_NAV = {
  Systems: ["AI Workspaces", "Agentic Infrastructure", "Operational AI", "Command Centers", "AI Memory Systems"],
  Services: ["Operational Audit", "Workflow Mapping", "AI System Architecture", "Agent Integration", "AI Consulting"],
  Ecosystem: ["MCP Systems", "ACP Infrastructure", "Developer Workspaces", "Agent Tooling", "API Orchestration"],
  Company: ["About", "Case Studies", "Insights", "GitHub", "Contact"],
}

export function Footer() {
  return (
    <footer className="border-t border-hairline bg-surface/30">
      <div className="mx-auto max-w-7xl px-6 py-16 flex flex-col gap-12">
        {/* Top row */}
        <div className="grid md:grid-cols-2 lg:grid-cols-5 gap-10">
          {/* Brand */}
          <div className="lg:col-span-1 flex flex-col gap-4">
            <div className="flex items-center gap-2">
              <div className="w-6 h-6 border border-foreground/20 rounded-sm flex items-center justify-center">
                <div className="w-2.5 h-2.5 bg-foreground rounded-[2px]" />
              </div>
              <span className="text-sm font-semibold text-foreground">AI Agentship</span>
            </div>
            <p className="text-xs text-muted-foreground leading-relaxed">
              AI-native operational infrastructure for the agentic era.
            </p>
            <div className="flex flex-col gap-2 mt-2">
              <p className="text-xs font-mono text-muted-foreground">Newsletter</p>
              <div className="flex gap-2">
                <input
                  type="email"
                  placeholder="your@email.com"
                  className="flex-1 h-8 bg-input border border-hairline rounded-[3px] px-3 text-xs text-foreground placeholder:text-muted-foreground focus:outline-none focus:border-foreground/40 min-w-0"
                />
                <button className="h-8 px-3 bg-foreground text-background text-xs font-medium rounded-[3px] hover:bg-foreground/90 transition-colors flex-shrink-0">
                  Join
                </button>
              </div>
            </div>
          </div>

          {/* Nav columns */}
          {Object.entries(FOOTER_NAV).map(([section, links]) => (
            <div key={section} className="flex flex-col gap-3">
              <p className="text-xs font-mono tracking-wider uppercase text-muted-foreground">{section}</p>
              <div className="flex flex-col gap-2">
                {links.map((link) => (
                  <a
                    key={link}
                    href="#"
                    className="text-xs text-muted-foreground hover:text-foreground transition-colors"
                  >
                    {link}
                  </a>
                ))}
              </div>
            </div>
          ))}
        </div>

        {/* Bottom row */}
        <div className="border-t border-hairline pt-8 flex flex-col gap-8">
          {/* Logo and tagline */}
          <div className="flex items-center gap-3">
            <img 
              src="/logo.png" 
              alt="AI Agentship" 
              className="w-8 h-8 rounded-sm"
            />
            <div>
              <p className="text-xs font-semibold text-foreground">AI Agentship</p>
              <p className="text-xs text-muted-foreground">Ship OS · AI-native Era</p>
            </div>
          </div>

          {/* Game */}
          <RunnerGame />
          
          {/* Copyright */}
          <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
            <div className="flex flex-wrap items-center gap-4">
              <p className="text-xs text-muted-foreground font-mono">
                &copy; 2026 AI Agentship. All rights reserved.
              </p>
              <a href="#" className="text-xs text-muted-foreground hover:text-foreground transition-colors">Privacy</a>
              <a href="#" className="text-xs text-muted-foreground hover:text-foreground transition-colors">Terms</a>
              <a href="https://chat.aiagentship.com" target="_blank" rel="noopener noreferrer" className="text-xs text-muted-foreground hover:text-foreground transition-colors">
                chat.aiagentship.com
              </a>
            </div>
            <p className="text-xs font-mono text-muted-foreground/50">
              AI-native Era · Ship OS · Operational Intelligence
            </p>
          </div>
        </div>
      </div>
    </footer>
  )
}
