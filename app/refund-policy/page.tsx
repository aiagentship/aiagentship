import type { Metadata } from 'next'
import { LegalPage, type LegalSection } from '@/components/legal-page'
import { BRAND } from '@/lib/offer'
import { metadataForPage } from '@/lib/seo'

export const metadata: Metadata = metadataForPage(
  `Refund Policy | ${BRAND.name}`,
  'Refund terms for AI Agentship diagnostics, the one-time deployment and build, the managed Harness runtime, custom Company Harness and Agent Factory work, and Agentic Document Processing.',
  '/refund-policy',
)

const sections: LegalSection[] = [
  {
    id: 'overview',
    title: 'Overview',
    body: <>
      <p>We want the commercial terms to be as clear as the work. This page summarizes our standard refund practice. Your signed scope or order form controls if it differs. Nothing here reduces a right you have under local consumer law.</p>
      <ul className="list-disc space-y-1 pl-5">
        <li>60-second diagnostics: free, so there is nothing to refund.</li>
        <li>One-time deployment and build: refundable before kickoff, partial after kickoff, not after handoff.</li>
        <li>Managed Harness Runtime: month to month, no refund for tokens already consumed.</li>
        <li>Custom Company Harness or ADP work: governed by the signed scope and milestones.</li>
      </ul>
    </>,
  },
  {
    id: 'audits',
    title: 'Free 60-second diagnostics',
    body: <>
      <p>The Billable-Hour Leak, Client Input, Scope &amp; Margin, Delivery Risk, and AI-Ready Site diagnostics are free. No payment is collected, so no refund applies. If a diagnostic leads to a paid scope, that scope has its own terms.</p>
    </>,
  },
  {
    id: 'build',
    title: 'One-time deployment and build',
    body: <>
      <ul className="list-disc space-y-1 pl-5">
        <li>Cancel before kickoff: 100% refund of the one-time build fee.</li>
        <li>Cancel after kickoff and before handoff: 50% refund of the one-time build fee, less any third-party API or storage costs already consumed on your behalf.</li>
        <li>After handoff: no refund, but you keep the delivered Company Brain, Harness configuration, SKILL.md files, and documentation.</li>
        <li>If we cannot deliver the agreed scope, we will finish the work or refund the undelivered portion. Your choice.</li>
      </ul>
    </>,
  },
  {
    id: 'custom',
    title: 'Company Harness & Agent Factory and Agentic Document Processing',
    body: <>
      <p>These are custom scopes. Unless your scope says otherwise:</p>
      <ul className="list-disc space-y-1 pl-5">
        <li>A deposit reserves capacity and is non-refundable once engineering starts.</li>
        <li>Fees for completed milestones are non-refundable, and you receive the milestone artifacts.</li>
        <li>A milestone not accepted gets a fix period before any refund discussion. If we cannot meet the acceptance criteria, we refund that milestone’s fee or credit it to another scope, at your choice.</li>
        <li>Prepaid seats, licenses, model credits, or third-party services bought for you are non-refundable once used or activated.</li>
      </ul>
    </>,
  },
  {
    id: 'runtime',
    title: 'Managed Harness Runtime ($500/mo, 100M tokens included)',
    body: <>
      <p>The managed runtime is optional and month to month. The $500 base includes 100M orchestrated tokens, with overage at $5 per 1M from 100M, $2.50 from 500M, and $1 above 2B. Cancel with 30 days’ notice. We do not refund token fees already consumed or the month already served, and we do not charge a cancellation fee. Model API usage is paid by you to your provider and is not refundable by us. Because you own the code, the Markdown Company Brain, and the infrastructure, you can also cancel and self-host. This is not a long-term lock-in.</p>
    </>,
  },
  {
    id: 'delays',
    title: 'Delivery delays',
    body: <>
      <p>If we miss an agreed delivery date for reasons within our control, we keep working at no additional cost until the scope is live. That is a service remedy, not a cash refund. Delays caused by missing client access, approvals, documents, or third-party outages pause the clock, and we will say so in writing.</p>
    </>,
  },
  {
    id: 'third-party',
    title: 'Third-party costs',
    body: <>
      <p>Model API usage, cloud compute, storage, CRM, Slack, Telegram, Cal.com, or other third-party charges are passed through at cost and are not refundable once consumed. We show the estimate before the scope and report the actuals on request.</p>
    </>,
  },
  {
    id: 'request',
    title: 'How to request a refund',
    body: <>
      <p>Email chat@aiagentship.com from the address on the engagement, with the company name, invoice or payment reference, and the reason. We acknowledge within 2 business days and decide within 10 business days. Approved refunds go back to the original payment method, usually within 5 to 10 business days depending on the processor. We may offset an amount you still owe us.</p>
    </>,
  },
  {
    id: 'chargebacks',
    title: 'Chargebacks',
    body: <>
      <p>Please contact us before disputing a charge. A chargeback filed without contact can pause active work while the bank investigates. We cooperate with a good-faith dispute and keep the delivery records that show what was provided.</p>
    </>,
  },
  {
    id: 'agreement',
    title: 'Signed agreement controls',
    body: <>
      <p>If your signed statement of work, master agreement, or order form has different refund, cancellation, or termination terms, those terms apply. This page is a summary, not a separate contract, and does not create a right beyond what your agreement and local law provide.</p>
    </>,
  },
  {
    id: 'contact',
    title: 'Contact',
    body: <>
      <p>AI Agentship · aiagentship.com · chat@aiagentship.com. See also the Terms &amp; Conditions and the Privacy Policy.</p>
    </>,
  },
]

export default function RefundPolicyPage() {
  return <LegalPage eyebrow="Legal · Billing" title="Refund Policy" updated="December 9, 2026" intro="Our standard refund practice for diagnostics, the one-time build, the managed Harness runtime, and custom scopes. Your signed scope controls if it differs." sections={sections} />
}
