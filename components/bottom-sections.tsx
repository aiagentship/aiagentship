const INSIGHTS = [
  {
    category: "Knowledge Systems",
    title: "Why Smarter Models Don't Fix Agent Hallucinations",
    excerpt: "AI agents won't become useful because models get smarter—they become useful because they're trained on how your organization works. Learn why Knowledge Systems beat model upgrades.",
    readTime: "6 min read",
    date: "May 2025",
  },
  {
    category: "Agent Training",
    title: "Training Your Agents: From Raw AI to Reliable Operations",
    excerpt: "Discover how to teach your agents your business rules before they execute. agent rules, decision trees, and grounding that transform unreliable AI into trained Operator Agents.",
    readTime: "8 min read",
    date: "May 2025",
  },
  {
    category: "Token Efficiency",
    title: "10X Token Savings: How Knowledge Systems Cut Agent Costs",
    excerpt: "Agents waste tokens guessing without grounding. Discover how structured Knowledge Systems cut token costs by 90% while improving reliability.",
    readTime: "7 min read",
    date: "Apr 2025",
  },
  {
    category: "Compliance & Audit",
    title: "Auditable Agent Operations: Knowledge Systems as Compliance Infrastructure",
    excerpt: "Every agent action tracked. Every decision logged. How Knowledge Systems provide the audit trail your regulated operations require.",
    readTime: "10 min read",
    date: "Apr 2025",
  },
  {
    category: "MCP & Governance",
    title: "MCP for Agent Governance: Controlled Tool Access Through Knowledge Layers",
    excerpt: "Model Context Protocol connects agents to tools. Knowledge Systems govern what they can do. How to architect secure, compliant agent access.",
    readTime: "9 min read",
    date: "Mar 2025",
  },
  {
    category: "Operational AI",
    title: "The Knowledge-Grounded Agent: Operating at Machine Scale",
    excerpt: "Reliable operations at scale require grounded agents. Learn how Knowledge Systems enable 24/7 autonomous operations across your entire business.",
    readTime: "12 min read",
    date: "Mar 2025",
  },
]

const SOCIAL_LINKS = [
  {
    label: "X / Twitter",
    handle: "@aiagentship",
    href: "https://x.com/aiagentship",
    description: "Knowledge Systems, grounded agents, and reliable operations. Building in public.",
    icon: (
      <svg width="16" height="16" viewBox="0 0 16 16" fill="currentColor" aria-hidden="true">
        <path d="M12.6 2h2.4L9.6 7.8 15.6 14h-3.7L8.2 9.8 4 14H1.6l5.8-6.2L1.6 2h3.8l3.4 4.5L12.6 2Zm-.9 10.8h1.3L4.4 3.3H3L11.7 12.8Z" />
      </svg>
    ),
  },
  {
    label: "LinkedIn",
    handle: "AI Agentship",
    href: "https://linkedin.com/company/aiagentship",
    description: "Knowledge system architectures and agent operations insights.",
    icon: (
      <svg width="16" height="16" viewBox="0 0 16 16" fill="currentColor" aria-hidden="true">
        <path d="M3.3 5.4H1V14h2.3V5.4ZM2.1 4.3a1.3 1.3 0 1 0 0-2.6 1.3 1.3 0 0 0 0 2.6ZM15 14h-2.3V9.8c0-.9 0-2-1.3-2-1.3 0-1.5 1-1.5 2V14H7.7V5.4H10v1.2h0a2.6 2.6 0 0 1 2.4-1.3c2.5 0 3 1.7 3 3.8V14Z" />
      </svg>
    ),
  },
  {
    label: "GitHub",
    handle: "aiagentship",
    href: "https://github.com/aiagentship",
    description: "Knowledge system SDKs, MCP servers, and agent frameworks.",
    icon: (
      <svg width="16" height="16" viewBox="0 0 16 16" fill="currentColor" aria-hidden="true">
        <path d="M8 1.3A6.7 6.7 0 0 0 1.3 8c0 3 1.9 5.4 4.5 6.3.3.1.4-.2.4-.3v-1.1C4.5 13.3 4 12 4 12c-.3-.7-.7-.9-.7-.9-.6-.4 0-.4 0-.4.6 0 1 .7 1 .7.6 1 1.5.7 1.9.5 0-.4.2-.7.4-.8-1.4-.2-2.9-.7-2.9-3.1 0-.7.2-1.2.6-1.7 0-.1-.3-.8.1-1.6 0 0 .5-.2 1.7.6a5.9 5.9 0 0 1 3.1 0c1.1-.8 1.6-.6 1.6-.6.4.8.1 1.5.1 1.6.4.5.6 1 .6 1.7 0 2.4-1.5 2.9-2.9 3.1.2.2.4.6.4 1.2v1.8c0 .2.1.4.4.3A6.7 6.7 0 0 0 8 1.3Z" />
      </svg>
    ),
  },
  {
    label: "YouTube",
    handle: "AI Agentship",
    href: "https://youtube.com/@aiagentship",
    description: "Knowledge system architecture and grounded agent operations.",
    icon: (
      <svg width="16" height="16" viewBox="0 0 16 16" fill="currentColor" aria-hidden="true">
        <path d="M15.3 4.5a1.9 1.9 0 0 0-1.3-1.3C12.7 3 8 3 8 3s-4.7 0-6 .2A1.9 1.9 0 0 0 .7 4.5 19.5 19.5 0 0 0 .5 8c0 1.2.1 2.4.2 3.5A1.9 1.9 0 0 0 2 12.8C3.3 13 8 13 8 13s4.7 0 6-.2a1.9 1.9 0 0 0 1.3-1.3c.1-1.1.2-2.3.2-3.5 0-1.2-.1-2.4-.2-3.5ZM6.4 10.1V5.9L10.3 8l-3.9 2.1Z" />
      </svg>
    ),
  },
]

const TECH_STACK = [
  { name: "Notion", category: "Knowledge" },
  { name: "ClickUp", category: "Projects" },
  { name: "Slack", category: "Comms" },
  { name: "Airtable", category: "Data" },
  { name: "Google Workspace", category: "Productivity" },
  { name: "Jotform AI", category: "Forms" },
  { name: "Zapier", category: "Automation" },
  { name: "Make", category: "Automation" },
  { name: "Claude Code", category: "AI Dev" },
  { name: "Cursor", category: "IDE" },
  { name: "Windsurf", category: "AI IDE" },
  { name: "MCP Protocol", category: "Infra" },
]

const FAQS = [
  {
    q: "What is agent orchestration?",
    a: "Agent orchestration is the system that coordinates specialized AI agents, tools, skills, shared state, approvals, and people across a complete client-delivery workflow. It gives each agent a clear role while managing how work moves between them.",
  },
  {
    q: "Why isn't adding an agent to every task enough?",
    a: "Standalone agents create fragmented work, duplicated context, and unreliable handoffs. AI-native service companies become effective when agents are orchestrated across the full delivery system—with shared context, defined responsibilities, and human oversight where judgment matters.",
  },
  {
    q: "Who do you help build AI-native client delivery systems?",
    a: "We help agencies, consultancies, studios, and other service providers that want to deliver client work through coordinated AI systems—not isolated prompts or rigid automation scripts.",
  },
  {
    q: "What do you build into the orchestration layer?",
    a: "We design the agent roles, collaborative workflows, MCP-connected tools, specialized skills, shared memory, approvals, escalation paths, and observability needed to run client delivery reliably from intake through completion.",
  },
  {
    q: "How does MCP fit into the system?",
    a: "MCP gives agents structured access to the tools and data they need. We select and configure the right MCP-connected tools, then govern how agents use them within the larger orchestration system so access is purposeful, auditable, and safe.",
  },
  {
    q: "Do humans remain involved?",
    a: "Yes. Human-in-the-loop governance is designed into the workflow. Agents can move work forward dynamically, while people review decisions, approve sensitive actions, resolve exceptions, and maintain accountability for client outcomes.",
  },
  {
    q: "Can you work with our existing tools?",
    a: "Yes. We orchestrate across your current stack—CRMs, project management, communication, documents, databases, and internal systems—using MCP and APIs where appropriate. The goal is to coordinate your tools, not force a wholesale replacement.",
  },
  {
    q: "How do you make orchestrated agents reliable?",
    a: "We map the delivery system, define agent responsibilities, encode organizational knowledge into the workflow, add guardrails and approval points, then evaluate and observe the system in production. Reliability comes from the architecture around the models—not from prompts alone.",
  },
  {
    q: "How long does an orchestration engagement take?",
    a: "We begin with a focused mapping and architecture phase, then build and test the highest-value delivery workflows first. Scope depends on your service model, tool ecosystem, and the number of agent roles involved.",
  },
]

export function InsightsSection() {
  return (
    <section id="insights" className="relative py-24 px-6 border-t border-hairline">
      <div className="mx-auto max-w-7xl flex flex-col gap-12">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-6">
          <div className="max-w-xl">
            <p className="text-xs font-mono tracking-widest uppercase text-accent mb-4 font-semibold">Insights</p>
            <h2 className="text-4xl sm:text-5xl font-semibold tracking-tight leading-[1.1] text-balance text-foreground">
              Building Knowledge Systems for Agents
            </h2>
          </div>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {INSIGHTS.map((post, i) => (
            <a
              key={i}
              href="#"
              className="border border-hairline rounded-sm p-5 bg-card hover:bg-surface transition-colors flex flex-col gap-3 group"
            >
              <div className="flex items-center justify-between gap-2">
                <span className="text-xs font-mono text-muted-foreground border border-hairline rounded-[2px] px-1.5 py-0.5">{post.category}</span>
                <span className="text-xs text-muted-foreground">{post.date}</span>
              </div>
              <h3 className="text-sm font-semibold text-foreground leading-snug group-hover:text-foreground transition-colors">{post.title}</h3>
              <p className="text-xs text-muted-foreground leading-relaxed flex-1">{post.excerpt}</p>
              <div className="flex items-center justify-between pt-3 border-t border-hairline mt-auto">
                <span className="text-xs font-mono text-muted-foreground">{post.readTime}</span>
                <svg width="14" height="14" viewBox="0 0 14 14" fill="none" className="text-muted-foreground group-hover:text-foreground transition-colors" aria-hidden="true">
                  <path d="M2 7h10M8 3l4 4-4 4" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
                </svg>
              </div>
            </a>
          ))}
        </div>
      </div>
    </section>
  )
}

export function SocialSection() {
  return (
    <section className="relative py-24 px-6 border-t border-hairline bg-surface/20">
      <div className="mx-auto max-w-7xl flex flex-col gap-10">
        <div className="max-w-xl">
          <p className="text-xs font-mono tracking-widest uppercase text-accent mb-4 font-semibold">Community</p>
          <h2 className="text-3xl sm:text-4xl font-semibold tracking-tight leading-[1.1] text-foreground">
            Follow the Journey
          </h2>
          <p className="mt-3 text-sm text-muted-foreground leading-relaxed">
            We build Knowledge Systems in public. Follow how we architect grounded agents, deploy reliable operations, and scale agent infrastructure across real businesses.
          </p>
        </div>
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {SOCIAL_LINKS.map((social) => (
            <a
              key={social.label}
              href={social.href}
              target="_blank"
              rel="noopener noreferrer"
              className="border border-hairline rounded-sm p-5 bg-card hover:bg-surface hover:border-foreground/20 transition-colors flex flex-col gap-3 group"
            >
              <div className="flex items-center justify-between">
                <div className="text-muted-foreground group-hover:text-foreground transition-colors">{social.icon}</div>
                <svg width="12" height="12" viewBox="0 0 12 12" fill="none" className="text-muted-foreground/50 group-hover:text-foreground/50 transition-colors" aria-hidden="true">
                  <path d="M1.5 10.5L10.5 1.5M5 1.5h5.5v5.5" stroke="currentColor" strokeWidth="1.2" strokeLinecap="round" strokeLinejoin="round" />
                </svg>
              </div>
              <div>
                <p className="text-sm font-medium text-foreground">{social.label}</p>
                <p className="text-xs font-mono text-muted-foreground">{social.handle}</p>
              </div>
              <p className="text-xs text-muted-foreground leading-relaxed">{social.description}</p>
            </a>
          ))}
        </div>
      </div>
    </section>
  )
}

export function TechStackSection() {
  return (
    <section className="relative py-24 px-6 border-t border-hairline">
      <div className="mx-auto max-w-7xl flex flex-col gap-10">
        <div className="max-w-xl">
          <p className="text-xs font-mono tracking-widest uppercase text-accent mb-4 font-semibold">Tech Stack</p>
          <h2 className="text-3xl sm:text-4xl font-semibold tracking-tight leading-[1.1] text-foreground">
            Built on Proven Foundations
          </h2>
          <p className="mt-3 text-sm text-muted-foreground leading-relaxed">
            We build Knowledge Systems on top of your existing stack — connecting it all through MCP, governance layers, and intelligent orchestration.
          </p>
        </div>

        <div className="flex flex-wrap gap-3">
          {TECH_STACK.map((tool) => (
            <div
              key={tool.name}
              className="flex items-center gap-2 border border-hairline rounded-sm px-4 py-2.5 bg-card hover:bg-surface hover:border-foreground/20 transition-colors"
            >
              <div className="w-1.5 h-1.5 rounded-full bg-foreground/30" />
              <span className="text-sm font-medium text-foreground/80">{tool.name}</span>
              <span className="text-xs font-mono text-muted-foreground">{tool.category}</span>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

export function FAQSection() {
  return (
    <section className="relative py-24 px-6 border-t border-hairline bg-surface/20">
      <div className="mx-auto max-w-4xl flex flex-col gap-10">
        <div>
          <p className="text-xs font-mono tracking-widest uppercase text-muted-foreground mb-4">FAQ</p>
          <h2 className="text-3xl sm:text-4xl font-semibold tracking-tight leading-[1.1] text-foreground">
            Common Questions
          </h2>
        </div>

        <div className="flex flex-col gap-0 border border-hairline rounded-sm overflow-hidden">
          {FAQS.map((faq, i) => (
            <div
              key={i}
              className={`p-6 ${i !== FAQS.length - 1 ? "border-b border-hairline" : ""} hover:bg-surface transition-colors`}
            >
              <p className="text-sm font-semibold text-foreground mb-2">{faq.q}</p>
              <p className="text-sm text-muted-foreground leading-relaxed">{faq.a}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
