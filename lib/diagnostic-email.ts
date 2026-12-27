const escapeHtml = (value: string) => value.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;')

type ReadinessEmailInput = {
  overallScore?: number
  internalScore?: number
  externalScore?: number
  weakerHalf?: 'internal' | 'external' | 'both'
  severity?: string
}

export function buildDiagnosticEmail(input: {
  firstName: string
  companyName: string
  auditName: string
  readiness?: ReadinessEmailInput
  /** Legacy fallback for older callers. */
  score?: number
  severity?: string
  bookingUrl: string
}): string {
  const name = escapeHtml(input.firstName)
  const company = escapeHtml(input.companyName)
  const audit = escapeHtml(input.auditName)
  const booking = escapeHtml(input.bookingUrl)
  const overall = input.readiness?.overallScore ?? input.score ?? 0
  const internal = input.readiness?.internalScore ?? 0
  const external = input.readiness?.externalScore ?? 0
  const weaker = input.readiness?.weakerHalf === 'both' ? 'Balanced' : input.readiness?.weakerHalf === 'external' ? 'External' : input.readiness?.weakerHalf === 'internal' ? 'Internal' : 'To be confirmed'
  const severity = escapeHtml(input.readiness?.severity ?? input.severity ?? '')
  return `<div style="margin:0;padding:0;background:#F5F5F7;">
  <div style="max-width:640px;margin:0 auto;padding:28px 16px;font-family:-apple-system,BlinkMacSystemFont,'Segoe UI',Roboto,Helvetica,Arial,sans-serif;color:#1D1D1F;">
    <div style="background:#0D4A36;border-radius:18px 18px 0 0;padding:22px 26px;">
      <p style="margin:0;font-size:13px;letter-spacing:.14em;text-transform:uppercase;color:rgba(255,255,255,.7);">AI Agentship</p>
      <h1 style="margin:6px 0 0;font-size:23px;line-height:1.25;color:#FFFFFF;">Your ${audit} result</h1>
    </div>
    <div style="background:#FFFFFF;padding:26px;border-radius:0 0 18px 18px;border:1px solid #E5E5EA;border-top:0;">
      <p style="margin:0 0 8px;font-size:15px;line-height:1.6;">Hi ${name},</p>
      <p style="margin:0 0 18px;font-size:15px;line-height:1.6;color:#3F3F46;">Thanks for running AI-Native Ops Diagnostics for <strong>${company}</strong>. Here is where your firm stands today.</p>

      <table role="presentation" cellpadding="0" cellspacing="0" style="width:100%;border-collapse:separate;border-spacing:8px 0;margin:0 0 14px;">
        <tr>
          <td style="width:33%;background:#F5F5F7;border:1px solid #E5E5EA;border-radius:12px;padding:14px;text-align:center;">
            <p style="margin:0;font-size:10px;letter-spacing:.08em;text-transform:uppercase;color:#6E6E73;">Overall readiness</p>
            <p style="margin:4px 0 0;font-size:24px;font-weight:700;color:#0D4A36;">${overall}<span style="font-size:12px;color:#6E6E73;">/100</span></p>
          </td>
          <td style="width:33%;background:#F5F5F7;border:1px solid #E5E5EA;border-radius:12px;padding:14px;text-align:center;">
            <p style="margin:0;font-size:10px;letter-spacing:.08em;text-transform:uppercase;color:#6E6E73;">Internal</p>
            <p style="margin:4px 0 0;font-size:20px;font-weight:700;">${internal}<span style="font-size:12px;color:#6E6E73;">/100</span></p>
          </td>
          <td style="width:33%;background:#F5F5F7;border:1px solid #E5E5EA;border-radius:12px;padding:14px;text-align:center;">
            <p style="margin:0;font-size:10px;letter-spacing:.08em;text-transform:uppercase;color:#6E6E73;">External</p>
            <p style="margin:4px 0 0;font-size:20px;font-weight:700;">${external}<span style="font-size:12px;color:#6E6E73;">/100</span></p>
          </td>
        </tr>
      </table>

      <p style="margin:0 0 10px;font-size:14px;line-height:1.6;color:#3F3F46;">Your weaker half is <strong>${escapeHtml(weaker)}</strong>${severity ? `, with a <strong>${severity}</strong> readiness gap` : ''}. Scores come from your answers only, with no external benchmark.</p>

      <div style="background:#F7FAF8;border:1px solid rgba(13,74,54,.2);border-radius:14px;padding:18px;margin:0 0 18px;">
        <p style="margin:0 0 8px;font-size:11px;letter-spacing:.08em;text-transform:uppercase;color:#0D4A36;font-weight:700;">What is on its way</p>
        <ul style="margin:0;padding:0 0 0 18px;font-size:14px;line-height:1.7;color:#3F3F46;">
          <li><strong>Your AI-Native Ops Readiness Plan PDF is being compiled now</strong> and will arrive by email shortly.</li>
          <li>Your internal and external scores across documents, data, decisions, delivery, your client-facing AI-native UI and agent access.</li>
          <li>Your position on the agent interface ladder: human-only, agent-produced work, agent product or agent to agent.</li>
          <li>The first AI-Native App to build and a 30-day plan for shipping it.</li>
        </ul>
      </div>

      <table role="presentation" cellpadding="0" cellspacing="0" style="margin:0 0 8px;">
        <tr>
          <td style="border-radius:12px;background:#0D4A36;">
            <a href="${booking}" style="display:inline-block;padding:13px 20px;font-size:14px;font-weight:700;color:#FFFFFF;text-decoration:none;border-radius:12px;border:1px solid rgba(255,255,255,.12);">Book your AI-Native App Scoping Call →</a>
          </td>
        </tr>
      </table>
      <p style="margin:0 0 20px;font-size:12.5px;line-height:1.6;color:#6E6E73;">30-minute session · You leave with the weaker half named, the first app scoped and the next app after it.</p>

      <p style="margin:0 0 6px;font-size:14px;line-height:1.6;color:#3F3F46;">Keep reading while you wait:</p>
      <p style="margin:0 0 20px;font-size:14px;line-height:1.6;"><a href="https://www.aiagentship.com/diagnostics" style="color:#0D4A36;font-weight:600;">All diagnostics</a> · <a href="https://www.aiagentship.com/pricing" style="color:#0D4A36;font-weight:600;">Pricing</a> · <a href="https://www.aiagentship.com/services" style="color:#0D4A36;font-weight:600;">What we build</a></p>

      <hr style="border:none;border-top:1px solid #E5E5EA;margin:0 0 14px;" />
      <p style="margin:0;font-size:11.5px;line-height:1.6;color:#86868B;">AI Agentship · aiagentship.com · chat@aiagentship.com<br />You received this because you submitted a diagnostic on aiagentship.com. We do not sell your data.</p>
    </div>
  </div>
</div>`
}
