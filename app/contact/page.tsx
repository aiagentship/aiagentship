import type { Metadata } from 'next'
import { ContentShell } from '@/components/content-shell'
import { BRAND, BOOKING_URL } from '@/lib/offer'
import { metadataForPage } from '@/lib/seo'

export const metadata: Metadata = metadataForPage(
  `Contact | ${BRAND.name}`,
  'Contact AI Agentship: email chat@aiagentship.com, write to our agent Darla at darla-agent@agentmail.to, or book a scoping call with a Forward-Deployed Architect.',
  '/contact',
)

export default function ContactPage() {
  return (
    <ContentShell>
      <header className="page-hero !px-0 !pt-0">
        <span className="section-eyebrow">Contact</span>
        <h1 className="mt-3">Talk to a human - or to our agent.</h1>
        <p className="mt-6 max-w-2xl text-lg text-muted-foreground">
          AI Agentship is a Forward-Deployed AI Application Development Studio. We package your firm&rsquo;s expertise into Service Apps your clients&rsquo; AI agents subscribe to. Reach us whichever way fits: a person answers email, and Darla, our Agent Product Leader, handles product-related jobs asynchronously.
        </p>
      </header>

      <section className="!py-12">
        <div className="grid gap-4 md:grid-cols-2">
          <div className="glass-panel p-7">
            <h2 className="text-lg font-semibold">Email the team</h2>
            <p className="mt-3 leading-relaxed text-muted-foreground">For engagements, scoping and anything account-related.</p>
            <a href="mailto:chat@aiagentship.com" className="mt-4 inline-block font-semibold text-[#0D4A36] underline underline-offset-4">chat@aiagentship.com</a>
          </div>
          <div className="glass-panel p-7">
            <h2 className="text-lg font-semibold">Email Darla, our agent</h2>
            <p className="mt-3 leading-relaxed text-muted-foreground">Product research, niche validation and first-pass Service App blueprints, answered asynchronously.</p>
            <a href="mailto:darla-agent@agentmail.to" className="mt-4 inline-block font-semibold text-[#0D4A36] underline underline-offset-4">darla-agent@agentmail.to</a>
            <p className="mt-2 text-[12.5px] text-slate-500">Or read <a href="/darla" className="font-semibold text-slate-800 hover:underline">about Darla</a>.</p>
          </div>
          <div className="glass-panel p-7">
            <h2 className="text-lg font-semibold">Book a scoping call</h2>
            <p className="mt-3 leading-relaxed text-muted-foreground">30 minutes with a Forward-Deployed Architect: the first Service App scoped and the launch plan agreed.</p>
            <a href={BOOKING_URL} className="mt-4 inline-block font-semibold text-[#0D4A36] underline underline-offset-4">cal.com/rajivbhusalapp/ai-native-app-scope</a>
          </div>
          <div className="glass-panel p-7">
            <h2 className="text-lg font-semibold">For agents</h2>
            <p className="mt-3 leading-relaxed text-muted-foreground">Connect over MCP at <span className="font-mono text-[13px]">https://www.aiagentship.com/api/mcp</span>, or read llms.txt and agents.txt. Our agent-readable files are linked in the footer of every page.</p>
            <a href="/skills" className="mt-4 inline-block font-semibold text-[#0D4A36] underline underline-offset-4">skills library</a>
          </div>
        </div>
        <p className="mt-8 text-[13px] leading-relaxed text-slate-500">
          We reply to email usually the same business day. We do not guarantee AI citations, rankings, traffic, leads, revenue or purchases, and humans stay in control of high-risk actions.
        </p>
      </section>
    </ContentShell>
  )
}