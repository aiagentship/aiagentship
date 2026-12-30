const STEPS = [
  { n: '01', title: 'Subscribe on Whop', body: 'Your client starts a trial and subscribes on your Whop storefront. No billing portal to build.' },
  { n: '02', title: 'Receive the MCP access key', body: 'Whop licenses provision an access key for the Service App, per workspace or per seat.' },
  { n: '03', title: 'Their agent calls your expertise', body: 'Claude, Codex or a custom harness calls your MCP tools inside the subscription limits, with partner sign-off on high-stakes answers.' },
]

const WHY = [
  ['Zero billing code', 'Subscriptions, trials and invoices handled by Whop.'],
  ['License keys', 'Access to your MCP server gated per subscription.'],
  ['Payouts & affiliates', 'Get paid and let partners share revenue.'],
  ['Launch in days', 'Storefront live without a payments team.'],
]

export function WhopSection() {
  return (
    <section id="revenue-model" className="py-20 px-6 scroll-mt-24" aria-labelledby="whop-h">
      <div className="mx-auto max-w-7xl rounded-2xl border border-slate-900 bg-white p-6 shadow-sm md:p-10">
        <div className="max-w-4xl">
          <span className="section-eyebrow font-tech">[ MONETIZATION &amp; DISTRIBUTION // POWERED BY WHOP ]</span>
          <h2 id="whop-h" className="mt-3">From partner expertise to a live paid subscription on Whop.</h2>
          <p className="mt-4 text-[16px] leading-relaxed text-muted-foreground">
            Whop is where digital products sell: storefront, checkout, subscriptions, trials, license keys and payouts in one place. We build in Whop for every Service App - your app runs on your own server, and Whop is the storefront that turns it into recurring revenue. Your clients subscribe, receive an MCP access key, and call your expertise inside Claude or Codex from Day 1.
          </p>
        </div>

        <div className="mt-8 grid gap-4 md:grid-cols-3">
          {STEPS.map((step) => (
            <article key={step.n} className="rounded-xl border border-slate-200 bg-slate-50 p-5">
              <p className="font-tech text-[22px] font-semibold leading-none text-[#0D4A36]/30">{step.n}</p>
              <h3 className="mt-3 text-[15px] font-semibold">{step.title}</h3>
              <p className="mt-2 text-[13.5px] leading-relaxed text-muted-foreground">{step.body}</p>
            </article>
          ))}
        </div>

        <div className="mt-6 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
          {WHY.map(([title, body]) => (
            <div key={title} className="rounded-xl border border-slate-200 bg-white p-4">
              <p className="text-[13px] font-semibold text-slate-900">{title}</p>
              <p className="mt-1 text-[12.5px] leading-relaxed text-slate-600">{body}</p>
            </div>
          ))}
        </div>

        <div className="mt-8 flex flex-wrap items-center gap-3 rounded-xl border border-slate-200 bg-[#F7FAF8] p-5">
          <div className="flex-1">
            <p className="text-[14px] font-semibold text-slate-900">Ready to sell your Service App on Whop?</p>
            <p className="mt-1 text-[13px] text-slate-600">Create your Whop account, then we wire your storefront, license keys and MCP access.</p>
          </div>
          <div className="flex flex-wrap gap-2">
            <a href="https://whop.com/start/?code=UFSTGE" target="_blank" rel="noopener noreferrer" className="glass-button glass-button--primary">
              Sign up for Whop →
            </a>
            <a href="https://whop.com/ai-agentship-com/" target="_blank" rel="noopener noreferrer" className="glass-button">
              Agentship Intel &amp; Builder Engine ($250/mo)
            </a>
          </div>
        </div>
        <p className="mt-3 text-[12px] text-slate-500">Subscribers to Agentship Intel can credit their $250/mo toward a custom Studio build. The Whop sign-up link is a referral link.</p>
      </div>
    </section>
  )
}