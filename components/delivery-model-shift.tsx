const legacy = [
  { title: 'Partner Review Time Caps Revenue', body: 'Every project funnels through partner review. You cannot take on more clients because senior review time is the bottleneck.' },
  { title: 'Junior Coordination Layer', body: 'Intake, coordination, status reporting, and QA land on junior staff who lack judgment, creating rework and delays.' },
  { title: 'Missing Client Inputs Stall Projects', body: 'Documents, approvals, and credentials go missing. Work stalls before it starts, and milestone billing slips.' },
  { title: 'Tribal Memory Walks Out the Door', body: 'When staff leave or switch projects, institutional context resets. Output quality fluctuates and every new hire relearns from scratch.' },
]

const forwardDeployed = [
  { title: 'Throughput Engineering', body: 'A Forward-Deployed Architect embeds with your firm, identifies the single operational bottleneck capping capacity, and installs an owned Company Brain, Company Harness, and Agent Factory in your environment.' },
  { title: 'Agent Jobs at Your Bottleneck', body: 'Governed digital roles—Input Recovery Analyst, Scope-Guard Associate, Billing Readiness Officer—deployed directly at your constraint to run intake, scope protection, and billing prep 24/7.' },
  { title: 'Compounding Institutional Memory', body: 'Every human edit in Slack or Telegram updates SKILL.md and golden eval sets, making the next run sharper. Context compounds instead of resetting.' },
  { title: 'Payroll Leverage', body: 'Senior experts hold strategy and final sign-off while Agent Jobs handle routine execution. Revenue capacity per partner increases without linear headcount.' },
]

export function DeliveryModelShift() {
  return (
    <section className="py-20 px-6" aria-labelledby="delivery-shift-h">
      <div className="mx-auto max-w-7xl">
        <div className="max-w-4xl">
          <span className="section-eyebrow font-tech">[ THE OPERATING MODEL SHIFT ]</span>
          <h2 id="delivery-shift-h" className="mt-3">From People-Led Bottlenecks to Forward-Deployed Throughput.</h2>
          <p className="mt-4 text-[17px] leading-relaxed text-muted-foreground">
            Traditional firms rely on senior experts guiding strategy while junior headcount handles research, coordination, and routine execution. The result: partner review time caps revenue. We replace the fragile junior coordination layer with an owned Company Brain, Company Harness, and Agent Factory—minting governed Agent Jobs that clear your throughput constraint. Your senior talent focuses on high judgment client work while Agent Jobs run intake, document synthesis, scope protection, and billing prep inside your Company Harness.
          </p>
        </div>

        <div className="mt-10 grid gap-5 lg:grid-cols-2">
          <article className="rounded-2xl border border-slate-200 bg-[#F5F5F7] p-6 md:p-8">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <p className="font-tech text-[11px] uppercase tracking-wide text-slate-500">PEOPLE-LED BOTTLENECKS // LEGACY MODEL</p>
              <span className="font-tech rounded-full border border-slate-300 bg-white px-2 py-1 text-[9px] text-slate-500">LEGACY</span>
            </div>
            <p className="mt-3 text-[14.5px] leading-relaxed text-slate-500">Senior experts guide strategy while junior staff handle research, intake, coordination, and routine execution. Revenue is capped by partner review time.</p>
            <ul className="mt-5 space-y-3">
              {legacy.map((item) => (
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
              <p className="font-tech text-[11px] uppercase tracking-wide text-[#0D4A36]">FORWARD-DEPLOYED THROUGHPUT // AGENT FACTORY MODEL</p>
              <span className="font-tech rounded-full border border-[#0D4A36]/30 bg-[#F7FAF8] px-2 py-1 text-[9px] text-[#0D4A36]">RECOMMENDED ARCHITECTURE</span>
            </div>
            <p className="mt-3 text-[14.5px] leading-relaxed text-slate-600">A Forward-Deployed Architect installs your Company Brain, Company Harness, and Agent Factory—minting Agent Jobs that run at your bottleneck with human approval gates.</p>
            <ul className="mt-5 space-y-3">
              {forwardDeployed.map((item) => (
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
          <p className="max-w-4xl text-[15px] leading-relaxed text-slate-700">Value is anchored to organizational throughput, revenue capacity per partner, and payroll leverage—never “saving hours on tasks.”</p>
          <a href="/diagnostics/ai-native-ops" className="glass-button shrink-0">Find Your Throughput Bottleneck →</a>
        </div>
      </div>
    </section>
  )
}
