import type { Metadata } from 'next'
import { LegalPage, type LegalSection } from '@/components/legal-page'
import { BRAND } from '@/lib/offer'
import { metadataForPage } from '@/lib/seo'

export const metadata: Metadata = metadataForPage(
  `Privacy Policy | ${BRAND.name}`,
  'How AI Agentship collects, uses, stores, and protects data from audits, document workflows, agent tools, and analytics. We do not sell personal information.',
  '/privacy',
)

const sections: LegalSection[] = [
  {
    id: 'scope',
    title: 'Who we are and what this policy covers',
    body: <>
      <p>AI Agentship ({BRAND.name}, we, us) provides Company Brain, Company Harness and Agent Factory, Agentic Document Processing, and 60-second audit services through aiagentship.com. This policy explains what we collect, why, where it goes, how long we keep it, and the choices you have.</p>
      <p>It covers the website, the audits, the workflows and agent tools, document submissions, lead and contact forms, and the machine-readable endpoints we publish for agents. It does not cover third-party websites or services we link to. Where a signed agreement or data processing agreement (DPA) applies, that agreement controls if it conflicts with this page.</p>
    </>,
  },
  {
    id: 'collect',
    title: 'Data we collect',
    body: <>
      <p>We collect only what a request or workflow needs:</p>
      <ul className="list-disc space-y-1 pl-5">
        <li>Contact and business details: name, work email, company name, website, team size, organization stage, and anything you type into a form.</li>
        <li>Audit answers: current AI setup, weekly prompting hours, tool stack, priority workflows, target departments, bottlenecks, permission preferences, interface choice, approval gate preference, document types, document volume, average pages, deployment mode, and existing stack.</li>
        <li>Documents you choose to upload: for example a redacted sample PDF in the Document Workflow Audit. Upload only material you are authorized to share.</li>
        <li>Derived outputs: readiness scores, estimated hours or value, recommended connectors, Skills Packs, quotes, blueprints, and the messages we send you.</li>
        <li>Technical data: IP address, browser and device information, timestamps, requested pages, referrers, rate-limit counters, and server error logs.</li>
        <li>Agent interactions: tool calls, search terms, and session metadata when an AI assistant or agent uses our MCP or WebMCP tools.</li>
        <li>Communications: emails, replies, and scoping-call details handled through Cal.com.</li>
      </ul>
    </>,
  },
  {
    id: 'use',
    title: 'How we use data',
    body: <>
      <ul className="list-disc space-y-1 pl-5">
        <li>Generate your audit result, quote, blueprint, or workflow output and email it to you.</li>
        <li>Operate, secure, debug, and improve the website, the tools, and the agent layer.</li>
        <li>Respond to your request, scope a deployment, and follow up about a service you asked about.</li>
        <li>Enforce rate limits, prevent abuse, and investigate security incidents.</li>
        <li>Measure aggregate site and campaign performance through analytics.</li>
        <li>Comply with legal obligations and enforce our terms.</li>
      </ul>
      <p>We do not use your documents or Company Brain content to train our models, and we do not sell personal information. We do not share personal information for cross-context behavioral advertising.</p>
    </>,
  },
  {
    id: 'legal-bases',
    title: 'Legal bases where the GDPR applies',
    body: <>
      <p>Where European data protection law applies, we rely on: performance of a contract or steps at your request (audits, quotes, deployments); legitimate interests (operating and securing the site, aggregate analytics, responding to business inquiries); consent (where required for a specific analytics or marketing cookie); and legal obligation (billing, tax, and security records). You can withdraw consent at any time without affecting earlier processing.</p>
    </>,
  },
  {
    id: 'sharing',
    title: 'Sharing and service providers',
    body: <>
      <p>We share data only with providers that help us run the service, under their own terms and, where required, a DPA. Our current service providers include:</p>
      <ul className="list-disc space-y-1 pl-5">
        <li>Vercel for hosting, deployment, edge delivery, Blob storage, and privacy-friendly web analytics.</li>
        <li>Plunk for transactional email and event tracking.</li>
        <li>Attio for customer relationship records.</li>
        <li>n8n for workflow automation and audit delivery, on operator-controlled infrastructure.</li>
        <li>Cal.com for booking a scoping call when you choose to book.</li>
        <li>Slack or Telegram to deliver approval cards when your deployment uses them.</li>
        <li>Model and document-processing providers such as Groq, NVIDIA, Ollama, String AI, and DocsRouter as configured for a given workflow, with zero data retention where the provider offers it.</li>
        <li>Google Analytics, Leadfeeder, and ColdIQ scripts loaded on the public site for measurement and company-level visitor insight.</li>
      </ul>
      <p>We also share information when required by law, to protect rights or safety, or as part of a merger, acquisition, or sale of assets subject to this policy. We do not sell personal information.</p>
    </>,
  },
  {
    id: 'cookies',
    title: 'Cookies, analytics, and browser storage',
    body: <>
      <p>The site uses local browser storage for interface state and loads analytics scripts that may set cookies or collect company-level visit data. Google Analytics uses cookies; Leadfeeder and ColdIQ may infer company visits from network data. We use these to understand which pages help visitors and where the site is unclear.</p>
      <p>You can block or delete cookies in your browser. Core pages, markdown endpoints, and agent tools continue to work without them. We do not currently run a cookie consent banner for strictly necessary storage; where a jurisdiction requires consent for non-essential analytics, that consent is the legal basis.</p>
    </>,
  },
  {
    id: 'retention',
    title: 'How long we keep data',
    body: <>
      <p>We keep audit and lead records while we work with you and for up to 24 months after your last interaction, unless a longer period is required for tax, accounting, security, or legal reasons. You can ask us to delete them earlier.</p>
      <p>Uploaded sample documents are kept only as long as needed for the requested workflow and are deleted on request. Server and security logs are kept for a short operational window, typically 30 to 90 days. Billing records are kept as long as law requires. Backups expire on their own schedule, and deleted records are not restored to active use.</p>
    </>,
  },
  {
    id: 'security',
    title: 'Security',
    body: <>
      <p>Data is encrypted in transit. Access is limited to people and systems that need it to run a workflow or support you. Credentials and webhook URLs are kept in server-side environment variables, never in the browser. Sensitive or external actions require human approval in Slack or Telegram.</p>
      <p>No method of transmission or storage is completely secure. If a breach affects your personal information, we will notify you and the relevant authorities as required by law. Report a suspected issue to chat@aiagentship.com.</p>
    </>,
  },
  {
    id: 'transfers',
    title: 'International data transfers',
    body: <>
      <p>We and our providers may process data outside your country. Where required, we rely on appropriate safeguards such as standard contractual clauses or equivalent mechanisms offered by the provider. Contact us for the current location and safeguard details for a specific service.</p>
    </>,
  },
  {
    id: 'rights',
    title: 'Your choices and rights',
    body: <>
      <p>Depending on where you live, you may have the right to access, correct, delete, port, restrict, or object to processing, to withdraw consent, and to not be discriminated against for exercising these rights. California residents may also request to know categories of information collected and disclosed, and to opt out of sale or sharing. We do not sell or share personal information for cross-context behavioral advertising.</p>
      <p>Email chat@aiagentship.com with the request and the email you used. We may need to verify your identity. We aim to respond within 30 days, or the shorter period a local law requires. You can also complain to your data protection authority.</p>
    </>,
  },
  {
    id: 'ai-notes',
    title: 'AI-specific notes',
    body: <>
      <p>Our agents retrieve from your Company Brain and may call model providers to reason over the result. We use zero data retention configurations where a provider supports them. Outputs can be wrong, incomplete, or based on missing documents, which is why high-stakes actions pause at a human approval gate. A human decision is still a human decision, and the approval record shows what was presented.</p>
      <p>Agent tools are read-only by default. Audit tools may navigate your browser to an audit page, but they never submit a form, send a message, book a call, or take payment. You confirm every action on the destination page.</p>
    </>,
  },
  {
    id: 'children',
    title: 'Children',
    body: <>
      <p>The services are for businesses and are not directed to anyone under 16. We do not knowingly collect personal information from children. If you believe a child submitted information, contact us and we will delete it.</p>
    </>,
  },
  {
    id: 'changes',
    title: 'Changes to this policy',
    body: <>
      <p>We may update this policy as the services change. The date at the top shows the current version. Material changes that affect how we use your data will be posted here and, where required, sent to your contact email.</p>
    </>,
  },
  {
    id: 'contact',
    title: 'Contact',
    body: <>
      <p>Questions, requests, or a privacy concern: chat@aiagentship.com. Write from the address you used with us so we can find your records. We do not charge for a first privacy request.</p>
    </>,
  },
]

export default function PrivacyPage() {
  return <LegalPage eyebrow="Legal · Privacy" title="Privacy Policy" updated="December 8, 2026" intro="We collect the minimum needed to run an audit or a deployment, we keep it inside our own systems and those of our infrastructure providers, and we never sell it." sections={sections} />
}
