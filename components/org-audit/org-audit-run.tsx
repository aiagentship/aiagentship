'use client'

// The audit flow: live progress -> "what we found" -> gap questions -> blueprint.
// Research and blueprint each stream over one long request (SSE) so progress and
// results always land on the instance that computed them.

import { Suspense, useCallback, useEffect, useRef, useState } from 'react'
import { useRouter, useSearchParams } from 'next/navigation'
import type { Finding, GapQuestion, RunStatus } from '@/lib/org-audit/types'

type Phase = 'starting' | 'findings' | 'questions' | 'building' | 'error'

type DonePayload = {
  runId: string
  domain: string
  summary: string
  findings: Finding[]
  pagesRead: number
  searchesRun: number
  degraded: string[]
  warnings: string[]
  questions: GapQuestion[]
}

const GROUP_LABELS: Record<string, string> = {
  company: 'Company',
  offers: 'Offers and services',
  audience: 'Who they serve',
  size: 'Size signals',
  tools: 'Tools detected',
  hiring: 'Hiring signals',
}

const CONFIDENCE_LABEL: Record<string, string> = {
  high: 'High confidence',
  medium: 'Medium confidence',
  low: 'Low confidence',
}

const SOURCE_LABEL: Record<string, string> = {
  website: 'From your website',
  search: 'From search results',
  user_answer: 'From your answer',
  inferred: 'Inferred, not stated on the page',
}

/** Read an SSE body produced by our routes and dispatch named events. */
async function readSSE(
  response: Response,
  handlers: Record<string, (data: Record<string, unknown>) => void>,
): Promise<void> {
  if (!response.ok || !response.body) {
    const body = await response.json().catch(() => ({}))
    throw new Error((body as { error?: string }).error || 'Something went wrong. Please try again.')
  }
  const reader = response.body.getReader()
  const decoder = new TextDecoder()
  let buffer = ''

  for (;;) {
    const { done, value } = await reader.read()
    if (done) break
    buffer += decoder.decode(value, { stream: true })
    const chunks = buffer.split('\n\n')
    buffer = chunks.pop() ?? ''
    for (const chunk of chunks) {
      const eventMatch = /^event: (.+)$/m.exec(chunk)
      const dataMatch = /^data: (.+)$/m.exec(chunk)
      if (!eventMatch || !dataMatch) continue
      const handler = handlers[eventMatch[1]]
      if (!handler) continue
      try {
        handler(JSON.parse(dataMatch[1]))
      } catch {
        // Ignore malformed frames rather than killing the run.
      }
    }
  }
}

function RunFlow() {
  const router = useRouter()
  const searchParams = useSearchParams()
  const runId = searchParams.get('run') ?? ''

  const [phase, setPhase] = useState<Phase>('starting')
  const [status, setStatus] = useState<RunStatus>({
    stage: 'created',
    message: 'Starting',
    progress: 4,
  })
  const [payload, setPayload] = useState<DonePayload | null>(null)
  const [findings, setFindings] = useState<Finding[]>([])
  const [questions, setQuestions] = useState<GapQuestion[]>([])
  const [answers, setAnswers] = useState<Record<string, string | string[] | null>>({})
  const [error, setError] = useState('')
  const [resultId, setResultId] = useState('')
  const startedRef = useRef(false)
  const submittedRef = useRef(false)

  const startResearch = useCallback(async () => {
    if (!runId || startedRef.current) return
    startedRef.current = true
    try {
      const response = await fetch('/api/org-audit/start', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ runId }),
      })
      await readSSE(response, {
        status: (data) => setStatus(data as unknown as RunStatus),
        done: (data) => {
          const done = data as unknown as DonePayload
          setPayload(done)
          setFindings(done.findings ?? [])
          setQuestions(done.questions ?? [])
          setPhase('findings')
        },
        error: (data) => {
          setError(String(data.message ?? 'Something went wrong.'))
          setPhase('error')
        },
      })
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Something went wrong.')
      setPhase('error')
    }
  }, [runId])

  useEffect(() => {
    void startResearch()
  }, [startResearch])

  // Redirect when the blueprint is done.
  useEffect(() => {
    if (resultId) router.push(`/ai-native-org-audit/results/${resultId}`)
  }, [resultId, router])

  async function submitAnswers() {
    if (submittedRef.current) return
    submittedRef.current = true
    setPhase('building')
    setStatus({ stage: 'blueprinting', message: 'Designing your agent team', progress: 94 })
    try {
      const response = await fetch('/api/org-audit/answers', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ runId, answers }),
      })
      await readSSE(response, {
        status: (data) => setStatus(data as unknown as RunStatus),
        done: (data) => setResultId(String(data.resultId ?? '')),
        error: (data) => {
          setError(String(data.message ?? 'Something went wrong.'))
          setPhase('error')
        },
      })
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Something went wrong.')
      setPhase('error')
    }
  }

  /* ---------------------------------------------------------------- */
  /* Phase: progress                                                   */
  /* ---------------------------------------------------------------- */

  if (phase === 'starting') {
    return (
      <section className="!py-10">
        <div className="glass-panel glass-strong mx-auto max-w-2xl p-6 sm:p-10">
          <span className="section-eyebrow">Step 1 of 3</span>
          <h1 className="mt-3">Studying your public footprint</h1>
          <p className="mt-4 text-[15px] text-muted-foreground">{status.message}…</p>

          <div className="cat-bar mt-6" aria-hidden="true">
            <span style={{ width: `${Math.max(6, Math.min(100, status.progress))}%` }} />
          </div>

          <ul className="mt-6 space-y-2 text-[13.5px] text-text-dim" aria-live="polite">
            <li className={status.progress >= 6 ? 'text-foreground' : ''}>Reading your site</li>
            <li className={status.progress >= 46 ? 'text-foreground' : ''}>Mapping your services and process</li>
            <li className={status.progress >= 74 ? 'text-foreground' : ''}>Mapping your workflows</li>
            <li className={status.progress >= 80 ? 'text-foreground' : ''}>Finding the gaps to ask about</li>
          </ul>

          <p className="mt-6 text-[12.5px] leading-relaxed text-text-dim">
            This usually takes under 3 minutes. We only read public pages, and we never fetch logins, admin
            areas or social profiles.
          </p>
        </div>
      </section>
    )
  }

  /* ---------------------------------------------------------------- */
  /* Phase: what we found                                              */
  /* ---------------------------------------------------------------- */

  if (phase === 'findings') {
    const grouped = new Map<string, Finding[]>()
    for (const finding of findings) {
      const list = grouped.get(finding.group) ?? []
      list.push(finding)
      grouped.set(finding.group, list)
    }

    return (
      <section className="!py-10">
        <div className="mx-auto max-w-3xl">
          <span className="section-eyebrow">Step 2 of 3</span>
          <h1 className="mt-3">What we found about {payload?.domain}</h1>

          <div className="mt-4 rounded-lg border border-brand/20 bg-brand/5 p-3 text-[13.5px] text-foreground">
            Review the findings below and edit anything that looks off. Your answers in the next step will
            carry the blueprint, so accuracy here matters.
          </div>

          {payload?.summary && (
            <p className="mt-4 text-[15.5px] leading-relaxed text-muted-foreground">{payload.summary}</p>
          )}

          <p className="mt-3 text-[13px] text-text-dim">
            {payload?.pagesRead ?? 0} pages read · {payload?.searchesRun ?? 0} searches run
            {payload?.warnings?.length ? ` · ${payload.warnings[0]}` : ''}
          </p>

          {findings.length === 0 && (
            <div className="glass-inset mt-6 p-5 text-[14px] text-muted-foreground">
              We could not read enough of your site to list findings. Your answers below will carry the
              blueprint.
            </div>
          )}

          <div className="mt-6 space-y-6">
            {[...grouped.entries()].map(([group, items]) => (
              <div key={group} className="glass-panel p-5">
                <h2 className="text-[16px] font-semibold">{GROUP_LABELS[group] ?? group}</h2>
                <ul className="mt-4 space-y-4">
                  {items.map((finding) => (
                    <li key={finding.id} className="glass-inset p-4">
                      <div className="flex flex-wrap items-start justify-between gap-2">
                        <span className="text-[13px] font-semibold uppercase tracking-wide text-text-dim">
                          {finding.label}
                        </span>
                        <span className="flex gap-2 text-[12px] text-text-dim">
                          <span>{SOURCE_LABEL[finding.evidence.source_type] ?? finding.evidence.source_type}</span>
                          <span aria-hidden="true">·</span>
                          <span>{CONFIDENCE_LABEL[finding.evidence.confidence] ?? finding.evidence.confidence}</span>
                        </span>
                      </div>

                      {finding.editable ? (
                        <input
                          className="glass-input mt-2 w-full px-3 py-2 text-[14px]"
                          value={finding.value}
                          aria-label={`Edit ${finding.label}`}
                          onChange={(event) =>
                            setFindings((current) =>
                              current.map((entry) =>
                                entry.id === finding.id
                                  ? {
                                      ...entry,
                                      value: event.target.value,
                                      evidence: { ...entry.evidence, value: event.target.value },
                                    }
                                  : entry,
                              ),
                            )
                          }
                        />
                      ) : (
                        <p className="mt-2 text-[14.5px]">{finding.value}</p>
                      )}

                      <div className="mt-2 flex flex-wrap items-center justify-between gap-2">
                        <a
                          href={finding.evidence.source_url}
                          target="_blank"
                          rel="noopener noreferrer nofollow"
                          className="text-[12px] underline text-text-dim hover:text-foreground"
                        >
                          View source
                        </a>
                        <button
                          type="button"
                          onClick={() =>
                            setFindings((current) => {
                              const removed = current.find((entry) => entry.id === finding.id)
                              // Keep a record of removal as a skipped answer-style evidence entry.
                              if (removed) {
                                setAnswers((prev) => ({
                                  ...prev,
                                  [`removed_${finding.id}`]: '__removed',
                                }))
                              }
                              return current.filter((entry) => entry.id !== finding.id)
                            })
                          }
                          className="text-[12px] text-text-dim underline hover:text-foreground"
                        >
                          Remove this
                        </button>
                      </div>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>

          <div className="mt-8 flex flex-wrap gap-3">
            <button
              type="button"
              onClick={() => setPhase('questions')}
              className="glass-button glass-button--primary"
            >
              Continue to a few questions
            </button>
          </div>

          <p className="mt-4 text-[12.5px] leading-relaxed text-text-dim">
            Everything here came from public pages or search results, and every item shows its source. Edit or
            remove anything that is wrong.
          </p>
        </div>
      </section>
    )
  }

  /* ---------------------------------------------------------------- */
  /* Phase: gap questions                                              */
  /* ---------------------------------------------------------------- */

  if (phase === 'questions') {
    return (
      <section className="!py-10">
        <div className="mx-auto max-w-2xl">
          <span className="section-eyebrow">Step 3 of 3</span>
          <h1 className="mt-3">A few questions to fill the gaps</h1>
          <p className="mt-3 text-[14.5px] text-muted-foreground">
            {questions.length
              ? `${questions.length} question${questions.length === 1 ? '' : 's'}, all skippable. We prefilled anything your site already told us.`
              : 'Your site answered everything we ask. You can go straight to your blueprint.'}
          </p>

          <div className="mt-6 space-y-5">
            {questions.map((question) => {
              const value = answers[question.key]
              return (
                <div key={question.id} className="glass-panel p-5">
                  <label className="block text-[15px] font-semibold" htmlFor={`q-${question.key}`}>
                    {question.prompt}
                  </label>
                  {question.help && <p className="mt-1 text-[13px] text-text-dim">{question.help}</p>}

                  {question.guess && (
                    <p className="mt-2 text-[12.5px] text-text-dim">
                      We guessed: <span className="text-foreground">{question.guess}</span>
                      {question.guessSource === 'inferred' ? ' (inferred)' : ''}. Change it if wrong.
                    </p>
                  )}

                  {question.kind === 'choice' && question.options && (
                    <div className="mt-3 grid gap-2 sm:grid-cols-2">
                      {question.options.map((option) => {
                        const selected = value === option.value
                        return (
                          <button
                            key={option.value}
                            type="button"
                            onClick={() => setAnswers((prev) => ({ ...prev, [question.key]: option.value }))}
                            className={`glass-inset px-4 py-3 text-left text-[14px] transition ${
                              selected ? 'ring-2 ring-[var(--brand,#2A8C82)]' : ''
                            }`}
                          >
                            {option.label}
                          </button>
                        )
                      })}
                    </div>
                  )}

                  {question.kind === 'multi' && question.options && (
                    <div className="mt-3 grid gap-2 sm:grid-cols-2">
                      {question.options.map((option) => {
                        const list = Array.isArray(value) ? value : []
                        const selected = list.includes(option.value)
                        return (
                          <button
                            key={option.value}
                            type="button"
                            onClick={() =>
                              setAnswers((prev) => {
                                const current = Array.isArray(prev[question.key]) ? (prev[question.key] as string[]) : []
                                const next = selected
                                  ? current.filter((entry) => entry !== option.value)
                                  : [...current, option.value]
                                return { ...prev, [question.key]: next }
                              })
                            }
                            className={`glass-inset px-4 py-3 text-left text-[14px] transition ${
                              selected ? 'ring-2 ring-[var(--brand,#2A8C82)]' : ''
                            }`}
                          >
                            {selected ? '✓ ' : ''}
                            {option.label}
                          </button>
                        )
                      })}
                    </div>
                  )}

                  {question.kind === 'text' && (
                    <input
                      id={`q-${question.key}`}
                      type="text"
                      maxLength={600}
                      value={typeof value === 'string' ? value : ''}
                      onChange={(event) => setAnswers((prev) => ({ ...prev, [question.key]: event.target.value }))}
                      placeholder="One sentence is plenty"
                      className="glass-input mt-3 w-full px-4 py-3 text-[15px]"
                    />
                  )}

                  <div className="mt-3 flex items-center justify-between">
                    <span className="text-[12px] text-text-dim">Skippable</span>
                    <button
                      type="button"
                      onClick={() => setAnswers((prev) => ({ ...prev, [question.key]: null }))}
                      className="text-[12px] text-text-dim underline hover:text-foreground"
                    >
                      Skip this one
                    </button>
                  </div>
                </div>
              )
            })}
          </div>

          <button
            type="button"
            onClick={() => void submitAnswers()}
            className="glass-button glass-button--primary mt-6 w-full sm:w-auto"
          >
            Build my blueprint
          </button>

          <p className="mt-4 text-[12.5px] leading-relaxed text-text-dim">
            Do not enter passwords or confidential client documents. The AI providers that process this audit
            handle the information entered. Store only what is needed and ask us to delete it at any time.
          </p>
        </div>
      </section>
    )
  }

  /* ---------------------------------------------------------------- */
  /* Phase: building                                                   */
  /* ---------------------------------------------------------------- */

  if (phase === 'building') {
    return (
      <section className="!py-10">
        <div className="glass-panel glass-strong mx-auto max-w-2xl p-6 sm:p-10">
          <span className="section-eyebrow">Almost there</span>
          <h1 className="mt-3">Designing your agent team</h1>
          <p className="mt-4 text-[15px] text-muted-foreground">{status.message}…</p>
          <div className="cat-bar mt-6" aria-hidden="true">
            <span style={{ width: `${Math.max(40, Math.min(100, status.progress))}%` }} />
          </div>
          <ul className="mt-6 space-y-2 text-[13.5px] text-text-dim" aria-live="polite">
            <li>Scoring your readiness in code</li>
            <li>Mapping workflows to the right level of autonomy</li>
            <li>Picking agents from the role library</li>
            <li>Drafting your Company Brain preview</li>
          </ul>
        </div>
      </section>
    )
  }

  /* ---------------------------------------------------------------- */
  /* Phase: error                                                      */
  /* ---------------------------------------------------------------- */

  return (
    <section className="!py-10">
      <div className="glass-panel glass-strong mx-auto max-w-2xl p-6 sm:p-10">
        <h1>Something went wrong</h1>
        <p className="mt-4 text-[15px] text-muted-foreground">{error}</p>
        <div className="mt-6 flex flex-wrap gap-3">
          <button
            type="button"
            onClick={() => {
              startedRef.current = false
              submittedRef.current = false
              setError('')
              setPhase('starting')
              void startResearch()
            }}
            className="glass-button glass-button--primary"
          >
            Try again
          </button>
          <a href="/ai-native-org-audit" className="glass-button">
            Start over
          </a>
        </div>
      </div>
    </section>
  )
}

export function OrgAuditRun() {
  return (
    <Suspense
      fallback={
        <section className="!py-10">
          <div className="glass-panel mx-auto max-w-2xl p-8 text-[15px] text-muted-foreground">Loading…</div>
        </section>
      }
    >
      <RunFlow />
    </Suspense>
  )
}
