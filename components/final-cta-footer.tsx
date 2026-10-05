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
            What AI worker would you like to ship first?
          </h2>
          <p className="text-base text-muted-foreground leading-relaxed text-pretty max-w-lg">
            Bring us the workflow you want handled. We&apos;ll scope a first AI worker and tell you what harness it needs to work reliably.
          </p>
          <div className="flex flex-col sm:flex-row gap-3">
            <a
              href="https://agent.jotform.com/019e120506a47a1491cf35b365634d500074/voice?embedMode=popup"
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center justify-center gap-2.5 bg-accent text-accent-foreground font-semibold text-sm px-6 py-3 rounded-sm hover:bg-accent/90 transition-colors"
            >
              <span className="relative flex h-2 w-2">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-accent-foreground/50 opacity-75" />
                <span className="relative inline-flex rounded-full h-2 w-2 bg-accent-foreground/80" />
              </span>
              What AI worker would you like to ship first?
            </a>
            <a
              href="https://agent.jotform.com/019e120506a47a1491cf35b365634d500074/voice?embedMode=popup"
              className="flex items-center justify-center gap-2 border border-hairline text-foreground/80 hover:text-foreground hover:border-foreground/40 font-medium text-sm px-6 py-3 rounded-sm transition-colors"
            >
              What AI worker would you like to ship first?
            </a>
          </div>
        </div>

        {/* Right — Community benefits */}
        <div className="flex flex-col gap-6">
          <div className="border border-hairline rounded-sm bg-card p-6 space-y-4">
              <p className="text-xs font-mono tracking-widest uppercase text-muted-foreground">Inside Harness Operations</p>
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
        <p className="text-lg text-foreground font-medium mb-2">Organization design is the foundation of an AI-native company</p>
              <p className="text-sm text-muted-foreground max-w-2xl mx-auto">
          Becoming AI-native requires more than prompts and isolated automations. We redesign the operating model that coordinates people, agents, tools, knowledge, workflows, and decisions around the work your organization actually does.
        </p>
      </div>
    </section>
  )
}



const FOOTER_NAV = {
  Systems: ["AI Workspaces", "Agentic Infrastructure", "Operational AI", "Command Centers", "AI Memory Systems"],
  Services: ["Operational Audit", "Workflow Mapping", "AI System Architecture", "Agent Integration", "AI Consulting"],
  Ecosystem: ["MCP Systems", "ACP Infrastructure", "Developer Workspaces", "Agent Tooling", "API Orchestration"],
  Company: ["About", "Harness Operations", "GitHub", "Contact"],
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
              What AI worker would you like to ship first? Harness Setup for companies that want frontier models to perform at their actual ceiling—with the context, tools, instructions, skills, and feedback loops to keep improving.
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
<a href="/developers" className="text-xs text-muted-foreground hover:text-foreground transition-colors">
                  Organization design resources
                </a>
            </div>
            <p className="text-xs font-mono text-muted-foreground/50">
              What AI worker would you like to ship first? Organizations · Human-Agent Systems · Governed Execution
            </p>
          </div>
        </div>
      </div>
    </footer>
  )
}
