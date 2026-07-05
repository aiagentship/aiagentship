const PAIN_POINTS = [
  {
    label: "Sales teams manually qualify leads",
    detail: "Lead routing, follow-ups, and qualification happen in spreadsheets and email.",
  },
  {
    label: "Finance manually processes invoices",
    detail: "Invoice data entry, expense approval, and reconciliation are all manual.",
  },
  {
    label: "HR screens resumes by hand",
    detail: "JD screening, candidate communication, and interview scheduling on spreadsheets.",
  },
  {
    label: "Engineering triages tickets manually",
    detail: "Ticket routing, priority assignment, and team distribution are all rule-based.",
  },
  {
    label: "Customer success lacks automation",
    detail: "Onboarding flows, health scores, and churn detection are completely manual.",
  },
  {
    label: "Support escalates without intelligence",
    detail: "No smart routing. Tickets bounce between agents instead of getting solved.",
  },
  {
    label: "Operations coordinates by email",
    detail: "Process workflows, vendor management, and compliance tracking are siloed.",
  },
  {
    label: "Every department has silos",
    detail: "Your CRM doesn't talk to your HRIS. Your HRIS doesn't talk to your ATS.",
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
            The Problem
          </p>
          <h2 className="text-4xl sm:text-5xl font-semibold tracking-tight leading-[1.1] text-balance text-foreground">
            Most Departments Are Still Manual
          </h2>
          <p className="mt-4 text-base text-muted-foreground leading-relaxed text-pretty">
            Sales, finance, HR, engineering, customer success, support, operations—every department runs on manual, rule-based workflows. Systems are siloed. Processes are repetitive, error-prone, and slow. Your team does the work. Agents should.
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
            Current State — Siloed Departments, Manual Workflows
          </p>
          <div className="flex flex-wrap justify-center gap-4 items-center">
            {["Sales", "Finance", "HR", "Engineering", "Customer Success", "Support", "Operations", "Analytics"].map((dept) => (
              <div
                key={dept}
                className="border border-hairline rounded-sm px-3 py-1.5 text-xs font-mono text-muted-foreground bg-card"
              >
                {dept}
              </div>
            ))}
            <div className="w-full flex justify-center">
              <div className="flex items-center gap-2 text-muted-foreground/50 text-xs font-mono mt-2">
                <div className="h-px w-16 bg-foreground/10" />
                All departments manual. All workflows rule-based. No intelligent automation.
                <div className="h-px w-16 bg-foreground/10" />
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
