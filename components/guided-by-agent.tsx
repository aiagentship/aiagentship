import type { CSSProperties, ReactNode } from 'react'
import Link from 'next/link'

export function GuidedByAgent({
  name,
  role,
  image,
  accent,
  href,
  cta,
  children,
}: {
  name: string
  role: string
  image: string
  accent: string
  href: string
  cta: string
  children: ReactNode
}) {
  return (
    <section className="py-20 px-6" aria-labelledby="guided-h">
      <div className="guided-banner mx-auto max-w-7xl rounded-3xl border border-[rgba(0,0,0,.06)] bg-white p-8 shadow-sm md:p-12">
        <div className="max-w-xl">
          <p className="font-tech flex items-center gap-2 text-[11px] text-slate-500">
            <span className="h-1.5 w-1.5 rounded-full" style={{ background: accent }} />
            GUIDED BY // {role}
          </p>
          <h2 id="guided-h" className="mt-3 text-2xl font-semibold tracking-[-.02em] md:text-3xl">{name} is on this page.</h2>
          <p className="mt-3 text-[15px] leading-relaxed text-muted-foreground">{children}</p>
          <Link href={href} className="glass-button glass-button--primary mt-6">{cta}</Link>
        </div>
        <div className="guided-banner__avatar" style={{ '--agent-accent': accent } as CSSProperties}>
          <div className="agent-badge">
            <img src={image} alt="" width={150} height={150} loading="lazy" decoding="async" />
          </div>
        </div>
      </div>
    </section>
  )
}
