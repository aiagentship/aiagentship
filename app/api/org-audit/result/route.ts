// GET /api/org-audit/result?id=<resultId>
// Preview payload for the results page. The payload is built by the shared
// serializer so the server-rendered page and this route can never drift.

import { NextRequest, NextResponse } from 'next/server'
import { resultPayload } from '@/lib/org-audit/serialize'

export const runtime = 'nodejs'
export const maxDuration = 30
export const dynamic = 'force-dynamic'

export async function GET(request: NextRequest) {
  const id = request.nextUrl.searchParams.get('id') ?? ''
  const payload = await resultPayload(id)
  if (!payload) {
    return NextResponse.json({ error: 'Result not found.' }, { status: 404 })
  }
  return NextResponse.json(payload)
}
