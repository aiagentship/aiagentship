const PAIN_POINTS = [
  {
    label: "Recruitment is manual",
    detail: "JD screening, candidate communication, and interview scheduling happen on spreadsheets.",
  },
  {
    label: "Onboarding takes weeks",
    detail: "New hires get lost in docs and video tutorials. No intelligent guidance system.",
  },
  {
    label: "Payroll & compliance chaos",
    detail: "Manual data entry, spreadsheet audits, and scattered compliance tracking.",
  },
  {
    label: "No learning infrastructure",
    detail: "Training is one-time. No continuous learning or skill development workflows.",
  },
  {
    label: "People analytics hidden",
    detail: "Performance data is scattered across HRIS, email, and manager notes.",
  },
  {
    label: "Offboarding is risky",
    detail: "No systematic process to handle access, knowledge transfer, or exit interviews.",
  },
  {
    label: "Manager burnout",
    detail: "Managers spend 50%+ time on admin instead of coaching and strategy.",
  },
  {
    label: "Systems not integrated",
    detail: "Your HRIS, payroll, and communication tools don't talk to each other.",
  },
]

export function ProblemSection() {
  return (
    <section id="systems" className="relative py-24 px-6 overflow-hidden">
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_60%_50%_at_50%_100%,oklch(0.18_0_0/0.6),transparent)] pointer-events-none" />
      <div className="relative z-10 mx-auto max-w-7xl">
        {/* Header */}
        <div className="max-w-2xl mb-16">
          <p className="text-xs font-mono tracking-widest uppercase text-muted-foreground mb-4">
            The Problem
          </p>
          <h2 className="text-4xl sm:text-5xl font-semibold tracking-tight leading-[1.1] text-balance text-foreground">
            Your Operations Aren&apos;t Agentic Yet
          </h2>
          <p className="mt-4 text-base text-muted-foreground leading-relaxed text-pretty">
            Most departments run on manual workflows. Systems are siloed. Processes are repetitive, error-prone, and slow. Your team does the work. Agents should. We start with people operations—then apply agentic patterns to every department.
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
            Current State — Siloed People Operations
          </p>
          <div className="flex flex-wrap justify-center gap-4 items-center">
            {["HRIS", "Payroll", "ATS", "Learning", "Compliance", "Analytics", "Comms", "Performance"].map((tool) => (
              <div
                key={tool}
                className="border border-hairline rounded-sm px-3 py-1.5 text-xs font-mono text-muted-foreground bg-card"
              >
                {tool}
              </div>
            ))}
            <div className="w-full flex justify-center">
              <div className="flex items-center gap-2 text-muted-foreground/50 text-xs font-mono mt-2">
                <div className="h-px w-16 bg-foreground/10" />
                Systems isolated. Workflows manual. No agent coordination.
                <div className="h-px w-16 bg-foreground/10" />
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
