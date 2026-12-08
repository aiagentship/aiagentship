const reasons = [
  {
    n: '01',
    title: 'Zero migration',
    body: 'Your Company Brain lives on top of Drive, Notion, Slack, Telegram, CRM, and ERP. We structure and permission what you already have instead of forcing a rip-and-replace.',
  },
  {
    n: '02',
    title: 'Human approval, always',
    body: 'Every external email, SOW, filing, or financial action pauses at a Slack or Telegram card with citations and verified numbers. Approve, edit, or reject. Your edits train the next run.',
  },
  {
    n: '03',
    title: 'Owned infrastructure',
    body: 'You own the code, SKILL.md files, Markdown Company Brain, and infrastructure. Direct pass-through API and compute billing. No token markup, no lock-in.',
  },
]

export function WhyChooseUs() {
  return (
    <section className="why-choose-section py-20 px-6" aria-labelledby="why-choose-h">
      <div className="mx-auto max-w-7xl">
        <div className="max-w-3xl">
          <span className="section-eyebrow font-tech">[ 03 // WHY AI AGENTSHIP ]</span>
          <h2 id="why-choose-h" className="mt-3 text-3xl font-semibold tracking-[-.03em] md:text-4xl">Why document-heavy businesses choose us.</h2>
          <p className="mt-4 text-[17px] leading-relaxed text-muted-foreground">Expertise is the product. The Harness makes it repeatable without making it generic.</p>
        </div>
        <div className="why-grid mt-12">
          {reasons.map((reason) => (
            <article key={reason.n} className="premium-card--white rounded-3xl border border-[rgba(0,0,0,.06)] bg-white p-8 md:p-10">
              <p className="font-tech text-[11px] text-slate-400">{reason.n}</p>
              <h3 className="mt-3 text-[22px] font-semibold tracking-[-.02em]">{reason.title}</h3>
              <p className="mt-3 text-[15px] leading-relaxed text-muted-foreground">{reason.body}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}
