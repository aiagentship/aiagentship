const PAIN_POINTS = [
  {
    label: "Growing your team means growing costs",
    detail: "Each new hire = salary, benefits, onboarding time, management overhead.",
  },
  {
    label: "Rule-based work wastes senior talent",
    detail: "Your best people handle repetitive tasks—qualification, data entry, scheduling.",
  },
  {
    label: "Manual processes don't scale",
    detail: "Add $2M in revenue, add 3 people in ops. Add $10M, add 10 people. It never ends.",
  },
  {
    label: "Coordination happens at the speed of email",
    detail: "Sales, support, ops, finance—all waiting on responses instead of acting.",
  },
  {
    label: "No 24/7 operations",
    detail: "Your team sleeps. Customers don't. Leads cool off. Problems accumulate.",
  },
  {
    label: "Context switching kills productivity",
    detail: "Switching between tools, updating spreadsheets, jumping between systems.",
  },
  {
    label: "Onboarding new team members takes weeks",
    detail: "New hire = 3-4 weeks to productivity. Meanwhile, work piles up.",
  },
  {
    label: "You're grinding instead of scaling",
    detail: "Working 60+ hour weeks running operations instead of building strategy.",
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
            You Can't Hire Your Way to Scale
          </h2>
          <p className="mt-4 text-base text-muted-foreground leading-relaxed text-pretty">
            Growing revenue means growing headcount. Which means growing costs, context switching, onboarding time, and management overhead. But AI agents don't get tired, make mistakes on repetitive work, or need management. They scale infinitely. Your team should focus on relationships, strategy, and creativity—not spreadsheets.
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
            The Growth Trap
          </p>
          <div className="flex flex-wrap justify-center gap-4 items-center">
            <div className="border border-hairline rounded-sm px-4 py-2 text-sm font-semibold text-foreground bg-card">
              Revenue: $1M
            </div>
            <div className="text-muted-foreground text-xs">→ 5 people</div>
            <div className="border border-hairline rounded-sm px-4 py-2 text-sm font-semibold text-foreground bg-card">
              Revenue: $5M
            </div>
            <div className="text-muted-foreground text-xs">→ 15 people</div>
            <div className="border border-hairline rounded-sm px-4 py-2 text-sm font-semibold text-foreground bg-card">
              Revenue: $10M
            </div>
            <div className="text-muted-foreground text-xs">→ 25+ people</div>
            <div className="w-full flex justify-center">
              <div className="flex items-center gap-2 text-muted-foreground/50 text-xs font-mono mt-4">
                <div className="h-px w-20 bg-foreground/10" />
                This is the normal path. But it doesn't have to be yours.
                <div className="h-px w-20 bg-foreground/10" />
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
