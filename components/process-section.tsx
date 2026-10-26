import { SITE_CTA_URL } from '@/lib/site-content'
const STEPS = [
  {
    "number": "01",
    "title": "Choose the first question",
    "description": "Pick recurring research with a clear owner. Record how long it takes today, the source standard, and what an accepted brief must answer.",
    "duration": "Understand"
  },
  {
    "number": "02",
    "title": "Map sources and judgment",
    "description": "Work with experts to identify trusted sources, decision rules, gaps, access limits, and the points where a person must review.",
    "duration": "Blueprint"
  },
  {
    "number": "03",
    "title": "Configure the research engine",
    "description": "Set up source access, agent tasks, evidence records, brief structure, and review. In coaching, you build with guidance; in a scoped project, we implement.",
    "duration": "Connect"
  },
  {
    "number": "04",
    "title": "Accept the first brief",
    "description": "Test real questions and difficult cases. The owner checks citations, conclusions, gaps, and usefulness; compare preparation and review effort with the baseline.",
    "duration": "Evaluate"
  },
  {
    "number": "05",
    "title": "Make the method repeatable",
    "description": "Document the workflow, train the team, and retest corrections before adding new questions or sources. Ongoing operation is arranged separately.",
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
            From first question to first accepted insight.
          </h2>
          <p className="mt-4 text-base text-muted-foreground leading-relaxed">
            The FDO works with your team through discovery, configuration, real-world testing, and handover. Time-to-Value (TTV) tracks the path from kickoff to the first accepted brief. Quality, cost, and review effort show whether the method is worth repeating.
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
Get Free Agentic Research OS
          </a>
        </div>
      </div>
    </section>
  )
}
