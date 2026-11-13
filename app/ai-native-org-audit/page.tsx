import type { Metadata } from 'next'
import { ContentShell } from '@/components/content-shell'
import { OrgAuditLanding } from '@/components/org-audit/org-audit-landing'
import { BRAND } from '@/lib/offer'
import { tryParsePublicDomain } from '@/lib/org-audit/domain'
import { metadataForPage } from '@/lib/seo'

export const metadata: Metadata = metadataForPage(
  `AI-Native Org Audit | ${BRAND.name}`,
  'See what your AI-native organization would look like. Free plan for the company brain and agent workforce your business needs.',
  '/ai-native-org-audit',
)

/**
 * The homepage hero form submits `?url=…`. Prefill the form with it so the
 * visitor does not have to type their domain twice: normalise to the bare
 * domain when it parses, otherwise pass the raw value through so they can
 * correct it.
 */
function prefillDomain(raw: string | undefined): string {
  const value = String(raw ?? '').trim().slice(0, 400)
  if (!value) return ''
  const parsed = tryParsePublicDomain(value)
  return parsed ? parsed.domain : value
}

export default async function OrgAuditPage({
  searchParams,
}: {
  searchParams: Promise<{ url?: string; team_size?: string; primary_bottleneck?: string; tool_stack?: string }>
}) {
  const params = await searchParams
  return (
    <ContentShell>
      <OrgAuditLanding
        initialDomain={prefillDomain(params.url)}
        initialTeamSize={params.team_size}
        initialBottleneck={params.primary_bottleneck}
        initialTools={params.tool_stack?.split(',').filter(Boolean)}
      />
    </ContentShell>
  )
}
