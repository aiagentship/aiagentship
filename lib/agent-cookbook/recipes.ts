// The Agent Cookbook dataset: combined recipes plus the search and filter
// helpers used by the directory UI. Imported by components through the @/ alias
// and by tests through a relative .ts path, so internal imports keep their
// explicit extensions.

import { DEPARTMENTS, INDUSTRIES, STACKS, type CookbookRecipe, type RecipeDepartment, type RecipeIndustry } from './types.ts'
import { RECIPES_1 } from './recipes-1.ts'
import { RECIPES_2 } from './recipes-2.ts'

export type { CookbookRecipe, RecipeBlueprint, RecipeDepartment, RecipeDifficulty, RecipeIndustry, RecipeStep } from './types.ts'
export { DEPARTMENTS, DIFFICULTY_LABELS, INDUSTRIES, STACKS } from './types.ts'

export const RECIPES: CookbookRecipe[] = [...RECIPES_1, ...RECIPES_2]

export function getRecipe(slug: string): CookbookRecipe | undefined {
  return RECIPES.find((r) => r.slug === slug)
}

/** Lowercased haystack covering every field a user might search. */
function searchText(r: CookbookRecipe): string {
  return [
    r.title,
    r.department,
    r.industry,
    r.bottleneck,
    r.summary,
    r.trigger,
    r.tools.join(' '),
    r.stack.join(' '),
    r.steps.map((s) => `${s.agent} ${s.action}`).join(' '),
  ]
    .join(' ')
    .toLowerCase()
}

// Light stemming so "automate" finds "automation", "trials" finds "trial" and
// "invoices" finds "invoice". Deliberately small: search should feel forgiving,
// not clever.
const STEM_SUFFIX = /(ation|ating|ate|ment|ing|ed|es|s)$/

function stem(word: string): string {
  const s = word.replace(STEM_SUFFIX, '')
  return s.length >= 3 ? s : word
}

function stemmedText(text: string): string {
  return text
    .toLowerCase()
    .split(/[^a-z0-9]+/)
    .filter(Boolean)
    .map(stem)
    .join(' ')
}

/**
 * Search recipes by free text. Every whitespace-separated token must appear
 * somewhere in the recipe (after light stemming), so "invoice approval"
 * narrows rather than broadens.
 */
export function searchRecipes(query: string, pool: CookbookRecipe[] = RECIPES): CookbookRecipe[] {
  const tokens = query
    .toLowerCase()
    .split(/[^a-z0-9]+/)
    .filter(Boolean)
    .map(stem)
  if (tokens.length === 0) return pool
  return pool.filter((r) => {
    const text = stemmedText(searchText(r))
    return tokens.every((t) => text.includes(t))
  })
}

export type RecipeFilters = {
  query?: string
  department?: RecipeDepartment | 'All'
  industry?: RecipeIndustry | 'All'
  stack?: string | 'All'
}

/** Apply search, department, industry and stack filters in one pass. */
export function filterRecipes(filters: RecipeFilters, pool: CookbookRecipe[] = RECIPES): CookbookRecipe[] {
  let list = pool
  if (filters.department && filters.department !== 'All') {
    list = list.filter((r) => r.department === filters.department)
  }
  if (filters.industry && filters.industry !== 'All') {
    list = list.filter((r) => r.industry === filters.industry)
  }
  if (filters.stack && filters.stack !== 'All') {
    list = list.filter((r) => r.stack.includes(filters.stack as string))
  }
  if (filters.query?.trim()) {
    list = searchRecipes(filters.query, list)
  }
  return list
}

/** Departments that actually have recipes, with counts, for filter chips. */
export function departmentCounts(pool: CookbookRecipe[] = RECIPES): { department: RecipeDepartment; count: number }[] {
  return DEPARTMENTS.map((department) => ({
    department,
    count: pool.filter((r) => r.department === department).length,
  })).filter((d) => d.count > 0)
}

/** Industries that actually have recipes, with counts, for filter chips. */
export function industryCounts(pool: CookbookRecipe[] = RECIPES): { industry: RecipeIndustry; count: number }[] {
  return INDUSTRIES.map((industry) => ({
    industry,
    count: pool.filter((r) => r.industry === industry).length,
  })).filter((i) => i.count > 0)
}

/** Stack tags in use, with counts, for filter chips. */
export function stackCounts(pool: CookbookRecipe[] = RECIPES): { stack: string; count: number }[] {
  return STACKS.map((stack) => ({
    stack,
    count: pool.filter((r) => r.stack.includes(stack)).length,
  }))
    .filter((s) => s.count > 0)
    .sort((a, b) => b.count - a.count || a.stack.localeCompare(b.stack))
}

/** Does any curated recipe already cover this workflow problem? */
export function findCoveringRecipe(problem: string): CookbookRecipe | undefined {
  return searchRecipes(problem)[0]
}

/** Ranked fallback when no recipe matches every token: closest matches by token overlap. */
export function suggestRecipes(query: string, limit = 3, pool: CookbookRecipe[] = RECIPES): CookbookRecipe[] {
  const tokens = query
    .toLowerCase()
    .split(/[^a-z0-9]+/)
    .filter(Boolean)
    .map(stem)
  if (tokens.length === 0) return []
  const unique = [...new Set(tokens)]
  return pool
    .map((r) => {
      const text = stemmedText(searchText(r))
      const score = unique.filter((t) => text.includes(t)).length
      return { r, score }
    })
    .filter((x) => x.score > 0)
    .sort((a, b) => b.score - a.score || a.r.title.localeCompare(b.r.title))
    .slice(0, limit)
    .map((x) => x.r)
}

/** Most common stack tags across a recipe set: tool suggestions grounded in real data. */
export function commonTools(pool: CookbookRecipe[] = RECIPES, limit = 4): string[] {
  const counts = new Map<string, number>()
  for (const r of pool) for (const s of r.stack) counts.set(s, (counts.get(s) ?? 0) + 1)
  return [...counts.entries()]
    .sort((a, b) => b[1] - a[1] || a[0].localeCompare(b[0]))
    .slice(0, limit)
    .map(([s]) => s)
}
