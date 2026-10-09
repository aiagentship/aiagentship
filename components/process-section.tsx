import { SITE_CTA_URL } from '@/lib/site-content'
const STEPS = [
  {
    "number": "01",
    "title": "Define the valuable workflow",
    "description": "Identify the recurring work, the people who use it, and what a useful result looks like. Agree on the scope before building.",
    "duration": "Focus"
  },
  {
    "number": "02",
    "title": "Design around your sources and standards",
    "description": "Map the knowledge, integrations, permissions, and review points. Make the architecture serve the workflow.",
    "duration": "Design"
  },
  {
    "number": "03",
    "title": "Build the working system",
    "description": "Connect the approved sources and tools. Create the interface and procedures your team will use to research, prepare, and review work.",
    "duration": "Build"
  },
  {
    "number": "04",
    "title": "Evaluate with real work",
    "description": "Test representative tasks against your acceptance criteria. Inspect gaps and exceptions, then refine the system with your team.",
    "duration": "Validate"
  },
  {
    "number": "05",
    "title": "Hand over and plan the next step",
    "description": "Document how the system works, who owns it, and how changes are reviewed. Agree on any ongoing support or further workflows.",
    "duration": "Handoff"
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
            A clear path from first workflow to working system.
          </h2>
          <p className="mt-4 text-base text-muted-foreground leading-relaxed">
            You should know what is being built, how it will be judged, and what your team receives. Our process makes those decisions explicit at each stage.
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
Explore Intelligent Systems Lite
          </a>
        </div>
      </div>
    </section>
  )
}
