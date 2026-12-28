import { SITE_CTA_URL, SITE_PROCESS_COPY, SITE_MEASURES } from '@/lib/site-content'
const STEPS = [
  {
    "number": "01",
    "title": "Choose the first question",
    "description": "Pick a recurring research question with a clear owner and useful output.",
    "duration": "Understand"
  },
  {
    "number": "02",
    "title": "Map sources and judgment",
    "description": "Identify trusted sources, the firm’s method, access limits, and expected brief format.",
    "duration": "Blueprint"
  },
  {
    "number": "03",
    "title": "Configure the research engine",
    "description": "Set up source access, focused agent tasks, and the brief structure. In coaching, you build with guidance; in a scoped project, we implement.",
    "duration": "Connect"
  },
  {
    "number": "04",
    "title": "Test a real brief",
    "description": "Try representative questions and difficult cases. Check source links, gaps, conclusions, and usefulness.",
    "duration": "Evaluate"
  },
  {
    "number": "05",
    "title": "Make the method repeatable",
    "description": "Document the workflow, train its owner, and define how sources and instructions stay current.",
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
          <h2 className="text-4xl sm:text-5xl font-semibold tracking-tight leading-[1.1] text-balance text-foreground">Measure the first useful result. Track what happens next.</h2>
          <p className="mt-4 text-base text-muted-foreground leading-relaxed">
            {SITE_PROCESS_COPY}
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

        <div className="glass-panel p-6 sm:p-8">
          <h3 className="text-2xl font-semibold">Track quality, effort, cost, use, and reuse.</h3>
          <div className="grid sm:grid-cols-2 lg:grid-cols-5 gap-4 mt-6">
            {SITE_MEASURES.map(([title, description]) => <article key={title} className="glass-inset p-4">
              <h4 className="font-semibold">{title}</h4>
              <p className="text-sm text-muted-foreground mt-2">{description}</p>
            </article>)}
          </div>
          <p className="text-sm text-muted-foreground mt-5">Better research capability can support better decisions and more efficient delivery. Financial impact must be observed or clearly identified as an estimate. Accepted research, saved time, and higher output volume do not guarantee profit.</p>
        </div>

        <div className="flex justify-start">
          <a
            href={SITE_CTA_URL} data-cta="primary"
            target="_blank"
            rel="noopener noreferrer"
            className="glass-button glass-button--primary"
          >
Get Throughput Engineering Starter
          </a>
        </div>
      </div>
    </section>
  )
}
