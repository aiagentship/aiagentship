import { NextRequest, NextResponse } from 'next/server'
import { getAudit, deleteAudit } from '@/lib/audit/store'

export const runtime = 'nodejs'

// Fetch or delete a stored audit report (data-deletion support).
export async function GET(_request: NextRequest, context: { params: Promise<{ domain: string }> }) {
  const { domain } = await context.params
  const report = await getAudit(domain)
  if (!report) return NextResponse.json({ error: 'No stored audit for that domain.' }, { status: 404 })
  return NextResponse.json({ report })
}

export async function DELETE(_request: NextRequest, context: { params: Promise<{ domain: string }> }) {
  const { domain } = await context.params
  const deleted = await deleteAudit(domain)
  if (!deleted) return NextResponse.json({ error: 'No stored audit for that domain.' }, { status: 404 })
  return NextResponse.json({ ok: true, message: 'Audit data deleted.' })
}
