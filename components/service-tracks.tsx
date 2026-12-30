const TRACKS = [
  {
    n: '01',
    label: 'TRACK 1 · 21-DAY SPRINT',
    title: 'Service Apps for AI Agents',
    body: 'One practice area, packaged as callable service software on your own server, wired into Whop for instant subscription and license gating. Your clients’ AI agents subscribe, call, and pay. You keep partner sign-off on anything that leaves the firm.',
    points: [
      'MCP service endpoints your clients’ agents can call',
      'Whop storefront: trial, subscription and MCP access key',
      'Subscription or metered-call monetization',
      'SKILL.md rules extracted from your experts',
      'Approve · Edit · Reject cards in Slack, Teams or Telegram',
      '21-day sprint to first live subscription',
    ],
    cta: 'Launch one Service App',
    accent: '#0D4A36',
  },
  {
    n: '02',
    label: 'TRACK 2 · FULL LIFECYCLE',
    title: 'Full AI-Native Apps',
    body: 'The whole product: internal workspace, client-facing interfaces and agent-native apps on one foundation. For firms that want a complete operating system or commercial software line.',
    points: [
      'Internal agent workspace for your team',
      'Client-facing interfaces (Slack, Telegram, email, web)',
      'Agent-native apps (MCP, A2A, AI Assistants)',
      'Company Brain + domain-specific Company Harness',
      'Weeks to months, full lifecycle',
    ],
    cta: 'Build the full system',
    accent: '#8A5A12',
  },
]

export function ServiceTracks() {
  return (
    <section id="lifecycles" className="py-20 px-6 scroll-mt-24" aria-labelledby="tracks-h">
      <div className="mx-auto max-w-7xl">
        <div className="max-w-4xl">
          <span className="section-eyebrow font-tech">[ TWO DEVELOPMENT LIFECYCLES ]</span>
          <h2 id="tracks-h" className="mt-3">Two ways to ship: a Service App in weeks, or the full AI-Native App.</h2>
          <p className="mt-4 text-[17px] leading-relaxed text-muted-foreground">
            Same studio, same rules engine, different scope. Track 1 turns one repeatable advisory deliverable into a subscription fast. Track 2 builds the complete commercial product around your firm.
          </p>
        </div>
        <div className="mt-10 grid gap-5 lg:grid-cols-2">
          {TRACKS.map((track) => (
            <article key={track.n} className="flex flex-col rounded-2xl border border-slate-200 bg-white p-6 shadow-sm md:p-8" style={{ borderTopColor: track.accent, borderTopWidth: 3 }}>
              <div className="flex items-center justify-between gap-2">
                <p className="font-tech text-[11px] uppercase tracking-wide" style={{ color: track.accent }}>{track.label}</p>
                <span className="font-tech text-2xl font-semibold text-slate-200">{track.n}</span>
              </div>
              <h3 className="mt-3 text-2xl font-semibold tracking-tight">{track.title}</h3>
              <p className="mt-3 text-[14.5px] leading-relaxed text-muted-foreground">{track.body}</p>
              <ul className="mt-5 flex-1 space-y-2">
                {track.points.map((point) => (
                  <li key={point} className="flex items-start gap-2 text-[13.5px] leading-relaxed text-slate-700">
                    <span aria-hidden="true" className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-md text-[10px] font-bold text-white" style={{ background: track.accent }}>✓</span>
                    {point}
                  </li>
                ))}
              </ul>
              <a href="/diagnostics/ai-native-ops" className="glass-button mt-6 w-full text-center">{track.cta} →</a>
            </article>
          ))}
        </div>

        <div id="revenue-model" className="mt-8 scroll-mt-24 rounded-2xl border border-slate-900 bg-white p-6 shadow-sm md:p-10">
          <span className="section-eyebrow font-tech">MONETIZATION &amp; DISTRIBUTION // POWERED BY WHOP</span>
          <h3 className="mt-3 text-2xl font-semibold tracking-tight">From partner expertise to a live paid subscription on Whop.</h3>
          <p className="mt-4 max-w-4xl text-[15px] leading-relaxed text-slate-600">
            You do not spend months building SaaS billing portals or license managers. We deploy your Service App on your own server and launch your storefront on Whop, so your clients can start a trial, subscribe, receive an MCP access key, and call your expertise inside Claude or Codex from Day 1.
          </p>
          <div className="mt-5 flex flex-wrap items-center gap-3">
            <a href="https://whop.com/ai-agentship-com/" target="_blank" rel="noopener noreferrer" className="glass-button glass-button--primary">
              See our own Agentship Intel &amp; Builder Engine on Whop ($250/mo) →
            </a>
            <span className="text-[13px] text-slate-500">Subscribers can credit their $250/mo toward a custom Studio build.</span>
          </div>
        </div>
      </div>
    </section>
  )
}