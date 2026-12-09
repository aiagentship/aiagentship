export function ProblemOutcome({
  problemTitle,
  problemBody,
  problems,
  outcomeTitle,
  outcomeBody,
  outcomes,
}: {
  problemTitle: string
  problemBody: string
  problems: string[]
  outcomeTitle: string
  outcomeBody: string
  outcomes: string[]
}) {
  return (
    <section className="py-16 px-6" aria-labelledby="problem-outcome-h">
      <div className="mx-auto grid max-w-7xl gap-5 lg:grid-cols-2">
        <article className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm md:p-8">
          <span className="section-eyebrow font-tech">[ THE PROBLEM ]</span>
          <h2 id="problem-outcome-h" className="mt-3 text-2xl font-semibold tracking-[-.02em]">{problemTitle}</h2>
          <p className="mt-3 text-[14.5px] leading-relaxed text-muted-foreground">{problemBody}</p>
          <ul className="mt-5 space-y-2">
            {problems.map((item) => (
              <li key={item} className="flex gap-3 text-[13.5px] leading-relaxed text-slate-700">
                <span aria-hidden="true" className="mt-1 h-1.5 w-1.5 shrink-0 rounded-full bg-slate-400" />
                {item}
              </li>
            ))}
          </ul>
        </article>
        <article className="rounded-2xl border border-[#0D4A36]/25 bg-[#F7FAF8] p-6 shadow-sm md:p-8">
          <span className="section-eyebrow font-tech">[ THE OUTCOME ]</span>
          <h2 className="mt-3 text-2xl font-semibold tracking-[-.02em]">{outcomeTitle}</h2>
          <p className="mt-3 text-[14.5px] leading-relaxed text-muted-foreground">{outcomeBody}</p>
          <ul className="mt-5 space-y-2">
            {outcomes.map((item) => (
              <li key={item} className="flex gap-3 text-[13.5px] leading-relaxed text-slate-700">
                <span aria-hidden="true" className="mt-1 h-1.5 w-1.5 shrink-0 rounded-full bg-[#0D4A36]" />
                {item}
              </li>
            ))}
          </ul>
        </article>
      </div>
    </section>
  )
}
