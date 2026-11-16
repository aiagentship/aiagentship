// The Agent Cookbook dataset: combined recipes plus the search and filter
// helpers used by the directory UI. Imported by components through the @/ alias
// and by tests through a relative .ts path, so internal imports keep their
// explicit extensions.

import { DEPARTMENTS, STACKS, type CookbookRecipe, type RecipeDepartment } from './types.ts'
import { RECIPES_1 } from './recipes-1.ts'
import { RECIPES_2 } from './recipes-2.ts'

export type { CookbookRecipe, RecipeBlueprint, RecipeDepartment, RecipeDifficulty, RecipeStep } from './types.ts'
export { DEPARTMENTS, DIFFICULTY_LABELS, STACKS } from './types.ts'

export const RECIPES: CookbookRecipe[] = [...RECIPES_1, ...RECIPES_2]

export function getRecipe(slug: string): CookbookRecipe | undefined {
  return RECIPES.find((r) => r.slug === slug)
}

/** Lowercased haystack covering every field a user might search. */
function searchText(r: CookbookRecipe): string {
  return [
    r.title,
    r.department,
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
  stack?: string | 'All'
}

/** Apply search, department and stack filters in one pass. */
export function filterRecipes(filters: RecipeFilters, pool: CookbookRecipe[] = RECIPES): CookbookRecipe[] {
  let list = pool
  if (filters.department && filters.department !== 'All') {
    list = list.filter((r) => r.department === filters.department)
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
