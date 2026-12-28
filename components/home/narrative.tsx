import { PROBLEM, SOLUTION, BEFORE_AFTER, SPRINT_DELIVERABLES, AUDIENCES, PROCESS } from '@/lib/offer'

export function Problem() {
  return (
    <section id="problem" aria-labelledby="problem-h">
      <div className="mx-auto max-w-7xl px-6">
        <div className="section-head">
          <span className="section-eyebrow">{PROBLEM.eyebrow}</span>
          <h2 id="problem-h">{PROBLEM.h2}</h2>
          <p>{PROBLEM.body}</p>
        </div>
        <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
          {PROBLEM.pains.map((pain) => (
            <div key={pain} className="glass-panel glass-interactive p-6">
              <div
                className="mb-4 grid h-9 w-9 place-items-center rounded-xl"
                style={{ background: 'rgba(169,71,49,.10)', color: 'var(--destructive)' }}
                aria-hidden="true"
              >
                <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
                  <path d="M8 5v4M8 11h.01M2.5 13h11L8 2.5 2.5 13z" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
                </svg>
              </div>
              <p className="text-[15.5px] leading-relaxed text-foreground">{pain}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

export function Solution() {
  return (
    <section id="solution" aria-labelledby="solution-h">
      <div className="mx-auto max-w-7xl px-6">
        <div className="section-head">
          <span className="section-eyebrow">{SOLUTION.eyebrow}</span>
          <h2 id="solution-h">{SOLUTION.h2}</h2>
          <p>{SOLUTION.body}</p>
        </div>
        <div className="grid gap-4 md:grid-cols-2">
          {SOLUTION.pillars.map((pillar) => (
            <div key={pillar.title} className="glass-panel glass-interactive p-8">
              <div
                className="mb-5 grid h-11 w-11 place-items-center rounded-2xl"
                style={{ background: 'rgba(232,163,23,.18)', color: 'var(--accent-ink)' }}
                aria-hidden="true"
              >
                <PillarIcon name={pillar.icon} />
              </div>
              <h3 className="text-xl font-semibold">{pillar.title}</h3>
              <p className="mt-3 leading-relaxed text-muted-foreground">{pillar.summary}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

function PillarIcon({ name }: { name: string }) {
  if (name === 'design') {
    return (
      <svg width="20" height="20" viewBox="0 0 20 20" fill="none">
        <rect x="2.5" y="3.5" width="15" height="11" rx="2" stroke="currentColor" strokeWidth="1.5" />
        <path d="M2.5 7.5h15M7 14.5v2M13 14.5v2M6.5 16.5h7" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
      </svg>
    )
  }
  if (name === 'context') {
    return (
      <svg width="20" height="20" viewBox="0 0 20 20" fill="none">
        <path d="M10 2.5l7 3.5v5c0 3.6-2.9 6-7 6.5-4.1-.5-7-2.9-7-6.5v-5l7-3.5z" stroke="currentColor" strokeWidth="1.5" strokeLinejoin="round" />
        <path d="M7.5 10l1.8 1.8L13 8" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
      </svg>
    )
  }
  if (name === 'developer') {
    return (
      <svg width="20" height="20" viewBox="0 0 20 20" fill="none">
        <path d="M6.5 6.5L3 10l3.5 3.5M13.5 6.5L17 10l-3.5 3.5M11.5 4l-3 12" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
      </svg>
    )
  }
  return (
    <svg width="20" height="20" viewBox="0 0 20 20" fill="none">
      <circle cx="10" cy="10" r="2.25" stroke="currentColor" strokeWidth="1.5" />
      <path d="M10 2.5v2.6M10 14.9v2.6M2.5 10h2.6M14.9 10h2.6M4.7 4.7l1.9 1.9M13.4 13.4l1.9 1.9M15.3 4.7l-1.9 1.9M6.6 13.4l-1.9 1.9" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
    </svg>
  )
}

export function BeforeAfter() {
  return (
    <section id="before-after" aria-labelledby="ba-h">
      <div className="mx-auto max-w-7xl px-6">
        <div className="section-head">
          <span className="section-eyebrow">Before / After</span>
          <h2 id="ba-h">{BEFORE_AFTER.h2}</h2>
        </div>
        <div className="ba-split">
          <div className="glass-panel ba-col ba-col--before">
            <h3>Before, static marketing site</h3>
            {BEFORE_AFTER.before.map((item) => (
              <div key={item} className="ba-item">
                <span aria-hidden="true" style={{ color: 'var(--destructive)', marginTop: 2 }}>✕</span>
                <span>{item}</span>
              </div>
            ))}
          </div>
          <div className="glass-panel glass-strong ba-col ba-col--after">
            <h3>After, Throughput Engineering</h3>
            {BEFORE_AFTER.after.map((item) => (
              <div key={item} className="ba-item">
                <span aria-hidden="true" style={{ color: 'var(--success)', marginTop: 2 }}>✓</span>
                <span>{item}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}

export function WhatsIncluded() {
  return (
    <section id="included" aria-labelledby="included-h">
      <div className="mx-auto max-w-7xl px-6">
        <div className="section-head">
          <span className="section-eyebrow">Deliverables</span>
          <h2 id="included-h">{SPRINT_DELIVERABLES.h2}</h2>
        </div>
        <div className="glass-panel p-8 md:p-10">
          {SPRINT_DELIVERABLES.items.map((item) => (
            <div key={item} className="deliverable">
              <span className="deliverable-check" aria-hidden="true">
                <svg width="12" height="12" viewBox="0 0 12 12" fill="none">
                  <path d="M2.5 6.5l2.5 2.5 4.5-5" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
                </svg>
              </span>
              <span>{item}</span>
            </div>
          ))}
          <p className="mt-6 text-[13px] leading-relaxed text-text-dim">{SPRINT_DELIVERABLES.webmcpNote}</p>
        </div>
      </div>
    </section>
  )
}

export function WhoItsFor() {
  return (
    <section id="who" aria-labelledby="who-h">
      <div className="mx-auto max-w-7xl px-6">
        <div className="section-head">
          <span className="section-eyebrow">Who this is for</span>
          <h2 id="who-h">{AUDIENCES.h2}</h2>
        </div>
        <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
          {AUDIENCES.cards.map((card) => (
            <div key={card.title} className="glass-panel glass-interactive p-7">
              <h3 className="text-lg font-semibold">{card.title}</h3>
              <p className="mt-3 text-[15px] leading-relaxed text-muted-foreground">{card.body}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

export function HowItWorks() {
  return (
    <section id="how-it-works" aria-labelledby="how-h">
      <div className="mx-auto max-w-7xl px-6">
        <div className="section-head">
          <span className="section-eyebrow">How it works</span>
          <h2 id="how-h">{PROCESS.h2}</h2>
        </div>
        <div className="glass-panel px-8 py-4 md:px-10">
          {PROCESS.steps.map((step) => (
            <div key={step.n} className="process-step">
              <div className="process-num">{String(step.n).padStart(2, '0')}</div>
              <div>
                <h3 className="text-lg font-semibold">{step.title}</h3>
                <p className="mt-2 leading-relaxed text-muted-foreground">{step.body}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
