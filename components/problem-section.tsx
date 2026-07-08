const PAIN_POINTS = [
  {
    label: "Everything is manual",
    detail: "Lead qualification, onboarding, support, invoicing. Hours of work every single day.",
  },
  {
    label: "No operations at night",
    detail: "Leads arrive at midnight. Tickets pile up. Revenue slips away while your team sleeps.",
  },
  {
    label: "Your best people do repetitive work",
    detail: "Top engineers and operators stuck on qualification, routing, and admin instead of building.",
  },
  {
    label: "Operations bottleneck growth",
    detail: "Double your revenue = your operations load doubles. Manual processes don't scale. You become your own constraint.",
  },
  {
    label: "Systems are disconnected",
    detail: "CRM, database, email, Slack. None of them work together. Data lives in spreadsheets.",
  },
  {
    label: "You're managing instead of leading",
    detail: "Most of your time goes to operations instead of strategy, product, and growth.",
  },
  {
    label: "Your competitors are faster",
    detail: "Some are running on AI agents. Millisecond operations. You're still on human speed.",
  },
  {
    label: "Adding tools adds chaos",
    detail: "Each new tool = more integration work, more training, more coordination overhead.",
  },
]

export function ProblemSection() {
  return (
    <section id="systems" className="relative py-24 px-6 overflow-hidden">
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_60%_50%_at_50%_100%,rgba(222,115,86,0.1),transparent)] pointer-events-none" />
      <div className="relative z-10 mx-auto max-w-7xl">
        {/* Header */}
        <div className="max-w-2xl mb-16">
          <p className="text-xs font-mono tracking-widest uppercase text-muted-foreground mb-4">
            The Reality
          </p>
          <h2 className="text-4xl sm:text-5xl font-semibold tracking-tight leading-[1.1] text-balance text-foreground">
            Operations Move at Human Speed
          </h2>
          <p className="mt-4 text-base text-muted-foreground leading-relaxed text-pretty">
            Your team handles everything manually. Leads, tickets, onboarding, support. Each task takes hours. Meanwhile, your best people are stuck on repetitive work. An AI-Native Company is built from the ground up on agentic operations. It's not about replacing humans—it's about amplifying them. Agents do the operations. Your team drives strategy and growth.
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
            Speed Comparison
          </p>
          <div className="grid lg:grid-cols-2 gap-8">
            <div className="flex flex-col gap-4">
              <p className="text-xs font-medium text-foreground/60">Traditional Operations</p>
              <div className="space-y-3">
                <div className="flex items-center gap-2">
                  <div className="w-32 h-1.5 bg-foreground/20 rounded-full"></div>
                  <span className="text-xs text-muted-foreground">Lead routing: hours</span>
                </div>
                <div className="flex items-center gap-2">
                  <div className="w-40 h-1.5 bg-foreground/20 rounded-full"></div>
                  <span className="text-xs text-muted-foreground">Data sync: days</span>
                </div>
                <div className="flex items-center gap-2">
                  <div className="w-36 h-1.5 bg-foreground/20 rounded-full"></div>
                  <span className="text-xs text-muted-foreground">Issue resolution: hours</span>
                </div>
              </div>
            </div>
            <div className="flex flex-col gap-4">
              <p className="text-xs font-medium text-accent">Agentic Operations</p>
              <div className="space-y-3">
                <div className="flex items-center gap-2">
                  <div className="w-2 h-1.5 bg-accent rounded-full"></div>
                  <span className="text-xs text-muted-foreground">Lead routing: milliseconds</span>
                </div>
                <div className="flex items-center gap-2">
                  <div className="w-2 h-1.5 bg-accent rounded-full"></div>
                  <span className="text-xs text-muted-foreground">Data sync: real-time</span>
                </div>
                <div className="flex items-center gap-2">
                  <div className="w-2 h-1.5 bg-accent rounded-full"></div>
                  <span className="text-xs text-muted-foreground">Issue resolution: instant</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
