import { SITE_CTA_URL } from '@/lib/site-content'
const STEPS = [
  {
    "number": "01",
    "title": "Audit",
    "description": "Map the analyst task, source data, company knowledge, tools, and review responsibilities. For Max, agree the chosen workflow, agent team, data sources, and deployment scope.",
    "duration": "Understand"
  },
  {
    "number": "02",
    "title": "Design",
    "description": "Define the company brain, agent roles, reusable skills, sources, permissions, and the output your team needs to review.",
    "duration": "Blueprint"
  },
  {
    "number": "03",
    "title": "Build",
    "description": "Agents prepare dashboards, research, and reports from your approved sources.",
    "duration": "Connect"
  },
  {
    "number": "04",
    "title": "Test and review",
    "description": "A person checks outputs before they reach your clients. Corrections are recorded and used to improve the workflow.",
    "duration": "Evaluate"
  },
  {
    "number": "05",
    "title": "Operate",
    "description": "Hand over and train your team to run tasks and review outputs. Agents are improved week by week through testing, expert corrections, and updated instructions. Max includes evals, cost, and KPI reporting, plus documented handover and a runbook. Monthly support covers hosting, monitoring, fixes, output checks, a review call, and two small changes.",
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
            From one analyst task to an operating system.
          </h2>
          <p className="mt-4 text-base text-muted-foreground leading-relaxed">
            We start with how your firm creates and delivers expertise. Then we build an intelligent system. Each AI analyst agent has one job, set permissions, and a human reviewer. Agents are improved week by week through testing, expert corrections, and updated instructions.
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
Free Intelligent Agent OS
          </a>
        </div>
      </div>
    </section>
  )
}
