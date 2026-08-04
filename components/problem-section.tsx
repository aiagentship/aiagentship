const PAIN_POINTS = [
  {
    label: "Agents hallucinate on your workflows",
    detail: "Raw AI makes ungrounded decisions. It fabricates data. It takes actions not authorized by your rules. Your automations produce garbage.",
  },
  {
    label: "Token waste on guessing",
    detail: "Your agents burn through tokens because they have no grounding. They re-read context, second-guess themselves, and waste compute on uncertainty.",
  },
  {
    label: "Broken automations break trust",
    detail: "One hallucinated action breaks your entire workflow. Customers get wrong data. Orders ship wrong. Your team manually fixes every failure.",
  },
  {
    label: "No visibility into agent decisions",
    detail: "Why did the agent do that? You have no audit trail. No decision log. No way to understand or control agent behavior.",
  },
  {
    label: "Rules drift over time",
    detail: "Your agent rules and business rules live in code or in operator heads. They drift. Agents operate on stale logic. Compliance breaks.",
  },
  {
    label: "Tool access is uncontrolled",
    detail: "Agents can access any tool, any data. No governance. No access control. Major security and compliance risk.",
  },
  {
    label: "Building knowledge systems is hard",
    detail: "Structuring agent rules, business rules, and decision trees takes months. You need custom code. It's fragile. Updates break things.",
  },
  {
    label: "Scaling multiplies the problem",
    detail: "Each new workflow, each new tool, each new agent multiplies hallucinations and token waste. Your costs explode faster than your savings.",
  },
]

export function ProblemSection() {
  return (
    <section id="systems" className="relative py-24 px-6 overflow-hidden">
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_60%_50%_at_50%_100%,rgba(222,115,86,0.1),transparent)] pointer-events-none" />
      <div className="relative z-10 mx-auto max-w-7xl">
        {/* Header */}
        <div className="max-w-2xl mb-16">
          <p className="text-xs font-mono tracking-widest uppercase text-accent mb-4 font-semibold">
            The Reality
          </p>
          <h2 className="text-4xl sm:text-5xl font-semibold tracking-tight leading-[1.1] text-balance text-foreground">
            Raw AI Breaks on Real Workflows
          </h2>
          <p className="mt-4 text-base text-muted-foreground leading-relaxed text-pretty">
            You deployed agents to automate your workflows. They hallucinate. They waste tokens. They make ungrounded decisions that break your automations. Your team spends more time fixing AI failures than they saved on automation. The model is fine—it was never the problem. Your agents were never trained on how your organization actually works. AI agents won't become useful because models get smarter. They become useful because they learn how your business operates.
          </p>
        </div>

        {/* Pain point grid */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-px bg-hairline rounded-sm overflow-hidden">
          {PAIN_POINTS.map((point, i) => (
            <div
              key={i}
              className="bg-background hover:bg-surface transition-colors p-6 flex flex-col gap-2 group"
            >
              <div className="flex items-start gap-3">
                <div className="mt-1 w-4 h-4 flex-shrink-0 border border-foreground/20 rounded-[3px] flex items-center justify-center group-hover:border-foreground/50 transition-colors">
                  <div className="w-1.5 h-1.5 rounded-[1px] bg-foreground/40 group-hover:bg-foreground/80 transition-colors" />
                </div>
                <p className="text-sm font-medium text-foreground leading-snug">{point.label}</p>
              </div>
              <p className="text-xs text-muted-foreground leading-relaxed pl-7">{point.detail}</p>
            </div>
          ))}
        </div>

        {/* Diagram */}
        <div className="mt-16 border border-hairline rounded-sm p-6 bg-surface/40">
          <p className="text-xs font-mono tracking-widest uppercase text-muted-foreground mb-6">
            Agent Reliability Comparison
          </p>
          <div className="grid lg:grid-cols-2 gap-8">
            <div className="flex flex-col gap-4">
              <p className="text-xs font-medium text-foreground/60">Raw AI Agents</p>
              <div className="space-y-3">
                <div className="flex items-center gap-2">
                  <div className="w-40 h-1.5 bg-red-500/30 rounded-full"></div>
                  <span className="text-xs text-muted-foreground">Hallucination rate: high</span>
                </div>
                <div className="flex items-center gap-2">
                  <div className="w-36 h-1.5 bg-red-500/30 rounded-full"></div>
                  <span className="text-xs text-muted-foreground">Token waste: 60%+</span>
                </div>
                <div className="flex items-center gap-2">
                  <div className="w-32 h-1.5 bg-red-500/30 rounded-full"></div>
                  <span className="text-xs text-muted-foreground">Broken automations: frequent</span>
                </div>
              </div>
            </div>
            <div className="flex flex-col gap-4">
              <p className="text-xs font-medium text-accent">Knowledge-Grounded Agents</p>
              <div className="space-y-3">
                <div className="flex items-center gap-2">
                  <div className="w-2 h-1.5 bg-accent rounded-full"></div>
                  <span className="text-xs text-muted-foreground">Hallucination rate: near zero</span>
                </div>
                <div className="flex items-center gap-2">
                  <div className="w-2 h-1.5 bg-accent rounded-full"></div>
                  <span className="text-xs text-muted-foreground">Token efficiency: 10X+</span>
                </div>
                <div className="flex items-center gap-2">
                  <div className="w-2 h-1.5 bg-accent rounded-full"></div>
                  <span className="text-xs text-muted-foreground">Reliable operations: 24/7</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
