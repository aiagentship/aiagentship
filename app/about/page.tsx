import { Navbar } from '@/components/navbar'
import { Footer } from '@/components/final-cta-footer'
import { metadataForPage } from '@/lib/seo'
import { SITE_FOUNDER } from '@/lib/site-content'

export const metadata = metadataForPage('About AI Agentship | Research Intelligence Systems', 'Meet the operator-led team building governed research intelligence systems for business research teams.', '/about')

export default function AboutPage() {
  return <><Navbar /><main id="main-content" className="mx-auto max-w-5xl px-6 pt-32 pb-20"><p className="section-eyebrow mb-4">About AI Agentship</p><h1 className="text-4xl sm:text-6xl font-semibold tracking-tight">Research systems built around how your experts work.</h1><p className="text-lg text-muted-foreground mt-7 max-w-3xl">AIAgentship works with business research teams to turn recurring questions into governed, repeatable workflows. A Forward-Deployed Operator helps define the question, map approved sources, configure agent tasks, establish review standards, test the workflow, and document it for ongoing use.</p><div className="glass-panel p-7 mt-10"><h2 className="text-2xl font-semibold">{SITE_FOUNDER.name}</h2><p className="text-muted-foreground mt-2">{SITE_FOUNDER.role}</p><p className="mt-5">{SITE_FOUNDER.thesis}</p><p className="text-muted-foreground mt-3">{SITE_FOUNDER.thesisExplanation}</p></div><div className="mt-6"><div className="glass-inset p-6 text-sm text-muted-foreground"><strong className="text-foreground">[ADD PROOF: founder video explaining who the system is for and who it is not for]</strong><p className="mt-2">Placeholder for a real founder recording.</p></div></div></main><Footer /></>
}
