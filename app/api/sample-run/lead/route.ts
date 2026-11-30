import { NextRequest, NextResponse } from 'next/server'
import { sendPlunkEmail, trackPlunkEvent } from '@/lib/plunk'
import { pushLeadToAttio } from '@/lib/attio'

export const runtime = 'nodejs'

export async function POST(request: NextRequest) {
  let body: Record<string, unknown>
  try { body = await request.json() } catch {
    return NextResponse.json({ error: 'Invalid request.' }, { status: 400 })
  }
  const email = String(body.email ?? '').trim().slice(0, 320)
  const fileName = String(body.fileName ?? '').trim().slice(0, 200)
  const domain = String(body.domain ?? '').trim().slice(0, 253).replace(/^www\./, '')
  const markdown = String(body.markdown ?? '').trim().slice(0, 20000)
  if (!/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(email)) {
    return NextResponse.json({ error: 'Enter a valid work email.' }, { status: 400 })
  }

  // Capture the lead in Plunk so the contact exists and the event is recorded.
  const tracked = await trackPlunkEvent({
    email,
    event: 'sample_run_unlocked',
    data: { fileName, domain, source: 'sample-run' },
  })
  if (!tracked.ok) console.warn('[plunk] sample-run track failed:', tracked.error)

  // Push to Attio CRM (best effort).
  if (domain) {
    pushLeadToAttio({ domain, email, companyName: domain }).catch((e) =>
      console.warn('[attio] sample-run push failed:', e instanceof Error ? e.message : e),
    )
  }

  const from = process.env.PLUNK_FROM_EMAIL
  const name = process.env.PLUNK_FROM_NAME
  const safeMarkdown = markdown
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
  const html = `
    <div style="font-family:-apple-system,BlinkMacSystemFont,'Segoe UI',Roboto,Helvetica,Arial,sans-serif;max-width:640px;margin:0 auto;color:#18181b;">
      <h1 style="font-size:22px;margin:0 0 8px 0;">Your live sample audit report</h1>
      <p style="font-size:15px;color:#3f3f46;line-height:1.6;margin:0 0 16px 0;">
        Thanks for running a live sample on <strong>${fileName || 'your PDF'}</strong>. Your full reconciled audit report
        is below. The CSV and markdown files were also downloaded in your browser.
      </p>
      <h2 style="font-size:16px;margin:16px 0 8px 0;">Full audit report</h2>
      <pre style="background:#fafafa;border:1px solid #e4e4e7;border-radius:8px;padding:16px;font-size:12.5px;line-height:1.55;white-space:pre-wrap;word-break:break-word;">${safeMarkdown || 'No report content available.'}</pre>
      <p style="font-size:13.5px;color:#52525b;line-height:1.6;margin:16px 0 0 0;">
        Want this pipeline on a real data room? Reply to this email or book a call at
        <a href="https://calendly.com/chat-aiagentship/30min">calendly.com/chat-aiagentship/30min</a>.
      </p>
    </div>`

  try {
    await sendPlunkEmail({
      to: email,
      subject: `Your live sample audit report: ${fileName || 'document'}`,
      body: html,
      ...(from ? { from: name ? { name, email: from } : from } : {}),
    })
  } catch { /* best effort */ }

  console.warn('[sample-run-lead]', JSON.stringify({ email, fileName }))
  return NextResponse.json({ ok: true })
}
