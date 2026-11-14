const TRUST_ITEMS = [
  "Company Brain",
  "Agent Workforce",
  "Human Approval Gates",
  "MCP Tool Access",
  "Version-Controlled Knowledge",
  "One Workflow First",
  "Owned Infrastructure",
  "Service Firm Focus",
  "Audit to Blueprint to Build",
  "Agent-Ready Sites",
  "Company Brain",
  "Agent Workforce",
  "Human Approval Gates",
  "MCP Tool Access",
  "Version-Controlled Knowledge",
  "One Workflow First",
  "Owned Infrastructure",
  "Service Firm Focus",
  "Audit to Blueprint to Build",
  "Agent-Ready Sites",
]

export function TrustBar() {
  return (
    <section className="glass-panel trust-strip">
      <div className="flex animate-[marquee_40s_linear_infinite] whitespace-nowrap gap-0 w-max">
        {TRUST_ITEMS.map((item, i) => (
          <div key={i} className="flex items-center gap-6 px-6">
            <span className="text-xs font-mono tracking-widest uppercase text-muted-foreground">{item}</span>
            <span className="w-1 h-1 rounded-full bg-hairline flex-shrink-0" />
          </div>
        ))}
      </div>
    </section>
  )
}
