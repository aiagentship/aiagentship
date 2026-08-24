import { RunnerGame } from "./runner-game"

export function FinalCTA() {
  return (
    <section className="relative py-32 px-6 border-t border-hairline overflow-hidden">
      <div className="absolute inset-0 grid-dot-bg opacity-30 pointer-events-none" />
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_70%_60%_at_50%_50%,rgba(222,115,86,0.1),transparent)] pointer-events-none" />

      <div className="relative z-10 mx-auto max-w-7xl grid lg:grid-cols-2 gap-16 items-center">
        {/* Left */}
        <div className="flex flex-col gap-6">
          <h2 className="text-4xl sm:text-5xl lg:text-6xl font-semibold tracking-tight leading-[1.05] text-balance text-foreground">
            Build Your AI-Native Client Delivery System
          </h2>
          <p className="text-base text-muted-foreground leading-relaxed text-pretty max-w-lg">
            Build the orchestration layer for client delivery: design the agentic workflows, equip agents with MCP-connected tools and skills, and establish the human governance that keeps dynamic execution precise, visible, and accountable.
          </p>
          <div className="flex flex-col sm:flex-row gap-3">
            <a
              href="https://whop.com/joined/ai-agentship-com/"
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center justify-center gap-2.5 bg-accent text-accent-foreground font-semibold text-sm px-6 py-3 rounded-sm hover:bg-accent/90 transition-colors"
            >
              <span className="relative flex h-2 w-2">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-accent-foreground/50 opacity-75" />
                <span className="relative inline-flex rounded-full h-2 w-2 bg-accent-foreground/80" />
              </span>
              Join the Community
            </a>
            <a
              href="#systems"
              className="flex items-center justify-center gap-2 border border-hairline text-foreground/80 hover:text-foreground hover:border-foreground/40 font-medium text-sm px-6 py-3 rounded-sm transition-colors"
            >
              Learn More
            </a>
          </div>
        </div>

        {/* Right — Community benefits */}
        <div className="flex flex-col gap-6">
          <div className="border border-hairline rounded-sm bg-card p-6 space-y-4">
            <p className="text-xs font-mono tracking-widest uppercase text-muted-foreground">Inside the Community</p>
            <div className="space-y-3">
              <div className="flex items-start gap-3">
                <div className="w-5 h-5 rounded-sm bg-accent/20 border border-accent/40 flex items-center justify-center flex-shrink-0 mt-0.5">
                  <svg width="12" height="12" viewBox="0 0 12 12" fill="none" aria-hidden="true">
                    <path d="M2 6l2 2 4-4" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" className="text-accent" />
                  </svg>
                </div>
                <div>
                  <p className="text-sm text-foreground font-medium">Agent orchestration architectures</p>
                  <p className="text-xs text-muted-foreground mt-0.5">See how agent teams coordinate real client work</p>
                </div>
              </div>
              <div className="flex items-start gap-3">
                <div className="w-5 h-5 rounded-sm bg-accent/20 border border-accent/40 flex items-center justify-center flex-shrink-0 mt-0.5">
                  <svg width="12" height="12" viewBox="0 0 12 12" fill="none" aria-hidden="true">
                    <path d="M2 6l2 2 4-4" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" className="text-accent" />
                  </svg>
                </div>
                <div>
                  <p className="text-sm text-foreground font-medium">MCP & governance blueprints</p>
                  <p className="text-xs text-muted-foreground mt-0.5">Copy-paste grounded agent patterns</p>
                </div>
              </div>
              <div className="flex items-start gap-3">
                <div className="w-5 h-5 rounded-sm bg-accent/20 border border-accent/40 flex items-center justify-center flex-shrink-0 mt-0.5">
                  <svg width="12" height="12" viewBox="0 0 12 12" fill="none" aria-hidden="true">
                    <path d="M2 6l2 2 4-4" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" className="text-accent" />
                  </svg>
                </div>
                <div>
                  <p className="text-sm text-foreground font-medium">Weekly Q&A sessions</p>
                  <p className="text-xs text-muted-foreground mt-0.5">Direct access to me. Real questions. Real answers.</p>
                </div>
              </div>
              <div className="flex items-start gap-3">
                <div className="w-5 h-5 rounded-sm bg-accent/20 border border-accent/40 flex items-center justify-center flex-shrink-0 mt-0.5">
                  <svg width="12" height="12" viewBox="0 0 12 12" fill="none" aria-hidden="true">
                    <path d="M2 6l2 2 4-4" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" className="text-accent" />
                  </svg>
                </div>
                <div>
                  <p className="text-sm text-foreground font-medium">Resources on grounded agent operations</p>
                  <p className="text-xs text-muted-foreground mt-0.5">Everything you need to scale agents reliably</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Community benefits extended section */}
      <div className="mt-16 border border-accent/20 rounded-sm bg-accent/[0.03] p-8 text-center">
        <p className="text-xs font-mono tracking-widest uppercase text-accent mb-4 font-semibold">Why This Matters</p>
        <p className="text-lg text-foreground font-medium mb-2">Orchestration is the operating system of an AI-native company</p>
        <p className="text-sm text-muted-foreground max-w-2xl mx-auto">
          Reliable agent operations at scale require Knowledge Systems. I've built it. Now you get direct access to my architectures, my patterns, and a community of founders deploying grounded agents across their businesses. We're all scaling with trustworthy operations.
        </p>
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
              <img 
                src="/logo.png" 
                alt="AI Agentship" 
                className="w-6 h-6 rounded-sm"
              />
              <span className="text-sm font-semibold text-foreground">AI Agentship</span>
            </div>
            <p className="text-xs text-muted-foreground leading-relaxed">
              Agent orchestration for AI-native client delivery. Equip agents with tools, skills, collaborative workflows, and human governance to deliver work reliably at scale.
            </p>
            <div className="flex flex-col gap-2 mt-2">
              <p className="text-xs font-mono text-muted-foreground">Newsletter</p>
              <div className="flex gap-2">
                <input
                  type="email"
                  placeholder="your@email.com"
                  className="flex-1 h-8 bg-input border border-hairline rounded-[3px] px-3 text-xs text-foreground placeholder:text-muted-foreground focus:outline-none focus:border-foreground/40 min-w-0"
                />
                <button className="h-8 px-3 bg-accent text-accent-foreground text-xs font-medium rounded-[3px] hover:bg-accent/90 transition-colors flex-shrink-0">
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
              <a href="https://whop.com/joined/ai-agentship-com/" target="_blank" rel="noopener noreferrer" className="text-xs text-muted-foreground hover:text-foreground transition-colors">
                Join AI Agentship
              </a>
            </div>
            <p className="text-xs font-mono text-muted-foreground/50">
              Grounded Agents · Knowledge Systems · Reliable Operations at Scale
            </p>
          </div>
        </div>
      </div>
    </footer>
  )
}
