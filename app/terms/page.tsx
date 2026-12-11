import type { Metadata } from 'next'
import { LegalPage, type LegalSection } from '@/components/legal-page'
import { BRAND } from '@/lib/offer'
import { metadataForPage } from '@/lib/seo'

export const metadata: Metadata = metadataForPage(
  `Terms & Conditions | ${BRAND.name}`,
  'Terms for using aiagentship.com, the 60-second audits, Company Brain, Company Harness and Agent Factory, and Agentic Document Processing. Human approval, ownership, acceptable use, and liability.',
  '/terms',
)

const sections: LegalSection[] = [
  {
    id: 'acceptance',
    title: 'Acceptance',
    body: <>
      <p>These Terms &amp; Conditions govern your use of aiagentship.com and the services offered through it. By using the site, running an audit, submitting a form, uploading a document, or calling an agent tool, you agree to these terms. If you are using them for a company, you confirm you can bind that company. If you do not agree, do not use the services.</p>
      <p>Where a signed statement of work, master services agreement, or order form exists, that agreement controls if it conflicts with these terms.</p>
    </>,
  },
  {
    id: 'services',
    title: 'The services',
    body: <>
      <p>AI Agentship deploys and operates:</p>
      <ul className="list-disc space-y-1 pl-5">
        <li>Company Brain: a governed, permissioned, version-controlled knowledge layer built from your existing documents, transcripts, and tools.</li>
        <li>Company Harness &amp; Agent Factory: a runtime that mints, evaluates, versions, and deploys Domain-Trained Expert Agents with a Model Router, Precision RAG, targeted fine-tuning, sandboxed compute, MCP connectors, deterministic verification, and Slack or Telegram approval gates.</li>
        <li>Agentic Document Processing: visual document parsing, structured extraction, cross-document checks, deterministic tie-outs, and bounding-box citations.</li>
        <li>60-second audits, the Workflows library, the Agent Factory library, and AI Departments content.</li>
      </ul>
      <p>We may improve, change, or retire a feature. Audit results and blueprints are planning estimates from the answers you give, not guarantees of savings, revenue, or accuracy.</p>
    </>,
  },
  {
    id: 'fees',
    title: 'Fees and payment',
    body: <>
      <p>Current prices are shown on the Pricing page. The commercial model has two parts. The first engagement is either a Recovery Map at $10,000 (credited toward a Sprint) or a Capacity Map at $7,500 (credited toward a Pilot). Recovery Sprints start at $25,000, Delivery Pilots at $30,000, the Recovery Desk at $7,500 per month plus a capped success share, and the Delivery Desk at $10,000 per month per department. Free 60-second diagnostics come first. The optional Managed Harness Runtime is $500 per month including 100M orchestrated tokens, with overage at $5 per 1M tokens from 100M, $2.50 from 500M, and $1 above 2B. You connect your own Anthropic, OpenAI, or Google keys and pay raw provider rates with zero LLM provider markup. 60-second diagnostics are free unless a page says otherwise. A recovery plan call can be booked at https://cal.com/rajivbhusalapp/ai-recovery-plan-call.</p>
      <p>Unless a quote says otherwise, one-time fees are due at kickoff, retainers are billed monthly in advance, and third-party API or compute usage is passed through at cost or billed as stated in the scope. Late amounts may pause work. Taxes are your responsibility except for taxes on our income. Prices may change for new scopes, not for an already signed scope.</p>
    </>,
  },
  {
    id: 'responsibilities',
    title: 'Your responsibilities',
    body: <>
      <ul className="list-disc space-y-1 pl-5">
        <li>Provide accurate company, contact, and workflow information, and keep access you control current.</li>
        <li>Only upload documents and data you have the right to share, and redact what should not leave your firm.</li>
        <li>Maintain your own accounts, permissions, models, API keys, and infrastructure unless your scope says we run them.</li>
        <li>Name who approves what, and staff the approval gate. A deployment can pause if no human responds.</li>
        <li>Do not use the services to break the law, infringe rights, distribute malware, or attempt to bypass permissions, rate limits, or another customer’s boundary.</li>
        <li>Do not rely on output as legal, tax, financial, medical, or other professional advice without a qualified human.</li>
      </ul>
    </>,
  },
  {
    id: 'hitl',
    title: 'Human-in-the-loop approval',
    body: <>
      <p>High-stakes actions pause for a human decision in Slack or Telegram. The card shows the draft, citations, confidence, cost, and risk we have. Approving it means you accept the action. The agent does not send external email, bind a client, file a document, or move money on its own. You remain responsible for the business decision and for checking anything you sign.</p>
    </>,
  },
  {
    id: 'ai-limitations',
    title: 'AI limitations and no professional advice',
    body: <>
      <p>AI output can be wrong, omit context, or misread a document. We add deterministic checks and citations to reduce that risk, but no system eliminates it. The services are not a law firm, accountant, investment adviser, or other licensed professional, and nothing here is professional advice. Use a qualified adviser for regulated decisions.</p>
    </>,
  },
  {
    id: 'ownership',
    title: 'Ownership and licenses',
    body: <>
      <p>You own your data, your source documents, and the Company Brain content you provide. As described in your scope, you own the deliverables and deployment artifacts delivered to you, including your Markdown Company Brain and SKILL.md files. We retain our pre-existing platforms, models, prompts, methods, templates, and Agent Factory technology, and grant you a perpetual, non-exclusive license to use what is embedded in your deliverables after the engagement ends.</p>
      <p>Feedback and corrections you give us may be used to improve our services, but we do not publish your confidential content. Open-source components keep their own licenses. Anything we both create is owned as the scope says; if it is silent, you own the client-specific output and we own the reusable method.</p>
    </>,
  },
  {
    id: 'confidentiality',
    title: 'Confidentiality',
    body: <>
      <p>Each side will protect the other’s non-public information with reasonable care and use it only for the engagement. That does not cover information that is public, already known, independently developed, or required to be disclosed by law. We may name you as a client only with your permission. The obligation survives the end of the engagement for three years, and longer for trade secrets.</p>
    </>,
  },
  {
    id: 'third-parties',
    title: 'Third-party services',
    body: <>
      <p>Deployments depend on providers you or we connect, such as cloud hosting, model APIs, Slack, Telegram, CRM, ERP, or data rooms. Their terms and availability are between you and them, and we are not responsible for their outages, price changes, or data practices. We will tell you what we know and help you migrate where your scope allows.</p>
    </>,
  },
  {
    id: 'no-guarantees',
    title: 'No guarantees',
    body: <>
      <p>We do not guarantee AI citations, search rankings, traffic, leads, meetings, revenue, purchases, cost savings, or any particular business outcome. We do not guarantee that a model will never make a mistake. Case examples describe work done, not a promise that you will get the same result.</p>
    </>,
  },
  {
    id: 'disclaimer',
    title: 'Disclaimer of warranties',
    body: <>
      <p>Except as expressly stated in a signed scope, the services are provided “as is” and “as available.” We disclaim all implied warranties, including merchantability, fitness for a particular purpose, title, and non-infringement, to the maximum extent law allows. We do not warrant uninterrupted or error-free operation, though we will use reasonable care to fix issues we control.</p>
    </>,
  },
  {
    id: 'liability',
    title: 'Limitation of liability',
    body: <>
      <p>To the maximum extent law allows, neither side is liable for indirect, incidental, special, consequential, or punitive damages, lost profits, lost revenue, or lost data, even if warned. Our total liability for all claims in the 12 months before the claim is limited to the fees you paid us for the service giving rise to it, or $1,000 if no fee was paid. This does not limit liability for fraud, willful misconduct, or anything that cannot be limited by law. These limits apply regardless of the theory of liability.</p>
    </>,
  },
  {
    id: 'indemnity',
    title: 'Indemnification',
    body: <>
      <p>You will defend and indemnify us against claims arising from content or data you upload without the right to do so, or from your unlawful use of the services. We will defend and indemnify you against a third-party claim that our original deliverable infringes its intellectual property, if you notify us promptly and let us control the defense. This is your exclusive remedy for that kind of claim.</p>
    </>,
  },
  {
    id: 'termination',
    title: 'Term and termination',
    body: <>
      <p>The terms apply while you use the site. A paid engagement runs for the period in its scope. Either side may end a monthly retainer with 30 days’ written notice. Either side may terminate a scope immediately for a material breach that is not cured within 10 days, or for insolvency. On termination you pay for work done and costs committed, we deliver completed artifacts, and each side returns or deletes the other’s confidential data on request. Sections about ownership, confidentiality, disclaimers, liability, and disputes survive.</p>
    </>,
  },
  {
    id: 'changes',
    title: 'Changes to these terms',
    body: <>
      <p>We may update these terms. The date at the top shows the current version. Material changes apply to new use after posting, or to an ongoing engagement only if the scope agrees. Continued use after an update means you accept it.</p>
    </>,
  },
  {
    id: 'law',
    title: 'Governing law and disputes',
    body: <>
      <p>Before any formal claim, tell us at chat@aiagentship.com and give us 30 days to resolve it. These terms are governed by the laws applicable where AI Agentship is established, without regard to conflict-of-law rules, unless your signed scope names another jurisdiction. Courts there have exclusive jurisdiction, unless local consumer law gives you another forum. Nothing here waives rights you cannot waive.</p>
    </>,
  },
  {
    id: 'contact',
    title: 'Contact',
    body: <>
      <p>AI Agentship · aiagentship.com · chat@aiagentship.com. For a privacy question, see the Privacy Policy. For a refund question, see the Refund Policy.</p>
    </>,
  },
]

export default function TermsPage() {
  return <LegalPage eyebrow="Legal · Terms" title="Terms & Conditions" updated="December 9, 2026" intro="The rules for using our site, our audits, and our Company Brain, Company Harness, Agent Factory, and Agentic Document Processing services." sections={sections} />
}
