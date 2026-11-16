import type { Metadata } from 'next'
import { ContentShell } from '@/components/content-shell'
import { CookbookClient } from '@/components/agent-cookbook/cookbook-client'
import { BRAND } from '@/lib/offer'
import { metadataForPage } from '@/lib/seo'

export const metadata: Metadata = metadataForPage(
  `Free Agent Cookbook | ${BRAND.name}`,
  'A filterable library of copy-ready agent recipes: trigger, required tools, time-to-value and the handoff flow for each, with a SKILL.md and workflow JSON to copy. Describe your own workflow problem and generate a custom recipe. Free, no sign-up.',
  '/agent-cookbook',
)

export default function AgentCookbookPage() {
  return (
    <ContentShell>
      <CookbookClient />
    </ContentShell>
  )
}
