'use client'

import Link from 'next/link'
import { RECIPES, type CookbookRecipe } from '@/lib/agent-cookbook/recipes'
import { BlueprintGate, RecipeCard, RecipeCode, RecipeFlow, RecipeMeta } from './recipe-parts'

export function RecipeDetailClient({ recipe }: { recipe: CookbookRecipe }) {
  const related = RECIPES.filter((r) => r.slug !== recipe.slug)
    .map((r) => {
      let score = 0
      if (r.department === recipe.department) score += 2
      if (r.industry === recipe.industry && recipe.industry !== 'General') score += 1
      return { r, score }
    })
    .filter((x) => x.score > 0)
    .sort((a, b) => b.score - a.score)
    .slice(0, 3)
    .map((x) => x.r)

  const relatedHeading =
    recipe.industry !== 'General'
      ? `More ${recipe.department} recipes for ${recipe.industry}`
      : `More ${recipe.department} recipes`

  return (
    <>
      <header className="page-hero !px-0 !pt-0 text-center">
        <Link
          href="/agent-cookbook"
          className="text-[13px] underline-offset-4 hover:underline"
          style={{ color: 'var(--accent-ink)' }}
        >
          ← All recipes
        </Link>
        <div className="mt-4 flex flex-wrap justify-center gap-2">
          <span className="glass-chip">{recipe.department}</span>
          {recipe.industry !== 'General' && <span className="glass-chip">{recipe.industry}</span>}
          <span className="glass-chip" style={{ color: 'var(--accent-ink)' }}>
            {recipe.bottleneck}
          </span>
        </div>
        <h1 className="mx-auto mt-4 max-w-3xl">{recipe.title}</h1>
        <p className="mx-auto mt-6 max-w-2xl text-lg text-muted-foreground">{recipe.summary}</p>
        <div className="mt-6 flex flex-wrap justify-center gap-1.5">
          {recipe.stack.map((s) => (
            <span key={s} className="glass-chip text-[11px]">
              {s}
            </span>
          ))}
        </div>
      </header>

      <section className="!py-8">
        <div className="glass-panel glass-strong mx-auto max-w-4xl space-y-8 p-5 sm:p-8">
          <RecipeMeta recipe={recipe} />

          <div>
            <h2 className="!text-2xl">How the agents hand off work</h2>
            <p className="mt-2 text-[14px] text-muted-foreground">
              Each step names the agent, what it does, and where the work goes next.
            </p>
            <div className="mt-5">
              <RecipeFlow steps={recipe.steps} />
            </div>
          </div>

          <div>
            <h2 className="!text-2xl">Copy the recipe</h2>
            <p className="mt-2 text-[14px] text-muted-foreground">
              The SKILL.md runs as-is in Claude Code, OpenCode or Cursor. The workflow JSON is a portable spec that maps
              onto n8n, Make or Zapier style tools.
            </p>
            <div className="mt-5">
              <RecipeCode skill={recipe.skill} workflow={recipe.workflow} />
            </div>
          </div>

          <BlueprintGate slug={recipe.slug} title={recipe.title} blueprint={recipe.blueprint} recipeData={recipe} />
        </div>
      </section>

      {related.length > 0 && (
        <section className="!py-6">
          <div className="glass-panel mx-auto max-w-4xl space-y-5 p-5 sm:p-8">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <h2 className="!text-2xl">{relatedHeading}</h2>
              <Link
                href="/agent-cookbook"
                className="text-[13px] underline-offset-4 hover:underline"
                style={{ color: 'var(--accent-ink)' }}
              >
                Browse all →
              </Link>
            </div>
            <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
              {related.map((r) => (
                <RecipeCard key={r.slug} recipe={r} />
              ))}
            </div>
          </div>
        </section>
      )}

      <section className="!py-10">
        <div className="glass-panel p-8">
          <h2 className="!text-2xl">Want this built for real?</h2>
          <p className="mt-3 max-w-2xl text-[14px] leading-relaxed text-muted-foreground">
            This recipe shows the shape of the work. Turning it into a running system with your data, your tools and
            review gates is what we build. If this bottleneck is one you live with, book 15-minute scoping call and we will scope it.
          </p>
          <div className="mt-5 flex flex-wrap gap-3">
            <Link href="/audits/revenue/billable-hour-leak" className="glass-button glass-button--primary">
              Run the Billable-Hour Leak Audit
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
