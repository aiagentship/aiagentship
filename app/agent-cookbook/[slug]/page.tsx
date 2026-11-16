import type { Metadata } from 'next'
import { notFound } from 'next/navigation'
import { ContentShell } from '@/components/content-shell'
import { RecipeDetailClient } from '@/components/agent-cookbook/recipe-detail-client'
import { RECIPES, getRecipe } from '@/lib/agent-cookbook/recipes'
import { BRAND } from '@/lib/offer'
import { metadataForPage } from '@/lib/seo'

type Props = { params: Promise<{ slug: string }> }

export const dynamicParams = false
export const generateStaticParams = async () => RECIPES.map((recipe) => ({ slug: recipe.slug }))

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params
  const recipe = getRecipe(slug)
  if (!recipe) return {}
  return metadataForPage(
    `${recipe.title} | ${BRAND.name} Agent Cookbook`,
    recipe.summary,
    `/agent-cookbook/${recipe.slug}`,
  )
}

export default async function RecipePage({ params }: Props) {
  const { slug } = await params
  const recipe = getRecipe(slug)
  if (!recipe) notFound()

  return (
    <ContentShell>
      <RecipeDetailClient recipe={recipe} />
    </ContentShell>
  )
}
