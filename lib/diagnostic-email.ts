const escapeHtml = (value: string) => value.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');

/** Instant acknowledgement, sent from the website itself (does not depend on n8n). */
export function buildDiagnosticAckEmail(input: { firstName: string; companyName: string; bookingUrl: string }): string {
  const name = escapeHtml(input.firstName)
  const company = escapeHtml(input.companyName)
  const booking = escapeHtml(input.bookingUrl)
  return '<div style="margin:0;padding:0;background:#F5F5F7;">' +
    '<div style="max-width:640px;margin:0 auto;padding:28px 16px;font-family:-apple-system,BlinkMacSystemFont,\'Segoe UI\',Roboto,Helvetica,Arial,sans-serif;color:#1D1D1F;">' +
    '<div style="background:#0D4A36;border-radius:18px 18px 0 0;padding:22px 26px;">' +
    '<p style="margin:0;font-size:13px;letter-spacing:.14em;text-transform:uppercase;color:rgba(255,255,255,.7);">AI Agentship</p>' +
    '<h1 style="margin:6px 0 0;font-size:23px;line-height:1.25;color:#FFFFFF;">Your Service-as-Software Blueprint is being built</h1>' +
    '</div>' +
    '<div style="background:#FFFFFF;padding:26px;border-radius:0 0 18px 18px;border:1px solid #E5E5EA;border-top:0;">' +
    '<p style="margin:0 0 8px;font-size:15px;line-height:1.6;">Hi ' + name + ',</p>' +
    '<p style="margin:0 0 18px;font-size:15px;line-height:1.6;color:#3F3F46;">We received your diagnostic for <strong>' + company + '</strong>. Your Service-as-Software Blueprint is being compiled now.</p>' +
    '<p style="margin:0 0 18px;font-size:15px;line-height:1.6;color:#3F3F46;">In the next few minutes a second email arrives with your PDF: your first Service App candidate, recommended monetization model, studio track and recurring revenue capacity.</p>' +
    '<table role="presentation" cellpadding="0" cellspacing="0" style="margin:0 0 8px;"><tr><td style="border-radius:12px;background:#0D4A36;">' +
    '<a href="' + booking + '" style="display:inline-block;padding:13px 20px;font-size:14px;font-weight:700;color:#FFFFFF;text-decoration:none;border-radius:12px;">Book a scoping call</a>' +
    '</td></tr></table>' +
    '<p style="margin:0;font-size:12.5px;line-height:1.6;color:#6E6E73;">With a Forward-Deployed Architect.</p>' +
    '<hr style="border:none;border-top:1px solid #E5E5EA;margin:18px 0 14px;" />' +
    '<p style="margin:0;font-size:11.5px;line-height:1.6;color:#86868B;">AI Agentship &middot; aiagentship.com &middot; chat@aiagentship.com<br />You received this because you submitted a diagnostic on aiagentship.com. We do not sell your data.</p>' +
    '</div></div>'
}

export function buildDiagnosticEmail(input: {
  firstName: string
  companyName: string
  auditName: string
  readiness?: { overallScore?: number; internalScore?: number; externalScore?: number; weakerHalf?: string; severity?: string }
  score?: number
  severity?: string
  bookingUrl: string
  pdfUrl?: string
  trappedCapacity?: string
  trappedCapacityDollars?: number
  pricingOptions?: { name: string; rails: string; when: string; recommended: boolean }[]
}): string {
  const name = escapeHtml(input.firstName)
  const company = escapeHtml(input.companyName)
  const audit = escapeHtml(input.auditName)
  const booking = escapeHtml(input.bookingUrl)
  const pdf = escapeHtml(input.pdfUrl || '')
  const overall = input.readiness?.overallScore ?? input.score ?? 0
  const internal = input.readiness?.internalScore ?? 0
  const external = input.readiness?.externalScore ?? 0
  const weaker = input.readiness?.weakerHalf === 'both' ? 'Balanced' : input.readiness?.weakerHalf === 'external' ? 'External' : input.readiness?.weakerHalf === 'internal' ? 'Internal' : 'To be confirmed'
  const severity = escapeHtml(input.readiness?.severity ?? input.severity ?? '')
  const severityGap = severity ? ', with a <strong>' + severity + '</strong> capacity gap' : ''
  const capacity = input.trappedCapacityDollars
    ? '<p style="margin:0 0 10px;font-size:14px;line-height:1.6;color:#3F3F46;">Estimated <strong>recurring revenue capacity: $' + Number(input.trappedCapacityDollars).toLocaleString('en-US') + '/yr</strong>' + (input.trappedCapacity ? ' (' + escapeHtml(input.trappedCapacity) + ' of partner routing)' : '') + '.</p>'
    : ''

  const pricingSection = input.pricingOptions && input.pricingOptions.length
    ? '<div style="margin:0 0 18px;">' +
      '<p style="margin:0 0 8px;font-size:11px;letter-spacing:.08em;text-transform:uppercase;color:#0D4A36;font-weight:700;">Ways to price your Service App</p>' +
      input.pricingOptions.map((o) =>
        '<p style="margin:0 0 6px;font-size:13px;line-height:1.5;color:#3F3F46;">' +
        (o.recommended ? '<strong style="color:#0D4A36;">[recommended] ' : '- ') +
        escapeHtml(o.name) + ' (' + escapeHtml(o.rails) + ')' + (o.recommended ? '</strong>' : '') +
        '<br><span style="color:#6E6E73;">' + escapeHtml(o.when) + '</span></p>',
      ).join('') +
      '<p style="margin:0;font-size:12px;line-height:1.6;color:#6E6E73;">Whop is the storefront and access rail. Stripe is the billing engine for postpaid metered calls.</p>' +
      '</div>'
    : ''

  const pdfSection = input.pdfUrl
    ? '<div style="background:#F7FAF8;border:1px solid rgba(13,74,54,.2);border-radius:14px;padding:18px;margin:0 0 18px;"><p style="margin:0 0 8px;font-size:11px;letter-spacing:.08em;text-transform:uppercase;color:#0D4A36;font-weight:700;">Your Service-as-Software Blueprint PDF</p><table role="presentation" cellpadding="0" cellspacing="0" style="margin:0 0 8px;"><tr><td style="border-radius:12px;background:#0D4A36;"><a href="' + pdf + '" style="display:inline-block;padding:13px 20px;font-size:14px;font-weight:700;color:#FFFFFF;text-decoration:none;border-radius:12px;border:1px solid rgba(255,255,255,.12);">Download Blueprint PDF &rarr;</a></td></tr></table><p style="margin:0;font-size:12.5px;line-height:1.6;color:#6E6E73;">Your full throughput plan with the prescribed Agent Job MCP deployment, recurring revenue capacity analysis, and 30-day rollout.</p></div>'
    : ''

  const cell = (label: string, value: string) =>
    '<td style="width:33%;background:#F5F5F7;border:1px solid #E5E5EA;border-radius:12px;padding:14px;text-align:center;">' +
    '<p style="margin:0;font-size:10px;letter-spacing:.08em;text-transform:uppercase;color:#6E6E73;">' + label + '</p>' +
    '<p style="margin:4px 0 0;font-size:22px;font-weight:700;color:#0D4A36;">' + value + '<span style="font-size:12px;color:#6E6E73;">/100</span></p></td>'

  return '<div style="margin:0;padding:0;background:#F5F5F7;">' +
    '<div style="max-width:640px;margin:0 auto;padding:28px 16px;font-family:-apple-system,BlinkMacSystemFont,\'Segoe UI\',Roboto,Helvetica,Arial,sans-serif;color:#1D1D1F;">' +
    '<div style="background:#0D4A36;border-radius:18px 18px 0 0;padding:22px 26px;">' +
    '<p style="margin:0;font-size:13px;letter-spacing:.14em;text-transform:uppercase;color:rgba(255,255,255,.7);">AI Agentship</p>' +
    '<h1 style="margin:6px 0 0;font-size:23px;line-height:1.25;color:#FFFFFF;">Your Service-as-Software Blueprint</h1>' +
    '</div>' +
    '<div style="background:#FFFFFF;padding:26px;border-radius:0 0 18px 18px;border:1px solid #E5E5EA;border-top:0;">' +
    '<p style="margin:0 0 8px;font-size:15px;line-height:1.6;">Hi ' + name + ',</p>' +
    '<p style="margin:0 0 18px;font-size:15px;line-height:1.6;color:#3F3F46;">Thanks for running the ' + audit + ' for <strong>' + company + '</strong>. Here is where your firm stands today, and which headless Service App to launch first.</p>' +
    '<table role="presentation" cellpadding="0" cellspacing="0" style="width:100%;border-collapse:separate;border-spacing:8px 0;margin:0 0 14px;"><tr>' +
    cell('Internal Ops', String(internal)) +
    cell('External Legibility', String(external)) +
    cell('Overall', String(overall)) +
    '</tr></table>' +
    capacity +
    pricingSection +
    '<p style="margin:0 0 10px;font-size:14px;line-height:1.6;color:#3F3F46;">Your weaker half is <strong>' + escapeHtml(weaker) + '</strong>' + severityGap + '. Scores come from your answers only, with no external benchmark.</p>' +
    pdfSection +
    '<table role="presentation" cellpadding="0" cellspacing="0" style="margin:0 0 8px;"><tr><td style="border-radius:12px;background:#0D4A36;">' +
    '<a href="' + booking + '" style="display:inline-block;padding:13px 20px;font-size:14px;font-weight:700;color:#FFFFFF;text-decoration:none;border-radius:12px;border:1px solid rgba(255,255,255,.12);">Book a scoping call &rarr;</a>' +
    '</td></tr></table>' +
    '<p style="margin:0 0 20px;font-size:12.5px;line-height:1.6;color:#6E6E73;">With a Forward-Deployed Architect. You leave with the first Agent Job scoped and the 30-day plan agreed.</p>' +
    '<p style="margin:0 0 6px;font-size:14px;line-height:1.6;color:#3F3F46;">Keep reading while you wait:</p>' +
    '<p style="margin:0 0 20px;font-size:14px;line-height:1.6;"><a href="https://www.aiagentship.com/diagnostics" style="color:#0D4A36;font-weight:600;">All diagnostics</a> &middot; <a href="https://www.aiagentship.com/pricing" style="color:#0D4A36;font-weight:600;">Pricing</a> &middot; <a href="https://www.aiagentship.com/services" style="color:#0D4A36;font-weight:600;">What we build</a></p>' +
    '<hr style="border:none;border-top:1px solid #E5E5EA;margin:0 0 14px;" />' +
    '<p style="margin:0;font-size:11.5px;line-height:1.6;color:#86868B;">AI Agentship &middot; aiagentship.com &middot; chat@aiagentship.com<br />You received this because you submitted a diagnostic on aiagentship.com. We do not sell your data.</p>' +
    '</div></div>'
}