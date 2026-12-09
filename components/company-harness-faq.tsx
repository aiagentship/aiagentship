import { HOME_FAQS } from '@/lib/faq-content'

export function CompanyHarnessFaq() {
  return (
    <section id="faq" className="py-20 px-6" aria-labelledby="faq-h">
      <div className="mx-auto max-w-7xl rounded-2xl border border-slate-200 bg-white p-6 shadow-sm md:p-10">
        <span className="section-eyebrow">FAQ</span>
        <h2 id="faq-h" className="mt-3">Questions, answered.</h2>
        <div className="mt-8 space-y-3">
          {HOME_FAQS.map((faq) => (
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
