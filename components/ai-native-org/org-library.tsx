'use client'

import { useMemo, useState } from 'react'
import { track } from '@vercel/analytics/react'
import { ORG_DEMOS, ORG_INDUSTRIES, ORG_INDUSTRY_LABELS, type OrgIndustry } from '@/lib/ai-native-org'
import { OrgDemoCard } from './org-demo-card'

type Filter = OrgIndustry | 'all'

export function OrgLibrary() {
  const [filter, setFilter] = useState<Filter>('all')

  const demos = useMemo(
    () => (filter === 'all' ? ORG_DEMOS : ORG_DEMOS.filter((demo) => demo.industry === filter)),
    [filter],
  )

  const counts = useMemo(() => {
    const map = new Map<OrgIndustry, number>()
    for (const demo of ORG_DEMOS) map.set(demo.industry, (map.get(demo.industry) ?? 0) + 1)
    return map
  }, [])

  const chips: { value: Filter; label: string }[] = [
    { value: 'all', label: `All (${ORG_DEMOS.length})` },
    ...ORG_INDUSTRIES.map((industry) => ({
      value: industry as Filter,
      label: `${ORG_INDUSTRY_LABELS[industry]} (${counts.get(industry) ?? 0})`,
    })),
  ]

  return (
    <section className="!py-10" aria-label="Demo library">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div className="flex flex-wrap gap-2" role="group" aria-label="Filter demos by industry">
          {chips.map((chip) => {
            const active = filter === chip.value
            return (
              <button
                key={chip.value}
                type="button"
                onClick={() => {
                  setFilter(chip.value)
                  track('org_library_filter', { filter: chip.value })
                }}
                aria-pressed={active}
                className={`glass-chip cursor-pointer px-4 py-2 text-[13px] font-semibold transition ${active ? 'glass-chip--accent' : 'hover:border-white/90'}`}
              >
                {chip.label}
              </button>
            )
          })}
        </div>
        <p className="text-[13px] text-text-dim" aria-live="polite">
          Showing {demos.length} of {ORG_DEMOS.length} demos
        </p>
      </div>

      <div className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {demos.map((demo) => (
          <OrgDemoCard key={demo.slug} demo={demo} />
        ))}
      </div>
    </section>
  )
}
