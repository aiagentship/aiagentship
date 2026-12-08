import type { ReactNode } from 'react'
import { ContentShell } from '@/components/content-shell'

export type LegalSection = { id: string; title: string; body: ReactNode }

export function LegalPage({ eyebrow, title, updated, intro, sections }: { eyebrow: string; title: string; updated: string; intro: string; sections: LegalSection[] }) {
  return (
    <ContentShell>
      <header className="page-hero !px-0 !pt-0" aria-labelledby="legal-h">
        <span className="section-eyebrow">{eyebrow}</span>
        <h1 id="legal-h" className="mt-3">{title}</h1>
        <p className="mt-4 text-[13px] font-semibold uppercase tracking-wide text-slate-500">Last updated: {updated}</p>
        <p className="mt-4 max-w-3xl text-lg text-slate-600">{intro}</p>
      </header>
      <div className="grid gap-6 pb-8 lg:grid-cols-[240px_1fr]">
        <nav aria-label="On this page" className="h-fit rounded-2xl border border-slate-200 bg-white p-4 shadow-sm lg:sticky lg:top-28">
          <p className="text-[11px] font-semibold uppercase tracking-wide text-slate-500">On this page</p>
          <ol className="mt-2 space-y-1 text-[12.5px]">
            {sections.map((section, index) => (
              <li key={section.id}><a href={`#${section.id}`} className="block rounded-lg px-2 py-1 text-slate-700 hover:bg-slate-50 hover:text-slate-900">{index + 1}. {section.title}</a></li>
            ))}
          </ol>
        </nav>
        <div className="min-w-0 space-y-5">
          {sections.map((section, index) => (
            <section key={section.id} id={section.id} className="scroll-mt-28 rounded-2xl border border-slate-200 bg-white p-6 shadow-sm md:p-8">
              <h2 className="text-xl font-semibold">{index + 1}. {section.title}</h2>
              <div className="mt-3 space-y-3 text-[14.5px] leading-relaxed text-muted-foreground">{section.body}</div>
            </section>
          ))}
        </div>
      </div>
    </ContentShell>
  )
}
