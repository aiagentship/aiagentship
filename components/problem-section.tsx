const PAIN_POINTS = [
  {
    label: "Operations move at human speed",
    detail: "Manual workflows, email coordination, sequential processing. Your competitors are moving 100X faster with AI.",
  },
  {
    label: "Data silos kill decision making",
    detail: "CRM doesn't talk to your database. Your database doesn't talk to ops. Data bottlenecks = speed kills.",
  },
  {
    label: "No 24/7 execution",
    detail: "Leads come in at 3 AM. Support tickets escalate overnight. Your team sleeps while opportunities cool.",
  },
  {
    label: "Rule-based work consumes engineering resources",
    detail: "Your best engineers fix bugs while managing lead qualification and customer onboarding workflows.",
  },
  {
    label: "Context switching between tools",
    detail: "Jumping between Slack, CRM, database, analytics, email. Each context switch costs 10+ minutes.",
  },
  {
    label: "Scaling means hiring, hiring means slowdown",
    detail: "New hire = 4-6 week onboarding. Meanwhile, operations pile up. You grow slower than the market.",
  },
  {
    label: "Integration overhead kills progress",
    detail: "Each new system = weeks of manual integration. Your tech stack becomes your bottleneck.",
  },
  {
    label: "You're managing operations instead of building",
    detail: "Founders spend 60% of time managing processes instead of strategy, product, and growth.",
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
            The Bottleneck
          </p>
          <h2 className="text-4xl sm:text-5xl font-semibold tracking-tight leading-[1.1] text-balance text-foreground">
            Human Operations Can't Match Market Speed
          </h2>
          <p className="mt-4 text-base text-muted-foreground leading-relaxed text-pretty">
            For tech companies, operational speed is competitive advantage. Your competitors run on AI agents. They process leads, route support tickets, and qualify deals in milliseconds. Your team is processing them in hours. AI agents scale infinitely, execute 24/7, and integrate directly into your stack. Your team should focus on strategy and growth—not operational bottlenecks.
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
