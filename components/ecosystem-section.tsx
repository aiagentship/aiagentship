const AI_TOOLS = [
  { name: "Claude", category: "LLM" },
  { name: "GPT-4", category: "LLM" },
  { name: "Gemini", category: "LLM" },
  { name: "Llama", category: "Open Source" },
  { name: "Mistral", category: "Open Source" },
  { name: "OpenClaw", category: "Agentic Framework" },
  { name: "Hermes", category: "Agent Protocol" },
  { name: "CrewAI", category: "Agent Orchestration" },
  { name: "LangGraph", category: "Agent Workflows" },
  { name: "AutoGen", category: "Multi-Agent" },
  { name: "Cursor", category: "AI IDE" },
  { name: "Windsurf", category: "AI IDE" },
]

const OPERATIONAL_TOOLS = [
  { name: "Notion", category: "Workspace" },
  { name: "ClickUp", category: "PM" },
  { name: "Linear", category: "PM" },
  { name: "Slack", category: "Comms" },
  { name: "Discord", category: "Comms" },
  { name: "Airtable", category: "Database" },
  { name: "Google Workspace", category: "Suite" },
  { name: "Figma", category: "Design" },
  { name: "GitHub", category: "Dev" },
  { name: "Vercel", category: "Deploy" },
  { name: "Supabase", category: "Backend" },
  { name: "Zapier", category: "Automation" },
]

const PROTOCOL_LAYERS = [
  {
    protocol: "MCP",
    name: "Model Context Protocol",
    description: "The infrastructure layer that connects AI models to your operational data, tools, and systems. We build MCP servers that give your agents access to everything they need to operate.",
    capabilities: ["Tool access", "Data retrieval", "System integration", "Context injection"],
  },
  {
    protocol: "A2A",
    name: "Agent-to-Agent Protocol",
    description: "The coordination layer that enables multi-agent workflows. A2A infrastructure allows your AI agents to communicate, delegate tasks, and collaborate across complex operational environments.",
    capabilities: ["Agent communication", "Task delegation", "Workflow orchestration", "State synchronization"],
  },
  {
    protocol: "UCP",
    name: "Universal Commerce Protocol",
    description: "The commerce layer that enables agents to understand and execute transaction workflows. UCP systems allow agents to process orders, manage inventory, and handle commerce operations autonomously.",
    capabilities: ["Order processing", "Inventory coordination", "Commerce execution", "Transaction management"],
  },
  {
    protocol: "AP2",
    name: "Agent Payments Protocol",
    description: "The fintech layer that enables autonomous payment execution and financial workflows. AP2 allows agents to validate payments, process transfers, and manage financial operations securely.",
    capabilities: ["Payment execution", "Financial workflows", "Transaction validation", "Secure settlement"],
  },
  {
    protocol: "ADK",
    name: "Agent Development Kit",
    description: "The development layer that gives you tools to build, deploy, and manage custom agents. ADK provides SDKs, frameworks, and utilities for rapid agent development and integration.",
    capabilities: ["SDK frameworks", "Agent scaffolding", "Testing tools", "Deployment utilities"],
  },
]

const ECOSYSTEM_STATS = [
  { value: "50+", label: "Tool integrations" },
  { value: "12+", label: "AI models supported" },
  { value: "100%", label: "Grounded agents" },
  { value: "0", label: "Hallucinations" },
]

export function EcosystemSection() {
  return (
    <section id="infrastructure" className="relative py-24 px-6 border-t border-hairline bg-surface/20">
      <div className="mx-auto max-w-7xl flex flex-col gap-20">
        {/* Header */}
        <div className="grid lg:grid-cols-2 gap-12 items-end">
          <div>
            <p className="text-sm font-mono tracking-widest uppercase text-accent mb-4 font-semibold">
              Orchestration Infrastructure
            </p>
            <h2 className="text-4xl sm:text-5xl font-semibold tracking-tight leading-[1.1] text-balance text-foreground">
              The Infrastructure That Makes Agent Teams Work
            </h2>
            <p className="mt-4 text-base text-muted-foreground leading-relaxed text-pretty">
              Knowledge is built into the orchestration system - not kept apart as a static repository. We connect agents, MCP tools, skills, memory, approvals, and observability into one operating layer that coordinates client delivery safely and predictably. Your agents know what to do, which tools to use, when to collaborate, and when a person needs to decide.
            </p>
          </div>
          <div className="grid grid-cols-2 sm:grid-cols-4 lg:grid-cols-2 gap-4">
            {ECOSYSTEM_STATS.map((stat) => (
              <div key={stat.label} className="glass-panel glass-interactive border border-hairline  p-4  text-center">
                <p className="text-2xl font-semibold text-foreground tabular-nums">{stat.value}</p>
                <p className="text-sm text-muted-foreground mt-1">{stat.label}</p>
              </div>
            ))}
          </div>
        </div>

        {/* Protocol layers */}
        <div className="flex flex-col gap-6">
          <div>
            <p className="text-sm font-mono tracking-widest uppercase text-muted-foreground mb-2">
              Protocol Layers
            </p>
            <h3 className="text-2xl font-semibold tracking-tight text-foreground">
              Knowledge Infrastructure Protocols
            </h3>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-5 gap-3">
            {PROTOCOL_LAYERS.map((layer, i) => (
              <div
                key={i}
                className="glass-panel glass-interactive border border-hairline   hover:bg-surface transition-colors flex flex-col"
              >
                <div className="p-4 flex flex-col gap-3 flex-1">
                  <div className="flex items-start gap-2">
                    <div className="w-8 h-8 border-2 border-foreground/40 rounded-2xl flex items-center justify-center flex-shrink-0">
                      <span className="text-xs font-mono font-bold text-foreground">{layer.protocol}</span>
                    </div>
                    <div>
                      <p className="text-sm font-semibold text-foreground leading-tight">{layer.name}</p>
                    </div>
                  </div>
                  <p className="text-sm text-muted-foreground leading-relaxed flex-1">{layer.description}</p>
                </div>
                <div className="border-t border-hairline px-4 py-3 bg-surface/50">
                  <div className="flex flex-wrap gap-1">
                    {layer.capabilities.map((cap) => (
                      <span
                        key={cap}
                        className="glass-chip text-xs font-mono text-foreground/50 bg-background border border-hairline rounded-full px-1.5 py-0.5"
                      >
                        {cap}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Tool grids */}
        <div className="grid lg:grid-cols-2 gap-8">
          {/* AI Tools */}
          <div className="flex flex-col gap-4">
            <p className="text-sm font-mono tracking-widest uppercase text-muted-foreground">
              AI Models & Dev Tools We Integrate
            </p>
            <div className="flex flex-wrap gap-2">
              {AI_TOOLS.map((tool) => (
                <div
                  key={tool.name}
                  className="glass-panel glass-interactive flex items-center gap-2 border border-hairline  px-3 py-2  hover:bg-surface hover:border-foreground/30 transition-colors group"
                >
                  <div className="w-1.5 h-1.5 rounded-full bg-foreground/30 group-hover:bg-foreground/60 transition-colors" />
                  <span className="text-xs font-medium text-foreground/80 group-hover:text-foreground transition-colors">{tool.name}</span>
                  <span className="text-xs font-mono text-muted-foreground">{tool.category}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Operational Tools */}
          <div className="flex flex-col gap-4">
            <p className="text-sm font-mono tracking-widest uppercase text-muted-foreground">
              Operational Tools We Connect
            </p>
            <div className="flex flex-wrap gap-2">
              {OPERATIONAL_TOOLS.map((tool) => (
                <div
                  key={tool.name}
                  className="glass-panel glass-interactive flex items-center gap-2 border border-hairline  px-3 py-2  hover:bg-surface hover:border-foreground/30 transition-colors group"
                >
                  <div className="w-1.5 h-1.5 rounded-full bg-foreground/30 group-hover:bg-foreground/60 transition-colors" />
                  <span className="text-xs font-medium text-foreground/80 group-hover:text-foreground transition-colors">{tool.name}</span>
                  <span className="text-xs font-mono text-muted-foreground">{tool.category}</span>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Architecture visualization */}
        <div className="glass-panel glass-interactive border border-hairline   overflow-hidden">
          <div className="px-4 py-3 border-b border-hairline flex items-center justify-between">
            <span className="text-xs font-mono text-muted-foreground">Agentic Infrastructure Architecture</span>
            <div className="flex gap-1">
              <div className="w-2 h-2 rounded-full bg-foreground/10" />
              <div className="w-2 h-2 rounded-full bg-foreground/10" />
              <div className="w-2 h-2 rounded-full bg-foreground/10" />
            </div>
          </div>

          <div className="p-8 flex flex-col items-center gap-6">
            {/* Top layer - AI Models */}
            <div className="flex flex-col items-center gap-2 w-full">
              <span className="text-xs font-mono text-muted-foreground">AI Models</span>
              <div className="flex flex-wrap justify-center gap-2">
                {["Claude", "GPT-4", "Gemini", "Llama"].map((model) => (
                  <div key={model} className="glass-inset border border-hairline  px-3 py-1.5 text-xs font-mono text-muted-foreground">
                    {model}
                  </div>
                ))}
              </div>
            </div>

            {/* Connector */}
            <div className="flex items-center gap-3 w-full max-w-md">
              <div className="h-px flex-1 bg-hairline" />
              <span className="text-xs font-mono text-foreground/40">MCP / ACP / UCP</span>
              <div className="h-px flex-1 bg-hairline" />
            </div>

            {/* Middle layer - AI Agentship */}
            <div className="border-2 border-accent rounded-2xl px-8 py-4 text-center bg-accent/5">
              <p className="text-sm font-semibold text-accent">Knowledge System Layer</p>
              <p className="text-sm font-mono text-muted-foreground mt-1">agent rules · Guardrails · Governance · Grounding</p>
            </div>

            {/* Connector */}
            <div className="flex items-center gap-3 w-full max-w-md">
              <div className="h-px flex-1 bg-hairline" />
              <span className="text-xs font-mono text-foreground/40">integrates with</span>
              <div className="h-px flex-1 bg-hairline" />
            </div>

            {/* Bottom layer - Operational Tools */}
            <div className="flex flex-col items-center gap-2 w-full">
              <div className="flex flex-wrap justify-center gap-2">
                {["Notion", "Slack", "GitHub", "Airtable", "Linear", "Zapier"].map((tool) => (
                  <div key={tool} className="glass-inset border border-hairline  px-3 py-1.5 text-xs font-mono text-muted-foreground">
                    {tool}
                  </div>
                ))}
              </div>
              <span className="text-xs font-mono text-muted-foreground">Your Existing Stack</span>
            </div>
          </div>
        </div>

        {/* Reference links */}
        <div className="border-t border-hairline pt-8 flex flex-wrap gap-6 items-center justify-center">
          <p className="text-sm font-mono text-muted-foreground">Learn more about the ecosystem:</p>
          {[
            { label: "MCP Specification", href: "https://modelcontextprotocol.io" },
            { label: "Anthropic", href: "https://anthropic.com" },
            { label: "OpenAI", href: "https://openai.com" },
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
