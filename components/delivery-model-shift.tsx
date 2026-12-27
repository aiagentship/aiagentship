const peopleLed = [
  { title: 'Linear Headcount Scaling', body: 'Doubling client volume requires hiring, training, and managing double the junior associates and PMs.' },
  { title: 'Context Lost in Handoffs', body: 'Decisions and context vanish in manual handoffs between sales, junior staff, Slack threads, and billing.' },
  { title: 'Fragile Tribal Memory', body: 'When junior staff leave or switch projects, institutional context resets and output quality fluctuates.' },
  { title: 'Partner Time Spent on Rework', body: 'Senior partners spend half their week reviewing sloppy first drafts and chasing missing client inputs.' },
]

const agentLed = [
  { title: 'Elastic Capacity', body: 'Serve more clients on the same Company Brain and Harness without adding linear payroll.' },
  { title: 'Verified Decisions, Client to Cash', body: 'Scope Guard, Input Recovery, and Billing agents turn every SOW change and unbilled deliverable into a verified decision before it is lost.' },
  { title: 'Compounding Institutional Memory', body: 'Every human edit in Slack or Telegram updates SKILL.md and eval sets, making the next run sharper.' },
  { title: 'Margin That Compounds', body: 'Senior talent wakes up to verified drafts and one-click Approve · Edit · Reject cards instead of admin bottlenecks.' },
]

export function DeliveryModelShift() {
  return (
    <section className="py-20 px-6" aria-labelledby="delivery-shift-h">
      <div className="mx-auto max-w-7xl">
        <div className="max-w-4xl">
          <span className="section-eyebrow font-tech">[ THE OPERATING MODEL SHIFT ]</span>
          <h2 id="delivery-shift-h" className="mt-3">From People-Led Delivery to Agent-Led Delivery.</h2>
          <p className="mt-4 text-[17px] leading-relaxed text-muted-foreground">
            Traditional firms rely on senior experts guiding strategy while junior headcount handles research, coordination, and routine execution. We replace the fragile junior coordination layer with a governed Agentic Workforce, so your senior talent focuses on high judgment client work while agents run intake, execution, scope protection, and billing prep.
          </p>
        </div>

        <div className="mt-10 grid gap-5 lg:grid-cols-2">
          <article className="rounded-2xl border border-slate-200 bg-[#F5F5F7] p-6 md:p-8">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <p className="font-tech text-[11px] uppercase tracking-wide text-slate-500">PEOPLE-LED DELIVERY // LEGACY PYRAMID</p>
              <span className="font-tech rounded-full border border-slate-300 bg-white px-2 py-1 text-[9px] text-slate-500">LEGACY</span>
            </div>
            <p className="mt-3 text-[14.5px] leading-relaxed text-slate-500">Senior experts guide strategy and quality while junior staff handle research, intake, coordination, and routine execution.</p>
            <ul className="mt-5 space-y-3">
              {peopleLed.map((item) => (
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
              <p className="font-tech text-[11px] uppercase tracking-wide text-[#0D4A36]">AGENT-LED DELIVERY // SERVICE-AS-SOFTWARE</p>
              <span className="font-tech rounded-full border border-[#0D4A36]/30 bg-[#F7FAF8] px-2 py-1 text-[9px] text-[#0D4A36]">RECOMMENDED ARCHITECTURE</span>
            </div>
            <p className="mt-3 text-[14.5px] leading-relaxed text-slate-600">Senior experts guide strategy and final sign off while domain trained AI agents handle intake, research, execution, and billing evidence.</p>
            <ul className="mt-5 space-y-3">
              {agentLed.map((item) => (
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

        <div className="mt-6 flex flex-col items-start justify-between gap-4 rounded-2xl border border-slate-200 bg-white p-6 shadow-sm md:flex-row md:items-center">
          <p className="max-w-4xl text-[15px] leading-relaxed text-slate-700">Whether you are a solo founder scaling without hires or a 50-person firm protecting EBITDA margins, your expertise stays human, while execution becomes software.</p>
          <a href="#agentic-workforce" className="glass-button shrink-0">See the Domain-Trained Agents ↓</a>
        </div>
      </div>
    </section>
  )
}
