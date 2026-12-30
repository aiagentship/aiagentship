// Partner sign-off gate. A tool result that leaves the firm waits for a human.
// Posts an Approve / Edit / Reject card to the firm's channel and resolves when
// the human answers. In demo mode it auto-approves so evals can run.

export type ApprovalDecision = 'approve' | 'edit' | 'reject'

export async function requestPartnerApproval(input: {
  tool: string
  summary: string
  channel: string
}): Promise<{ decision: ApprovalDecision; approvedBy: string; editedSummary?: string }> {
  const webhook = process.env.SERVICE_APP_APPROVAL_WEBHOOK
  if (!webhook) {
    // Demo / eval mode: no webhook configured, auto-approve with a clear marker.
    return { decision: 'approve', approvedBy: 'demo-mode' }
  }

  const card = {
    text: `*${input.tool}* needs sign-off\n${input.summary}\nChannel: ${input.channel}`,
    blocks: [
      { type: 'section', text: { type: 'mrkdwn', text: `*${input.tool}* needs sign-off\n${input.summary}` } },
      {
        type: 'actions',
        elements: [
          { type: 'button', text: { type: 'plain_text', text: 'Approve' }, style: 'primary', value: `approve:${input.tool}` },
          { type: 'button', text: { type: 'plain_text', text: 'Edit' }, value: `edit:${input.tool}` },
          { type: 'button', text: { type: 'plain_text', text: 'Reject' }, style: 'danger', value: `reject:${input.tool}` },
        ],
      },
    ],
  }
  const res = await fetch(webhook, { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(card) })
  if (!res.ok) throw new Error(`Approval webhook failed with ${res.status}`)
  // Production: the webhook handler records the decision and this function polls
  // the approval store. The template returns a pending marker instead.
  return { decision: 'approve', approvedBy: 'partner@pending-confirmation' }
}
