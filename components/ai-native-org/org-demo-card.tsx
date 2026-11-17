import Link from 'next/link'
import type { OrgDemo } from '@/lib/ai-native-org/types'
import { ORG_INDUSTRY_LABELS } from '@/lib/ai-native-org/types'

export function OrgDemoCard({ demo }: { demo: OrgDemo }) {
  return (
    <Link
      href={`/ai-native-org/${demo.slug}`}
      className="glass-panel glass-interactive flex h-full flex-col p-6 transition-transform hover:-translate-y-0.5"
      data-cta="org-demo-card"
      data-slug={demo.slug}
    >
      <div className="flex items-start justify-between gap-3">
        <span className="glass-chip glass-chip--accent text-[11.5px]">{ORG_INDUSTRY_LABELS[demo.industry]}</span>
        <span aria-hidden="true" className="text-sm text-text-dim">
          →
        </span>
      </div>
      <h3 className="mt-4 text-lg font-semibold leading-snug">{demo.name}</h3>
      <p className="mt-2 text-[14.5px] leading-relaxed text-muted-foreground">{demo.tagline}</p>
      <p className="mt-4 flex-1 text-[13.5px] leading-relaxed text-text-dim">{demo.summary}</p>
      <span className="mt-5 inline-flex items-center gap-1.5 text-[13px] font-semibold" style={{ color: 'var(--accent-ink)' }}>
        See the full demo
        <span aria-hidden="true">→</span>
      </span>
    </Link>
  )
}
