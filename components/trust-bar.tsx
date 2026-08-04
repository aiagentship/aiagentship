const TRUST_ITEMS = [
  "Knowledge Systems",
  "Structured Agent Rules",
  "Business Rules Engines",
  "Decision Trees",
  "Agent Grounding",
  "Zero Hallucinations",
  "MCP / ACP / API Systems",
  "Operator Agents",
  "Token Efficiency",
  "Operational Memory",
  "Knowledge Systems",
  "Structured Agent Rules",
  "Business Rules Engines",
  "Decision Trees",
  "Agent Grounding",
  "Zero Hallucinations",
  "MCP / ACP / API Systems",
  "Operator Agents",
  "Token Efficiency",
  "Operational Memory",
]

export function TrustBar() {
  return (
    <section className="border-y border-hairline overflow-hidden py-4 bg-surface/30">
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
