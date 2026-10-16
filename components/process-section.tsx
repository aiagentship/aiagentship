import { SITE_CTA_URL } from '@/lib/site-content'
const STEPS = [
  {
    "number": "01",
    "title": "Define value",
    "description": "Choose one recurring workflow and its owner. Record the baseline, acceptance standard, and first business result worth reaching.",
    "duration": "Understand"
  },
  {
    "number": "02",
    "title": "Remove blockers",
    "description": "Prepare the knowledge, data, access, and decisions the workflow needs. Agree permissions, review responsibilities, and cost limits before building.",
    "duration": "Blueprint"
  },
  {
    "number": "03",
    "title": "Build the system",
    "description": "Prepare the workspace, knowledge, agent instructions, and approved connections. In coaching, you build with our guidance; in a scoped project, we implement.",
    "duration": "Connect"
  },
  {
    "number": "04",
    "title": "Verify the result",
    "description": "Test real work against agreed standards. Verify the first useful result with its owner and compare quality, total cost, and preparation and review effort with the baseline.",
    "duration": "Evaluate"
  },
  {
    "number": "05",
    "title": "Make it repeatable",
    "description": "Document operation, train the owner, and retest improvements before expanding. Check that the team can repeat the result. Ongoing operation is arranged separately.",
    "duration": "Run"
  }
]

export function ProcessSection() {
  return (
    <section id="process" className="relative py-24 px-6 border-t border-hairline bg-surface/20">
      <div className="mx-auto max-w-7xl flex flex-col gap-12">
        <div className="max-w-2xl">
          <p className="text-sm font-mono tracking-widest uppercase text-accent mb-4 font-semibold">
            Our Process
          </p>
          <h2 className="text-4xl sm:text-5xl font-semibold tracking-tight leading-[1.1] text-balance text-foreground">
            A practical path to shorter Time-to-Value (TTV).
          </h2>
          <p className="mt-4 text-base text-muted-foreground leading-relaxed">
            An FDO works alongside your team to define value, remove blockers, build the system, and verify the result. Use Time-to-Value (TTV) to track progress from kickoff to a verified business result, alongside quality, cost, and review effort. Then help the team make the result repeatable.
          </p>
        </div>

        <div className="relative">
          {/* Vertical line */}
          <div className="absolute left-[19px] sm:left-[27px] top-0 bottom-0 w-px bg-hairline hidden sm:block" aria-hidden="true" />

          <div className="flex flex-col gap-0">
            {STEPS.map((step, i) => (
              <div key={i} className="glass-panel glass-step flex gap-4 sm:gap-6 group">
                {/* Number node */}
                <div className="flex-shrink-0 relative">
                  <div className="glass-inset w-10 h-10 sm:w-14 sm:h-14 border border-hairline   group-hover:bg-surface group-hover:border-foreground/30 transition-colors flex items-center justify-center z-10 relative">
                    <span className="text-xs font-mono text-muted-foreground group-hover:text-foreground transition-colors">{step.number}</span>
                  </div>
                </div>

                {/* Content */}
                <div className="flex-1 min-w-0">
                  <div className="flex flex-wrap items-center gap-3 mb-2">
                    <h3 className="text-lg font-semibold text-foreground">{step.title}</h3>
                    <span className="glass-chip text-xs font-mono text-muted-foreground border border-hairline rounded-full px-1.5 py-0.5">
                      {step.duration}
                    </span>
                  </div>
                  <p className="text-sm text-muted-foreground leading-relaxed max-w-lg">{step.description}</p>
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="flex justify-start">
          <a
            href={SITE_CTA_URL} data-cta="primary"
            target="_blank"
            rel="noopener noreferrer"
            className="glass-button glass-button--primary"
          >
Get Free AI-Native Workspace
          </a>
        </div>
      </div>
    </section>
  )
}
