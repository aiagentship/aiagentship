'use client'

// Pre-audit calibration: three single-click pill questions the visitor answers
// while the website scraper runs in the background. Answers flow into the run
// so the synthesis agent can prioritize the selected bottleneck as Agent #1,
// scale hours by team size, and wire the chosen tools into the roadmap.

import { useState } from 'react'
import { useRouter, useSearchParams } from 'next/navigation'

type TeamSize = '1-5' | '6-15' | '16-50' | '50+'
type Bottleneck =
  | 'slow-proposals'
  | 'manual-reporting'
  | 'messy-onboarding'
  | 'inbox-triage'
type Tool =
  | 'hubspot'
  | 'notion'
  | 'slack'
  | 'google-workspace'
  | 'clickup-asana'
  | 'github'

const TEAM_SIZES: TeamSize[] = ['1-5', '6-15', '16-50', '50+']
const BOTTLENECKS: { id: Bottleneck; label: string }[] = [
  { id: 'slow-proposals', label: 'Slow proposals & RFPs' },
  { id: 'manual-reporting', label: 'Manual client reporting' },
  { id: 'messy-onboarding', label: 'Messy client onboarding' },
  { id: 'inbox-triage', label: 'Inbox & lead triage' },
]
const TOOLS: { id: Tool; label: string }[] = [
  { id: 'hubspot', label: 'HubSpot' },
  { id: 'notion', label: 'Notion' },
  { id: 'slack', label: 'Slack' },
  { id: 'google-workspace', label: 'Google Workspace' },
  { id: 'clickup-asana', label: 'ClickUp / Asana' },
  { id: 'github', label: 'GitHub' },
]

export function Calibrate({ initialUrl = '' }: { initialUrl?: string }) {
  const router = useRouter()
  const params = useSearchParams()
  const urlFromParams = params.get('url') ?? initialUrl
  const [teamSize, setTeamSize] = useState<TeamSize | null>(null)
  const [bottleneck, setBottleneck] = useState<Bottleneck | null>(null)
  const [tools, setTools] = useState<Tool[]>([])
  const [phase, setPhase] = useState<'idle' | 'submitting'>('idle')

  const toggleTool = (id: Tool) => {
    setTools((current) => (current.includes(id) ? current.filter((t) => t !== id) : [...current, id]))
  }

  const goToLanding = () => {
    const query = new URLSearchParams()
    query.set('url', urlFromParams)
    if (teamSize) query.set('team_size', teamSize)
    if (bottleneck) query.set('primary_bottleneck', bottleneck)
    if (tools.length) query.set('tool_stack', tools.join(','))
    router.push(`/ai-native-org-audit?${query.toString()}`)
  }

  return (
    <section className="py-20 px-6">
      <div className="mx-auto max-w-2xl">
        <div className="glass-panel p-8 sm:p-10">
          <span className="section-eyebrow">Calibrate your blueprint</span>
          <h2 className="mt-3 text-2xl font-semibold">30 seconds, then we build your plan</h2>
          <p className="mt-4 max-w-lg text-lg text-muted-foreground">
            Answer three quick questions so your agent team is built for your size,
            your biggest bottleneck and the tools you already use.
          </p>

          {/* Team size */}
          <div className="mt-10">
            <h3 className="text-[14px] font-semibold text-muted-foreground uppercase tracking-wider">
              Team size
            </h3>
            <div className="mt-4 flex flex-wrap gap-3">
              {TEAM_SIZES.map((size) => (
                <button
                  key={size}
                  type="button"
                  onClick={() => setTeamSize(size)}
                  className={`px-4 py-3 text-[14px] rounded-lg border transition-colors ${
                    teamSize === size
                      ? 'border-brand bg-brand text-white'
                      : 'border-border/60 text-text-dim hover:border-brand/50'
                  }`}
                >
                  {size}
                </button>
              ))}
            </div>
          </div>

          {/* Bottleneck */}
          <div className="mt-10">
            <h3 className="text-[14px] font-semibold text-muted-foreground uppercase tracking-wider">
              Biggest operational bottleneck
            </h3>
            <div className="mt-4 flex flex-wrap gap-3">
              {BOTTLENECKS.map((b) => (
                <button
                  key={b.id}
                  type="button"
                  onClick={() => setBottleneck(b.id)}
                  className={`px-4 py-3 text-[14px] rounded-lg border transition-colors ${
                    bottleneck === b.id
                      ? 'border-brand bg-brand text-white'
                      : 'border-border/60 text-text-dim hover:border-brand/50'
                  }`}
                >
                  {b.label}
                </button>
              ))}
            </div>
          </div>

          {/* Tool stack */}
          <div className="mt-10">
            <h3 className="text-[14px] font-semibold text-muted-foreground uppercase tracking-wider">
              Core tool stack (optional, pick any)
            </h3>
            <div className="mt-4 flex flex-wrap gap-3">
              {TOOLS.map((t) => (
                <button
                  key={t.id}
                  type="button"
                  onClick={() => toggleTool(t.id)}
                  className={`px-4 py-3 text-[14px] rounded-lg border transition-colors ${
                    tools.includes(t.id)
                      ? 'border-brand bg-brand text-white'
                      : 'border-border/60 text-text-dim hover:border-brand/50'
                  }`}
                >
                  {t.label}
                </button>
              ))}
            </div>
          </div>

          <div className="mt-10 flex items-center justify-between">
            <a
              href={`/ai-native-org-audit?url=${encodeURIComponent(urlFromParams)}`}
              className="text-[13px] text-text-dim underline hover:text-foreground"
            >
              Skip &amp; generate from website only
            </a>
            <button
              type="button"
              onClick={goToLanding}
              disabled={phase === 'submitting'}
              className="glass-button glass-button--primary"
            >
              {phase === 'submitting' ? 'Building your blueprint…' : 'Start my audit'}
            </button>
          </div>

          <p className="mt-6 text-[12.5px] text-text-dim">
            Skipping is fine. We will still map your public pages and suggest a starter agent team.
          </p>
        </div>
      </div>
    </section>
  )
}
