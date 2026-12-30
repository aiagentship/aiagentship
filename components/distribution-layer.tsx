const ROWS = [
  {
    old: 'Expertise trapped in partner heads, Zoom calls, and static PDFs.',
    next: 'Callable Service Apps backed by a governed, versioned knowledge vault.',
  },
  {
    old: 'Only accessible when a human emails a partner and waits days.',
    next: 'Dual-Door Access: clients’ AI agents call via MCP; non-technical clients query via AgentMail / Slack.',
  },
  {
    old: 'Unbilled quick questions & linear hourly billing caps.',
    next: 'Turnkey Subscription & Metering Layer (Whop) with human partner sign-off gates on high-stakes outputs.',
  },
]

export function DistributionLayer() {
  return (
    <section className="py-20 px-6" aria-labelledby="distribution-h">
      <div className="mx-auto max-w-7xl">
        <div className="max-w-4xl">
          <span className="section-eyebrow font-tech">[ THE DISTRIBUTION LAYER ]</span>
          <h2 id="distribution-h" className="mt-3">Distribution is what locks in the whole story.</h2>
          <p className="mt-4 text-[17px] leading-relaxed text-muted-foreground">
            Expertise that only leaves a partner’s head through calls and PDFs cannot scale. A Service App puts it behind a governed, versioned vault and opens two doors: agents call it over MCP, people ask through AgentMail or Slack, and every high-stakes answer still waits for a partner’s sign-off.
          </p>
        </div>

        <div className="mt-10 overflow-x-auto rounded-2xl border border-slate-200 bg-white shadow-sm">
          <table className="w-full min-w-[640px] border-collapse text-left">
            <thead>
              <tr className="border-b border-slate-200">
                <th scope="col" className="w-1/2 px-6 py-4 font-tech text-[11px] uppercase tracking-wide text-slate-500">Old distribution (human-only)</th>
                <th scope="col" className="w-1/2 px-6 py-4 font-tech text-[11px] uppercase tracking-wide text-[#0D4A36]">New distribution layer (what you build)</th>
              </tr>
            </thead>
            <tbody>
              {ROWS.map((row) => (
                <tr key={row.old} className="border-b border-slate-100 last:border-0 align-top">
                  <td className="px-6 py-5 text-[14px] leading-relaxed text-slate-500">{row.old}</td>
                  <td className="px-6 py-5 text-[14px] font-medium leading-relaxed text-slate-900">
                    <span className="mb-1 block h-1 w-6 rounded-full bg-[#0D4A36]" aria-hidden="true" />
                    {row.next}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        <div className="mt-6 flex flex-col items-start justify-between gap-4 rounded-2xl border border-slate-200 bg-white p-6 shadow-sm md:flex-row md:items-center">
          <p className="max-w-4xl text-[15px] leading-relaxed text-slate-700">The distribution layer is the moat: once your clients’ agents call your Service App, every call compounds your rules, your eval set and your subscription revenue.</p>
          <a href="#audit" className="glass-button shrink-0">Audit Your Service-as-Software Potential</a>
        </div>
      </div>
    </section>
  )
}