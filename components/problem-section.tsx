const PAIN_POINTS = [
  {
    label: "Every founder becomes an operator",
    detail: "You spend 60% of your time on operations. Lead routing, customer onboarding, team coordination.",
  },
  {
    label: "Operations have no night shift",
    detail: "Leads cool off overnight. Tickets escalate while you sleep. Revenue leaks 24/7.",
  },
  {
    label: "Your team is stuck in execution",
    detail: "Engineers and operators trapped doing manual workflows instead of building and innovating.",
  },
  {
    label: "Growth hits a wall at operations",
    detail: "2X revenue needs 2X operations work. Manual processes don't scale. You become the constraint.",
  },
  {
    label: "Your tools don't work together",
    detail: "CRM, database, email, Slack, analytics—everything manual. No intelligent data flow.",
  },
  {
    label: "Knowledge lives in people, not systems",
    detail: "Business rules, decision trees, workflows live in your head. Scaling requires cloning yourself.",
  },
  {
    label: "Competitors are getting smarter faster",
    detail: "Some companies automate everything. Operations run at machine speed. You're still moving manually.",
  },
  {
    label: "Scaling means complexity",
    detail: "Each new tool adds friction. Each new team member adds coordination overhead.",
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
            You're a Founder Operating Like a Manager
          </h2>
          <p className="mt-4 text-base text-muted-foreground leading-relaxed text-pretty">
            Manual operations consume your time. Lead qualification, ticket routing, onboarding, invoicing. You're stuck managing instead of leading. Your team is stuck executing instead of building. An AI-Native Company automates these operations entirely. Not replacing your team—amplifying them. Agents handle the execution. Your team drives strategy, product, and growth.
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
