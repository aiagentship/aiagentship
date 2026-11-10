// GET /api/org-audit/download?id=<resultId>&format=md|json
// Downloads the team design and blueprint. Available after email confirmation,
// which is the gate the results page applies before showing the buttons.

import { NextRequest, NextResponse } from 'next/server'
import { getResult } from '@/lib/org-audit/store'
import { blueprintToJson, blueprintToMarkdown } from '@/lib/org-audit/markdown'

export const runtime = 'nodejs'
export const maxDuration = 30
export const dynamic = 'force-dynamic'

export async function GET(request: NextRequest) {
  const id = request.nextUrl.searchParams.get('id') ?? ''
  const format = request.nextUrl.searchParams.get('format') === 'json' ? 'json' : 'md'

  const row = await getResult(id)
  if (!row) {
    return NextResponse.json({ error: 'Result not found.' }, { status: 404 })
  }
  if (!row.confirmedAt) {
    return NextResponse.json({ error: 'Confirm your email to unlock downloads.' }, { status: 403 })
  }

  const safeDomain = row.domain.replace(/[^a-z0-9.-]/gi, '')

  if (format === 'json') {
    return new NextResponse(JSON.stringify(blueprintToJson(row.blueprint), null, 2), {
      status: 200,
      headers: {
        'Content-Type': 'application/json; charset=utf-8',
        'Content-Disposition': `attachment; filename="ai-native-org-blueprint-${safeDomain}.json"`,
      },
    })
  }

  const markdown = blueprintToMarkdown(row.blueprint, { emailConfirmed: true })
  return new NextResponse(markdown, {
    status: 200,
    headers: {
      'Content-Type': 'text/markdown; charset=utf-8',
      'Content-Disposition': `attachment; filename="ai-native-org-blueprint-${safeDomain}.md"`,
    },
  })
}
