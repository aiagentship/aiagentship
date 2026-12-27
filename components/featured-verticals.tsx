import Link from 'next/link'
import { FEATURED_VERTICALS } from '@/lib/industries/featured'

export function FeaturedVerticals() {
  return (
    <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
      {FEATURED_VERTICALS.map((vertical) => (
        <article key={vertical.name} className="flex min-w-0 flex-col rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
          <h2 className="text-base font-semibold leading-snug text-slate-900">{vertical.name}</h2>
          <p className="mt-2 flex-1 text-[13.5px] leading-relaxed text-muted-foreground">{vertical.description}</p>
          <Link href={vertical.href} className="mt-4 text-[12.5px] font-semibold text-slate-900 hover:underline">See how we serve this firm →</Link>
        </article>
      ))}
    </div>
  )
}
