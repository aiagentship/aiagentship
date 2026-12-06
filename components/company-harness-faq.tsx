const faqs = [
  {
    q: 'Can’t we just use ChatGPT or Claude directly?',
    a: 'You can, but raw models lack memory and guardrails. If you use ChatGPT, your team still has to manually upload every file, re-paste your company rules every time, and verify the math. The Company Harness automates the ingestion, enforces your rules deterministically, and provides an audit trail. You are paying for the governed workflow, not just the text generation. You still use ChatGPT or Claude or Grok Build, but they run the business instead of you running them.',
  },
  {
    q: 'Do we need to migrate our data to a new platform?',
    a: 'No. The Company Harness lives on top of the tools your team already trusts: Google Drive, Notion, Slack, CRM. Your data stays in your infrastructure. Zero forced migration.',
  },
  {
    q: 'What happens if the AI makes a mistake?',
    a: 'Every high-stakes action pauses at a Human-in-the-Loop Approval Gate in Slack or Telegram. Because we use bounding-box citations, your team can verify the AI’s reasoning in seconds before clicking Approve.',
  },
  {
    q: 'How do the agents get better over time?',
    a: 'Every human approval, edit, rejection, exception flag, and edge-case override is captured into SKILL.md and the golden evaluation set. The next run is calibrated against those examples, so accuracy compounds instead of resetting.',
  },
]

export function CompanyHarnessFaq() {
  return (
    <section id="faq" className="py-20 px-6" aria-labelledby="faq-h">
      <div className="mx-auto max-w-7xl rounded-2xl border border-slate-200 bg-white p-6 shadow-sm md:p-10">
        <span className="section-eyebrow">FAQ</span>
        <h2 id="faq-h" className="mt-3">Questions, answered.</h2>
        <div className="mt-8 space-y-3">
          {faqs.map((faq) => (
            <details key={faq.q} className="glass-faq-item rounded-xl border border-slate-200 bg-white px-0 shadow-sm">
              <summary className="flex w-full cursor-pointer list-none items-center justify-between gap-4 px-5 py-4 text-[15.5px] font-semibold">
                {faq.q}
                <span aria-hidden="true" className="text-text-dim">+</span>
              </summary>
              <div className="px-5 pb-5 text-[15px] leading-relaxed text-muted-foreground">{faq.a}</div>
            </details>
          ))}
        </div>
      </div>
    </section>
  )
}
