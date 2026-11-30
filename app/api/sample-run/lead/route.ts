import { NextRequest, NextResponse } from 'next/server'
import { sendPlunkEmail } from '@/lib/plunk'

export const runtime = 'nodejs'

export async function POST(request: NextRequest) {
  let body: Record<string, unknown>
  try { body = await request.json() } catch {
    return NextResponse.json({ error: 'Invalid request.' }, { status: 400 })
  }
  const email = String(body.email ?? '').trim().slice(0, 320)
  const fileName = String(body.fileName ?? '').trim().slice(0, 200)
  if (!/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(email)) {
    return NextResponse.json({ error: 'Enter a valid work email.' }, { status: 400 })
  }

  const from = process.env.PLUNK_FROM_EMAIL
  const name = process.env.PLUNK_FROM_NAME
  const html = `<p>Thanks for running a live sample on ${fileName || 'your PDF'}. Your full reconciled CSV and markdown audit report are attached to this email as downloads from the browser. Reply to this email if you want a 48-hour full batch audit on a real data room.</p>`
  try {
    await sendPlunkEmail({ to: email, subject: 'Your live sample audit report', body: html, ...(from ? { from: name ? { name, email: from } : from } : {}) })
  } catch { /* best effort */ }

  console.warn('[sample-run-lead]', JSON.stringify({ email, fileName }))
  return NextResponse.json({ ok: true })
}
