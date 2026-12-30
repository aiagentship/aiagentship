'use client'

import { useMemo, useRef, useState } from 'react'
import Link from 'next/link'
import {
  RECIPES,
  DEPARTMENTS,
  INDUSTRIES,
  filterRecipes,
  departmentCounts,
  industryCounts,
  stackCounts,
  suggestRecipes,
  commonTools,
} from '@/lib/agent-cookbook/recipes'
import type { RecipeDepartment, RecipeIndustry } from '@/lib/agent-cookbook/types'
import type { CookbookRecipe } from '@/lib/agent-cookbook/recipes'
import type { GeneratedRecipe } from '@/lib/agent-cookbook/schema'
import { BlueprintGate, RecipeCard, RecipeCode, RecipeFlow, RecipeMeta } from './recipe-parts'

const EXAMPLES = [
  'Automate clinical trial intake',
  'Triage inbound leads from our website',
  'Turn webinars into a week of content',
  'Audit our SaaS spend every month',
]

function slugify(s: string): string {
  return s
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '')
    .slice(0, 48)
}

export function CookbookClient() {
  const [query, setQuery] = useState('')
  const [department, setDepartment] = useState<RecipeDepartment | 'All'>('All')
  const [industry, setIndustry] = useState<RecipeIndustry | 'All'>('All')
  const [stack, setStack] = useState<string | 'All'>('All')

  const [genState, setGenState] = useState<'idle' | 'running' | 'error'>('idle')
  const [genError, setGenError] = useState('')
  const [generated, setGenerated] = useState<CookbookRecipe | null>(null)
  const generatedRef = useRef<HTMLDivElement | null>(null)

  const trimmed = query.trim()

  const results = useMemo(
    () => filterRecipes({ query, department, industry, stack }),
    [query, department, industry, stack],
  )
  const deptChips = useMemo(() => departmentCounts(), [])
  const industryChips = useMemo(() => industryCounts(), [])
  const stackChips = useMemo(() => stackCounts(), [])
  const suggestionPool = useMemo(
    () => (filterRecipes({ department, industry }).length > 0 ? filterRecipes({ department, industry }) : RECIPES),
    [department, industry],
  )
  const suggestions = useMemo(() => suggestRecipes(trimmed, 3, suggestionPool), [trimmed, suggestionPool])
  const suggestedTools = useMemo(() => commonTools(suggestionPool, 4), [suggestionPool])

  async function generate() {
    if (trimmed.length < 10) {
      setGenState('error')
      setGenError('Describe the workflow problem in a few more words, then generate.')
      return
    }
    setGenState('running')
    setGenError('')
    setGenerated(null)
    try {
      const response = await fetch('/api/agent-cookbook/generate', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          problem: trimmed,
          ...(department !== 'All' ? { departmentHint: department } : {}),
          ...(industry !== 'All' ? { industryHint: industry } : {}),
        }),
      })
      const body = await response.json().catch(() => ({}))
      if (!response.ok) throw new Error(body.error || 'Could not generate a recipe.')
      const r = body.recipe as GeneratedRecipe
      const id = `custom-${slugify(r.title) || 'recipe'}`
      setGenerated({ id, slug: id, ...r })
      setGenState('idle')
      setTimeout(() => generatedRef.current?.scrollIntoView({ behavior: 'smooth', block: 'start' }), 50)
    } catch (err) {
      setGenState('error')
      setGenError(err instanceof Error ? err.message : 'Something went wrong.')
    }
  }

  return (
    <>
      <header className="page-hero !px-0 !pt-0 text-center">
        <span className="section-eyebrow">Free agent app · {RECIPES.length} recipes</span>
        <h1 className="mx-auto mt-3 max-w-3xl">Agent Cookbook</h1>
        <p className="mx-auto mt-6 max-w-2xl text-lg text-muted-foreground">
          Copy-ready agent recipes for the work you actually do. Filter by department, industry or tech stack, open a recipe for
          its trigger, tools, time-to-value and handoff flow, then copy the SKILL.md or workflow JSON. Free, no sign-up.
        </p>
        <div className="mt-6 flex flex-wrap justify-center gap-2 text-[12px] text-text-dim">
          <span className="glass-chip">Sales · Marketing · Support · Operations · Finance · Engineering · People · Legal</span>
            <span className="glass-chip">Industries: B2B SaaS · Agencies · Professional services · Healthcare · E-commerce · Financial services</span>
        </div>
      </header>

      {/* Search + the AI hook */}
      <section className="!py-8">
        <div className="glass-panel glass-strong mx-auto max-w-5xl p-5 sm:p-8 space-y-5">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <h2 className="!text-2xl">1. Search or generate a recipe</h2>
            <span className="text-[13px] text-text-dim">
              {trimmed
                ? `${results.length} curated ${results.length === 1 ? 'recipe matches' : 'recipes match'} your search`
                : 'Type a workflow problem to search the library'}
            </span>
          </div>

          <div className="space-y-3">
            <label htmlFor="cookbook-problem" className="sr-only">
              Describe your workflow problem
            </label>
            <textarea
              id="cookbook-problem"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              onKeyDown={(e) => {
                if (e.key === 'Enter' && (e.metaKey || e.ctrlKey)) generate()
              }}
              rows={2}
              maxLength={600}
              placeholder='Describe a workflow problem, e.g. "automate clinical trial intake" or "invoice approval for construction". The library filters as you type; if nothing matches, generate a custom recipe.'
              className="glass-input w-full resize-y px-4 py-3 text-[14.5px] leading-relaxed"
            />
            <div className="flex flex-wrap items-center gap-2">
              <button
                type="button"
                onClick={generate}
                disabled={genState === 'running'}
                className="glass-button glass-button--primary"
              >
                {genState === 'running' ? 'Generating recipe…' : 'Generate custom recipe'}
              </button>
              <span className="text-[11.5px] text-text-dim">Ctrl + Enter to generate</span>
              {trimmed.length > 0 && results.length > 0 && (
                <span className="text-[11.5px] text-text-dim">
                  · Curated matches are listed below. Generate only if you need something different.
                </span>
              )}
            </div>
            <div className="flex flex-wrap gap-1.5">
              {EXAMPLES.map((ex) => (
                <button key={ex} type="button" onClick={() => setQuery(ex)} className="glass-chip cursor-pointer text-left">
                  {ex}
                </button>
              ))}
            </div>
            {genState === 'error' && (
              <p role="alert" className="text-[13.5px]" style={{ color: 'var(--destructive)' }}>
                {genError}
              </p>
            )}
          </div>

          {generated && (
            <div ref={generatedRef} className="space-y-5 rounded-2xl p-4 sm:p-5" style={{ border: '1px solid rgba(232,163,23,.45)', background: 'rgba(255,253,248,.35)' }}>
              <div className="flex flex-wrap items-center gap-2">
                <span className="glass-chip py-0.5 text-[10.5px]" style={{ background: 'rgba(232,163,23,.22)', color: '#0F3D3E' }}>
                  Generated for your problem
                </span>
                <span className="text-[11.5px] text-text-dim">{generated.department} · {generated.industry} · {generated.bottleneck}</span>
              </div>
              <div>
                <h3 className="text-xl font-semibold">{generated.title}</h3>
                <p className="mt-2 text-[14px] leading-relaxed text-muted-foreground">{generated.summary}</p>
              </div>
              <RecipeMeta recipe={generated} />
              <div>
                <p className="mb-3 text-[12.5px] font-semibold uppercase tracking-wide text-text-dim">
                  How the agents hand off work
                </p>
                <RecipeFlow steps={generated.steps} />
              </div>
              <RecipeCode skill={generated.skill} workflow={generated.workflow} />
              <BlueprintGate slug={generated.slug} title={generated.title} blueprint={generated.blueprint} recipeData={generated} />
              <p className="text-[12px] text-text-dim">
                This card was generated live for your description. Save the skill file or workflow JSON before you leave.
              </p>
            </div>
          )}
        </div>
      </section>

      {/* Directory */}
      <section className="!py-6">
        <div className="glass-panel mx-auto max-w-5xl p-5 sm:p-8 space-y-5">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <h2 className="!text-2xl">2. Browse the library</h2>
            <span className="text-[13px] text-text-dim">
              Showing {results.length} of {RECIPES.length} recipes
            </span>
          </div>

          <div className="space-y-3">
            <div className="flex flex-wrap items-center gap-1.5">
              <span className="mr-1 text-[11px] font-semibold uppercase tracking-wide text-text-dim">Department</span>
              <button
                type="button"
                onClick={() => setDepartment('All')}
                className={`glass-chip cursor-pointer ${department === 'All' ? 'glass-chip--accent' : ''}`}
              >
                All
              </button>
              {deptChips.map((d) => (
                <button
                  key={d.department}
                  type="button"
                  onClick={() => setDepartment(department === d.department ? 'All' : d.department)}
                  className={`glass-chip cursor-pointer ${department === d.department ? 'glass-chip--accent' : ''}`}
                >
                  {d.department} <span className="opacity-60">{d.count}</span>
                </button>
              ))}
            </div>
            <div className="flex flex-wrap items-center gap-1.5">
              <span className="mr-1 text-[11px] font-semibold uppercase tracking-wide text-text-dim">Industry</span>
              <button
                type="button"
                onClick={() => setIndustry('All')}
                className={`glass-chip cursor-pointer ${industry === 'All' ? 'glass-chip--accent' : ''}`}
              >
                All
              </button>
              {industryChips.map((i) => (
                <button
                  key={i.industry}
                  type="button"
                  onClick={() => setIndustry(industry === i.industry ? 'All' : i.industry)}
                  className={`glass-chip cursor-pointer ${industry === i.industry ? 'glass-chip--accent' : ''}`}
                >
                  {i.industry} <span className="opacity-60">{i.count}</span>
                </button>
              ))}
            </div>
            <div className="flex flex-wrap items-center gap-1.5">
              <span className="mr-1 text-[11px] font-semibold uppercase tracking-wide text-text-dim">Tech stack</span>
              <button
                type="button"
                onClick={() => setStack('All')}
                className={`glass-chip cursor-pointer ${stack === 'All' ? 'glass-chip--accent' : ''}`}
              >
                All
              </button>
              {stackChips.map((s) => (
                <button
                  key={s.stack}
                  type="button"
                  onClick={() => setStack(stack === s.stack ? 'All' : s.stack)}
                  className={`glass-chip cursor-pointer ${stack === s.stack ? 'glass-chip--accent' : ''}`}
                >
                  {s.stack} <span className="opacity-60">{s.count}</span>
                </button>
              ))}
            </div>
            {(trimmed || department !== 'All' || stack !== 'All') && (
              <button
                type="button"
                onClick={() => {
                  setQuery('')
                  setDepartment('All')
                  setStack('All')
                }}
                className="text-[12.5px] underline-offset-4 hover:underline"
                style={{ color: 'var(--accent-ink)' }}
              >
                Clear all filters
              </button>
            )}
          </div>

          {results.length > 0 ? (
            <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
              {results.map((recipe) => (
                <RecipeCard key={recipe.slug} recipe={recipe} />
              ))}
            </div>
          ) : (
            <div className="rounded-2xl border border-dashed p-8 text-center" style={{ borderColor: 'var(--hairline)' }}>
              <p className="text-[15px] font-semibold">No curated recipe matches {trimmed ? `"${trimmed}"` : 'these filters'} yet.</p>
              <p className="mx-auto mt-2 max-w-md text-[13.5px] text-muted-foreground">
                Describe the problem above and the generator will build a recipe card for it: steps, SKILL.md, workflow
                JSON and blueprint.
              </p>
              {suggestions.length > 0 && (
                <div className="mx-auto mt-4 max-w-lg">
                  <p className="text-[12.5px] font-semibold uppercase tracking-wide text-text-dim">Closest matches in the library</p>
                  <div className="mt-2 flex flex-wrap justify-center gap-1.5">
                    {suggestions.map((r) => (
                      <Link key={r.slug} href={`/agent-cookbook/${r.slug}`} className="glass-chip cursor-pointer">
                        {r.title}
                      </Link>
                    ))}
                  </div>
                </div>
              )}
              {suggestedTools.length > 0 && (
                <p className="mx-auto mt-3 max-w-md text-[13px] text-muted-foreground">
                  Tools that commonly power this kind of workflow: {suggestedTools.join(', ')}.
                </p>
              )}
              <button
                type="button"
                onClick={() => {
                  generate()
                  window.scrollTo({ top: 0, behavior: 'smooth' })
                }}
                disabled={genState === 'running'}
                className="glass-button glass-button--primary mt-4"
              >
                {genState === 'running' ? 'Generating recipe…' : 'Generate a custom recipe'}
              </button>
            </div>
          )}
        </div>
      </section>

      {/* Cross-links */}
      <section className="!py-6">
        <div className="glass-panel mx-auto max-w-5xl p-5 sm:p-8">
          <p className="section-eyebrow">More free tools</p>
          <div className="mt-4 flex flex-wrap gap-2">
            <Link href="/agent-skills" className="glass-chip cursor-pointer">Agent Skill Generator</Link>
            <Link href="/ai-cost-estimator" className="glass-chip cursor-pointer">AI Cost Estimator</Link>
            <Link href="/model-recommender" className="glass-chip cursor-pointer">Model Recommender</Link>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="!py-10">
        <div className="glass-panel p-8">
          <h2 className="!text-2xl">Want this built for real?</h2>
          <p className="mt-3 max-w-2xl text-[14px] leading-relaxed text-muted-foreground">
            These recipes show the shape of the work. Turning one into a running system with your data, your tools and
            review gates is what we build. If a recipe matches a bottleneck you live with, book 15-minute scoping call and we will scope it.
          </p>
          <div className="mt-5 flex flex-wrap gap-3">
            <Link href="/diagnostics/ai-native-ops" className="glass-button glass-button--primary">
              Audit Your Service-as-Software Potential
            </Link>
            <Link href="/services" className="glass-button">
              See what a build includes
            </Link>
          </div>
        </div>
      </section>
    </>
  )
}
