import { NextRequest, NextResponse } from 'next/server'
import { sendPlunkEmail, trackPlunkEvent } from '@/lib/plunk'
import { auditPayload } from '@/lib/audit-payload'
import { dispatchAudit } from '@/lib/audit-dispatch'
import { bookingUrlFor } from '@/lib/booking-links'

export const runtime = 'nodejs'

const WEEKS_PER_YEAR = 48
const AUTOMATION_RATE = 0.75
const HOURLY_RATE_USD = 75
const HARNESS_CORE_PRICE = '$10,000'
const HARNESS_MULTI_DEPARTMENT_PRICE = 'From $25,000'
const DELIVERY_DAYS = 14

const MCP_MAP: Record<string, string[]> = {
  'Google Workspace / Drive': ['Google Workspace', 'Google Drive'],
  'Notion / Confluence': ['Notion', 'Confluence'],
  'Notion / Docs': ['Notion'],
  'Slack / Microsoft Teams': ['Slack', 'Microsoft Teams'],
  'Fireflies / Call Transcripts': ['Fireflies', 'Call transcripts'],
  'Linear / Jira': ['Linear', 'Jira'],
  'Linear / Jira / ClickUp': ['Linear', 'Jira', 'ClickUp'],
  'HubSpot / Salesforce': ['HubSpot', 'Salesforce'],
  'Internal Financial / Deal Models': ['Internal financial models', 'Deal models'],
  'GitHub / Codebase': ['GitHub'],
  'Stripe / QuickBooks': ['Stripe', 'QuickBooks'],
}

const SKILLS_MAP: Record<string, string> = {
  'Executive & Corporate Intelligence Expert (Two-page decision drafts in Slack)': 'Executive Intelligence Skills Pack',
  'Deal, RFP & Revenue Expert Agent (Cited account trackers & priced SOWs)': 'Deal, RFP & Revenue Skills Pack',
  'Financial Tie-Out & Diligence Expert (Verified diligence packs & tie-outs)': 'Financial Tie-Out & Diligence Skills Pack',
  'Market & Competitive Intelligence Expert Agent (Daily cited research trackers)': 'Market Intelligence Skills Pack',
  'Operations & Scope Governance Expert (Transcript-to-project scope & briefs)': 'Operations & Scope Governance Skills Pack',
}

function escapeHtml(s: string): string {
  return s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;')
}

function list(value: unknown, max = 20): string[] {
  return Array.isArray(value) ? value.map((x) => String(x).trim().slice(0, 120)).filter(Boolean).slice(0, max) : []
}

function weeklyHoursValue(label: string): number {
  if (label.startsWith('25')) return 50
  if (label.startsWith('10')) return 17.5
  if (label.startsWith('5')) return 7.5
  return 0
}

function isMultiDepartment(teamSize: string): boolean {
  return teamSize === '21–50' || teamSize === '50+' || teamSize === '21-50' || teamSize === '21–50 people' || teamSize === '21-50 people' || teamSize === '50+ people'
}

export async function POST(request: NextRequest) {
  let body: Record<string, unknown>
  try { body = await request.json() } catch {
    return NextResponse.json({ error: 'Invalid request.' }, { status: 400 })
  }

  const companyName = String(body.company_name ?? '').trim().slice(0, 160)
  const websiteUrl = String(body.website_url ?? '').trim().slice(0, 300)
  const teamSize = String(body.team_size ?? '').trim().slice(0, 60)
  const organizationStage = String(body.organization_stage ?? '').trim().slice(0, 60)
  const currentAiSetup = String(body.current_ai_setup ?? '').trim().slice(0, 160)
  const weeklyPromptingHours = String(body.weekly_prompting_hours ?? '').trim().slice(0, 60)
  const toolStack = list(body.tool_stack)
  const priorityWorkflows = list(body.priority_workflows)
  const fullName = String(body.full_name ?? '').trim().slice(0, 160)
  const workEmail = String(body.work_email ?? '').trim().slice(0, 320)
  const source = String(body.source ?? '').trim().slice(0, 500)

  if (!companyName) return NextResponse.json({ error: 'Company name is required.' }, { status: 400 })
  if (!websiteUrl) return NextResponse.json({ error: 'Company website is required.' }, { status: 400 })
  if (!teamSize) return NextResponse.json({ error: 'Team size is required.' }, { status: 400 })
  if (!currentAiSetup) return NextResponse.json({ error: 'Current AI setup is required.' }, { status: 400 })
  if (!weeklyPromptingHours) return NextResponse.json({ error: 'Weekly prompting hours are required.' }, { status: 400 })
  if (!fullName) return NextResponse.json({ error: 'Full name is required.' }, { status: 400 })
  if (!/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(workEmail)) return NextResponse.json({ error: 'Enter a valid work email.' }, { status: 400 })

  const weeklyHours = weeklyHoursValue(weeklyPromptingHours)
  const annualHoursReclaimed = Math.round(weeklyHours * WEEKS_PER_YEAR * AUTOMATION_RATE)
  const estimatedDollarValueReclaimed = Math.round(annualHoursReclaimed * HOURLY_RATE_USD)
  const recommendedMcpConnectors = [...new Set(toolStack.flatMap((t) => MCP_MAP[t] ?? [t]))].sort()
  const customSkillsPacks = [...new Set(priorityWorkflows.map((w) => SKILLS_MAP[w] ?? `${w} Skills Pack`))].sort()
  const multiDepartment = isMultiDepartment(teamSize)
  const agentComputer = multiDepartment
    ? { spec: '4 vCPU / 8GB RAM', monthlyComputeEstimate: '~$140/mo compute', monthlyComputeUsd: 140 }
    : { spec: '2 vCPU / 4GB RAM', monthlyComputeEstimate: '~$65/mo compute', monthlyComputeUsd: 65 }
  const fixedDeploymentQuote = multiDepartment
    ? { price: HARNESS_MULTI_DEPARTMENT_PRICE, label: 'Recovery Sprint', deliveryDays: DELIVERY_DAYS }
    : { price: HARNESS_CORE_PRICE, label: 'Recovery Map (credited toward your Sprint)', deliveryDays: DELIVERY_DAYS }

  const score = Math.max(0, Math.min(100, Math.round(
    35 +
    (currentAiSetup.startsWith('Starting fresh') ? 15 : currentAiSetup.includes('Claude Code') ? 12 : currentAiSetup.includes('Zapier') ? 6 : 8) +
    Math.min(20, toolStack.length * 3) +
    Math.min(15, priorityWorkflows.length * 3) +
    (weeklyHours >= 25 ? 15 : weeklyHours >= 10 ? 10 : 5)
  )))

  const result = {
    organization_stage: organizationStage || null,
    agent_readiness_score: score,
    annual_hours_reclaimed: annualHoursReclaimed,
    weekly_hours_reclaimed: Math.round(weeklyHours * AUTOMATION_RATE),
    estimated_dollar_value_reclaimed: estimatedDollarValueReclaimed,
    hourly_rate_usd: HOURLY_RATE_USD,
    automation_rate: AUTOMATION_RATE,
    weeks_per_year: WEEKS_PER_YEAR,
    recommended_mcp_connectors: recommendedMcpConnectors,
    custom_skills_packs: customSkillsPacks,
    domain_expert_agents: priorityWorkflows,
    sandboxed_agent_computer: agentComputer,
    fixed_7_day_deployment_quote: fixedDeploymentQuote,
    delivery_days: DELIVERY_DAYS,
  }

  const payload = {
    company_name: companyName,
    website_url: websiteUrl,
    team_size: teamSize,
    current_ai_setup: currentAiSetup,
    weekly_prompting_hours: weeklyPromptingHours,
    tool_stack: toolStack,
    priority_workflows: priorityWorkflows,
    full_name: fullName,
    work_email: workEmail,
    source,
    ...result,
    timestamp: new Date().toISOString(),
  }

  await dispatchAudit(auditPayload({
    audit_type: 'company-harness',
    source_page: source || '/audits/company-harness',
    company_name: companyName,
    website_url: websiteUrl,
    email: workEmail,
    team_size: teamSize,
    organization_stage: organizationStage,
    answers: {
      current_ai_setup: currentAiSetup,
      weekly_prompting_hours: weeklyPromptingHours,
      tool_stack: toolStack,
      priority_workflows: priorityWorkflows,
      agent_readiness_score: score,
      annual_hours_reclaimed: annualHoursReclaimed,
      estimated_dollar_value_reclaimed: estimatedDollarValueReclaimed,
      recommended_mcp_connectors: recommendedMcpConnectors,
      custom_skills_packs: customSkillsPacks,
      domain_expert_agents: priorityWorkflows,
      sandboxed_agent_computer: agentComputer,
      fixed_5_7_day_deployment_quote: fixedDeploymentQuote,
    },
  }))

  const tracked = await trackPlunkEvent({ email: workEmail, event: 'harness_audit_submitted', data: payload })
  if (!tracked.ok) console.warn('[harness-audit] plunk track failed:', tracked.error)

  const html = `<div style="font-family:-apple-system,BlinkMacSystemFont,'Segoe UI',Roboto,Helvetica,Arial,sans-serif;max-width:680px;margin:0 auto;color:#18181b;">
    <h1 style="font-size:22px;">Your Custom Company Harness &amp; Domain-Trained Expert Agent Blueprint</h1>
    <p style="font-size:15px;line-height:1.6;color:#3f3f46;">Thanks ${escapeHtml(fullName)}. We are deploying a governed Company Harness inside your stack in two weeks, with mandatory human approval gates.</p>
    <table role="presentation" cellpadding="0" cellspacing="0" style="width:100%;margin:16px 0;background:#fafafa;border:1px solid #e4e4e7;border-radius:8px;">
      <tr><td style="padding:12px 16px;"><strong>Company:</strong> ${escapeHtml(companyName)}</td></tr>
      <tr><td style="padding:12px 16px;border-top:1px solid #e4e4e7;"><strong>Organization stage:</strong> ${escapeHtml(organizationStage || 'Not provided')}</td></tr>
      <tr><td style="padding:12px 16px;border-top:1px solid #e4e4e7;"><strong>Agent Readiness Score:</strong> ${score}/100</td></tr>
      <tr><td style="padding:12px 16px;border-top:1px solid #e4e4e7;"><strong>Annual hours reclaimed:</strong> ${annualHoursReclaimed.toLocaleString()} hrs/yr</td></tr>
      <tr><td style="padding:12px 16px;border-top:1px solid #e4e4e7;"><strong>Estimated dollar value reclaimed:</strong> $${estimatedDollarValueReclaimed.toLocaleString()}</td></tr>
      <tr><td style="padding:12px 16px;border-top:1px solid #e4e4e7;"><strong>Sandboxed Agent Computer:</strong> ${agentComputer.spec}, ${agentComputer.monthlyComputeEstimate}</td></tr>
      <tr><td style="padding:12px 16px;border-top:1px solid #e4e4e7;"><strong>Fixed two weeks quote:</strong> ${fixedDeploymentQuote.price} ${escapeHtml(fixedDeploymentQuote.label)}</td></tr>
      <tr><td style="padding:12px 16px;border-top:1px solid #e4e4e7;"><strong>Recommended MCP connectors:</strong> ${recommendedMcpConnectors.map(escapeHtml).join(', ') || 'To be scoped'}</td></tr>
      <tr><td style="padding:12px 16px;border-top:1px solid #e4e4e7;"><strong>Skills Packs:</strong> ${customSkillsPacks.map(escapeHtml).join(', ') || 'To be scoped'}</td></tr>
    </table>
    <p style="font-size:13px;color:#52525b;line-height:1.6;"><a href="https://www.aiagentship.com/audits/company-brain">Map Your Company Brain (60s)</a> · <a href="https://www.aiagentship.com/audits/company-harness">Scope Your Company Harness (60s)</a> · <a href="https://www.aiagentship.com/audits/document-workflow">Audit Your Document Workflow (60s)</a></p>
    <hr style="border:none;border-top:1px solid #e4e4e7;margin:24px 0;" />
    <p style="font-size:12px;color:#71717a;"><strong>AI Agentship · Company Harness Infrastructure Deployment</strong><br/>www.aiagentship.com | chat@aiagentship.com</p>
  </div>`

  let emailSent = false
  try {
    const sent = await sendPlunkEmail({
      to: workEmail,
      subject: `Your Custom Company Harness & Domain-Trained Expert Agent Blueprint: ${companyName}`,
      body: html,
      ...(process.env.PLUNK_FROM_EMAIL ? { from: process.env.PLUNK_FROM_NAME ? { name: process.env.PLUNK_FROM_NAME, email: process.env.PLUNK_FROM_EMAIL } : process.env.PLUNK_FROM_EMAIL } : {}),
    })
    emailSent = sent.ok
  } catch { /* best effort */ }

  return NextResponse.json({ ok: true, emailSent, booking_url: bookingUrlFor('company-harness'), blueprint: result })
}
