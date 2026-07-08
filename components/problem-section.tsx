const PAIN_POINTS = [
  {
    label: "Operators spend 80% coordinating",
    detail: "Manual workflow orchestration consumes all your operator bandwidth. Lead routing, ticket triage, customer coordination.",
  },
  {
    label: "Operations have no 24/7 execution",
    detail: "Leads cool off overnight. Tickets escalate while your team sleeps. Revenue opportunities missed continuously.",
  },
  {
    label: "Agent swarms aren't orchestrated",
    detail: "You have tools and systems but no unified command center. No intelligent orchestration. No coordinated execution.",
  },
  {
    label: "Growth multiplies manual work",
    detail: "2X operations load means 2X operator time. Manual processes don't scale. Your operators become bottlenecks.",
  },
  {
    label: "Knowledge stays in operator heads",
    detail: "Business rules, decision trees, workflows aren't captured. Scaling requires cloning your best operators.",
  },
  {
    label: "Tools execute in silos",
    detail: "Your systems don't talk to each other. No intelligent data flow. Everything requires manual handoff.",
  },
  {
    label: "Competitors have automated operations",
    detail: "Some run everything on orchestrated agent swarms. 24/7 autonomous execution. You're still manual.",
  },
  {
    label: "Scaling adds coordination chaos",
    detail: "Each new tool adds complexity. Each new workflow needs manual orchestration. Management overhead explodes.",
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
            You're Manually Orchestrating What Should Run Autonomously
          </h2>
          <p className="mt-4 text-base text-muted-foreground leading-relaxed text-pretty">
            Operators spend 80% of their time coordinating manual workflows. Lead qualification, ticket routing, onboarding, invoicing—all manual. Your best operators are stuck executing instead of optimizing. An AI-Native Company runs on orchestrated agent swarms. Not replacing your team—amplifying them. Agent swarms handle execution. Your operators drive strategy and optimization.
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
