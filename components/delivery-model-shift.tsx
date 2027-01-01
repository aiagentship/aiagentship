const billableHours = [
  { title: 'Capacity Capped by Partner Time', body: 'Every client question, review and clarification runs through a partner or senior associate. Revenue scales only with headcount.' },
  { title: 'Quick Questions Go Unbilled', body: 'Clients ask in Slack, email and calls. Most answers are never metered, so your best expertise is given away.' },
  { title: 'Knowledge Walks Out the Door', body: 'Your proprietary rules and precedents live in people’s heads. When they leave, the firm relearns from scratch.' },
  { title: 'Clients Already Ask AI First', body: 'Your clients use ChatGPT, Claude and Copilot for first-pass work. If you are not the agent they call, someone else is.' },
]

const serviceAsSoftware = [
  { title: 'Expertise as Callable Software', body: 'Your practice area becomes a Service App: MCP service software your clients’ AI agents subscribe to, running on rules you own.' },
  { title: 'Recurring Agent-Callable Revenue', body: 'Metered calls and workspace subscriptions replace one-off billable hours. Revenue scales without linearly scaling partners.' },
  { title: 'Rules Compound, Not Reset', body: 'Every partner edit on an Approve · Edit · Reject card updates SKILL.md and golden eval sets. The Service App gets sharper with each call.' },
  { title: 'Sign-Off Stays Human', body: 'Agents handle first-pass work; a partner approves anything that leaves the firm. Liability is gated, not bypassed.' },
]

export function DeliveryModelShift() {
  return (
    <section id="thesis" className="py-20 px-6 scroll-mt-24" aria-labelledby="delivery-shift-h">
      <div className="mx-auto max-w-7xl">
        <div className="max-w-4xl">
          <span className="section-eyebrow font-tech">[ BILLABLE HOURS VS SERVICE-AS-SOFTWARE ]</span>
          <h2 id="delivery-shift-h" className="mt-3">From billable hours to subscriptions your clients’ agents call.</h2>
          <p className="mt-4 text-[17px] leading-relaxed text-muted-foreground">
            Traditional firms sell time through people, so partner capacity caps the business. We package your expertise as Service Apps: callable software your clients’ AI agents subscribe to, with partner sign-off gates. Your people keep the judgment; your rules become revenue that runs without you.
          </p>
        </div>

        <div className="mt-10 grid gap-5 lg:grid-cols-2">
          <article className="rounded-2xl border border-slate-200 bg-[#F5F5F7] p-6 md:p-8">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <p className="font-tech text-[11px] uppercase tracking-wide text-slate-500">BILLABLE HOURS // LEGACY MODEL</p>
              <span className="font-tech rounded-full border border-slate-300 bg-white px-2 py-1 text-[9px] text-slate-500">LEGACY</span>
            </div>
            <p className="mt-3 text-[14.5px] leading-relaxed text-slate-500">Revenue is hours times people. Partner capacity is the ceiling, and every answer is custom work.</p>
            <ul className="mt-5 space-y-3">
              {billableHours.map((item) => (
                <li key={item.title} className="flex gap-3">
                  <span aria-hidden="true" className="mt-0.5 flex h-6 w-6 shrink-0 items-center justify-center rounded-lg border border-slate-300 bg-white text-[12px] font-bold text-slate-400">!</span>
                  <span>
                    <strong className="block text-[14px] text-slate-600">{item.title}</strong>
                    <span className="text-[13.5px] leading-relaxed text-slate-500">{item.body}</span>
                  </span>
                </li>
              ))}
            </ul>
          </article>

          <article className="rounded-2xl border-2 border-[#0D4A36] bg-white p-6 shadow-[0_16px_40px_rgba(13,74,54,.10)] md:p-8">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <p className="font-tech text-[11px] uppercase tracking-wide text-[#0D4A36]">SERVICE-AS-SOFTWARE // SUBSCRIPTION MODEL</p>
              <span className="font-tech rounded-full border border-[#0D4A36]/30 bg-[#F7FAF8] px-2 py-1 text-[9px] text-[#0D4A36]">RECOMMENDED ARCHITECTURE</span>
            </div>
            <p className="mt-3 text-[14.5px] leading-relaxed text-slate-600">Your expertise becomes a Service App your clients’ agents subscribe to, with human sign-off gates.</p>
            <ul className="mt-5 space-y-3">
              {serviceAsSoftware.map((item) => (
                <li key={item.title} className="flex gap-3">
                  <span aria-hidden="true" className="mt-0.5 flex h-6 w-6 shrink-0 items-center justify-center rounded-lg bg-[#0D4A36] text-[12px] font-bold text-white">✓</span>
                  <span>
                    <strong className="block text-[14px] text-slate-900">{item.title}</strong>
                    <span className="text-[13.5px] leading-relaxed text-slate-600">{item.body}</span>
                  </span>
                </li>
              ))}
            </ul>
          </article>
        </div>

        <div className="mt-6 rounded-2xl border border-slate-900 bg-[#F7FAF8] p-6 shadow-sm md:p-8">
          <p className="font-tech text-[10px] uppercase tracking-wide text-[#0D4A36]">THE AI-NATIVE FIRM IS ALREADY HERE</p>
          <p className="mt-2 max-w-4xl text-[15px] leading-relaxed text-slate-700">
            <strong>Billow</strong> (thebillow.ai, backed by Y Combinator and Precursor Ventures) already sells bookkeeping, month-end close, accruals and reporting to startups with CPA review on a fixed monthly fee. The question for an established firm is not whether AI-native firms will serve its clients, but whether its own expertise is the Service App those clients’ agents call. That is the twist: we arm your firm instead of replacing it.
          </p>
        </div>

        <div className="mt-6 flex flex-col items-start justify-between gap-4 rounded-2xl border border-slate-200 bg-white p-6 shadow-sm md:flex-row md:items-center">
          <p className="max-w-4xl text-[15px] leading-relaxed text-slate-700">Whether you run a 5-person boutique or a 200-person firm, the constraint is the same: partner time. Service-as-Software turns that expertise into software your clients’ agents can call.</p>
          <a href="/diagnostics/ai-native-ops" className="glass-button shrink-0">Audit Your Service-as-Software Potential →</a>
        </div>
      </div>
    </section>
  )
}