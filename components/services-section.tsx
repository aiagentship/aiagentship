import { SITE_CTA_URL } from '@/lib/site-content'
import { SERVICES } from "@/lib/services"



export function ServicesSection() {
  return (
    <section id="services" className="relative py-24 px-6 border-t border-hairline">
      <div className="mx-auto max-w-7xl flex flex-col gap-12">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-6">
          <div className="max-w-2xl">
            <p className="text-sm font-mono tracking-widest uppercase text-accent mb-4 font-semibold">
What We Build
            </p>
            <h2 className="text-4xl sm:text-5xl font-semibold tracking-tight leading-[1.1] text-balance text-foreground">
              Systems that make expertise easier to use
            </h2>
          </div>
          <a
            href={SITE_CTA_URL} data-cta="primary"
            target="_blank"
            rel="noopener noreferrer"
            className="glass-button glass-button--primary"
          >
Get your free Intelligent Systems OS
          </a>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {SERVICES.map((service, i) => (
            <div
              key={i}
              className="glass-panel glass-interactive hover:bg-surface transition-colors p-6 flex flex-col gap-4 group"
            >
              <div className="flex flex-wrap items-start justify-between gap-3">
                <h3 className="text-lg font-semibold text-foreground leading-snug">{service.title}</h3>
                <span className="glass-chip text-xs font-mono text-muted-foreground border border-hairline rounded-full px-1.5 py-0.5 flex-shrink-0 group-hover:border-foreground/20 transition-colors">
                  {service.category}
                </span>
              </div>

              <p className="text-sm text-muted-foreground leading-relaxed">{service.description}</p>

              <div className="mt-auto flex flex-col gap-1.5 pt-3 border-t border-hairline">
                {service.outcomes.map((outcome, j) => (
                  <div key={j} className="flex items-center gap-2">
                    <div className="w-1 h-1 rounded-full bg-foreground/30 flex-shrink-0" />
                    <span className="text-xs text-muted-foreground">{outcome}</span>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
