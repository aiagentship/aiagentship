const TOOLS = [
  { name: "Claude Code", category: "AI Coding" },
  { name: "Codex", category: "AI Dev" },
  { name: "Cursor", category: "IDE" },
  { name: "Windsurf", category: "AI IDE" },
  { name: "Zed", category: "Editor" },
  { name: "VS Code", category: "Editor" },
  { name: "OpenCode", category: "CLI" },
  { name: "Kilo Code", category: "AI Dev" },
  { name: "Kimi", category: "AI" },
  { name: "Hermes", category: "AI" },
  { name: "OpenClaw", category: "Agent" },
  { name: "Z.ai", category: "AI" },
]

const INFRA_CAPABILITIES = [
  {
    title: "MCP Systems",
    description: "Model Context Protocol infrastructure for connecting AI agents to your operational data and tooling.",
    tag: "Infrastructure",
  },
  {
    title: "ACP Integrations",
    description: "Agent Communication Protocol layers that coordinate multi-agent workflows across your environment.",
    tag: "Orchestration",
  },
  {
    title: "UCP Infrastructure",
    description: "Unified Context Protocol systems that maintain agent memory and state across sessions and tools.",
    tag: "Memory",
  },
  {
    title: "API Orchestration",
    description: "Custom API layers that connect AI agents to internal and external operational systems.",
    tag: "Integration",
  },
  {
    title: "Custom Agent Tooling",
    description: "Bespoke tools built specifically for your AI agents — operational functions, data retrievers, and executors.",
    tag: "Custom Build",
  },
  {
    title: "AI Dev Workspaces",
    description: "End-to-end development environments configured for agentic workflows, from IDE setup to deployment.",
    tag: "Environment",
  },
]

export function EcosystemSection() {
  return (
    <section id="infrastructure" className="relative py-24 px-6 border-t border-hairline bg-surface/20">
      <div className="mx-auto max-w-7xl flex flex-col gap-16">
        {/* Header */}
        <div className="max-w-2xl">
          <p className="text-xs font-mono tracking-widest uppercase text-muted-foreground mb-4">
            AI Agent Ecosystem
          </p>
          <h2 className="text-4xl sm:text-5xl font-semibold tracking-tight leading-[1.1] text-balance text-foreground">
            Built for the Modern AI Agent Ecosystem
          </h2>
          <p className="mt-4 text-base text-muted-foreground leading-relaxed text-pretty">
            AI Agentship operates at the intersection of AI development environments and operational systems — building the infrastructure that powers the next generation of AI-native businesses.
          </p>
        </div>

        {/* Tool grid */}
        <div className="flex flex-col gap-4">
          <p className="text-xs font-mono tracking-widest uppercase text-muted-foreground">
            Supported AI Tooling Ecosystem
          </p>
          <div className="flex flex-wrap gap-2">
            {TOOLS.map((tool) => (
              <div
                key={tool.name}
                className="flex items-center gap-2 border border-hairline rounded-sm px-3 py-2 bg-card hover:bg-surface hover:border-foreground/30 transition-colors group"
              >
                <div className="w-1.5 h-1.5 rounded-full bg-foreground/30 group-hover:bg-foreground/60 transition-colors" />
                <span className="text-xs font-medium text-foreground/80 group-hover:text-foreground transition-colors">{tool.name}</span>
                <span className="text-xs font-mono text-muted-foreground">{tool.category}</span>
              </div>
            ))}
          </div>
        </div>

        {/* Infra capabilities */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {INFRA_CAPABILITIES.map((cap, i) => (
            <div
              key={i}
              className="border border-hairline rounded-sm p-5 bg-card hover:bg-surface transition-colors flex flex-col gap-3"
            >
              <div className="flex items-start justify-between gap-2">
                <p className="text-sm font-semibold text-foreground">{cap.title}</p>
                <span className="text-xs font-mono text-muted-foreground border border-hairline rounded-[2px] px-1.5 py-0.5 flex-shrink-0">
                  {cap.tag}
                </span>
              </div>
              <p className="text-xs text-muted-foreground leading-relaxed">{cap.description}</p>
            </div>
          ))}
        </div>

        {/* Reference links */}
        <div className="border-t border-hairline pt-8 flex flex-wrap gap-6 items-center">
          <p className="text-xs font-mono text-muted-foreground">Referenced in the ecosystem:</p>
          {[
            { label: "Paperclip", href: "https://paperclip.ing" },
            { label: "CTO.new", href: "https://cto.new" },
            { label: "OpenClaw", href: "https://github.com/openclaw/openclaw" },
          ].map((link) => (
            <a
              key={link.label}
              href={link.href}
              target="_blank"
              rel="noopener noreferrer"
              className="text-xs font-mono text-foreground/50 hover:text-foreground transition-colors flex items-center gap-1.5"
            >
              {link.label}
              <svg width="10" height="10" viewBox="0 0 10 10" fill="none" aria-hidden="true">
                <path d="M2 8L8 2M4 2h4v4" stroke="currentColor" strokeWidth="1.2" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
            </a>
          ))}
        </div>
      </div>
    </section>
  )
}
