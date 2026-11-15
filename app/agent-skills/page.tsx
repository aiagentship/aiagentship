import type { Metadata } from 'next'
import { ContentShell } from '@/components/content-shell'
import { AgentSkillClient } from '@/components/agent-skills/skill-client'
import { BRAND } from '@/lib/offer'
import { metadataForPage } from '@/lib/seo'

export const metadata: Metadata = metadataForPage(
  `Free Agent Skill Generator | ${BRAND.name}`,
  'Describe an agent you want and get a complete, copy-paste-ready SKILL.md for Claude Code, OpenCode, Cursor and similar harnesses. Free, no sign-up.',
  '/agent-skills',
)

export default function AgentSkillsPage() {
  return (
    <ContentShell>
      <AgentSkillClient />
    </ContentShell>
  )
}
