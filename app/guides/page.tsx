import { PublicSearch } from '@/components/public-search'
import Link from 'next/link'
import { ContentShell } from '@/components/content-shell'
import { SITE_GUIDES } from '@/lib/site-guides'
import { metadataForPage } from '@/lib/seo'
export const metadata = metadataForPage('FDO & AI-native Operations Guides | AI Agentship', 'Practical guides to FDOs, time to first verified value, and human + AI workflows with shared knowledge, approved tools, and review.', '/guides')
export default function Guides() {
  return <ContentShell><p className="section-eyebrow mb-5">Learn by building</p><h1 className="text-4xl sm:text-6xl font-semibold tracking-tight max-w-3xl">Practical guides for AI-native operations.</h1><p className="text-lg text-muted-foreground mt-6 max-w-2xl">Understand the FDO role, define a first valuable result, and build the knowledge, agent tasks, tools, and review around it. Learn how to measure value and help your team repeat the result.</p><PublicSearch /><div className="grid md:grid-cols-3 gap-6 mt-12">{SITE_GUIDES.map(guide => <article key={guide.slug} className="glass-panel glass-interactive p-6 sm:p-8"><h2 className="!text-2xl">{guide.title}</h2><p className="text-muted-foreground mt-5">{guide.description}</p><Link href={'/guides/' + guide.slug} className="glass-button mt-6">Read the guide<span className="sr-only">: {guide.title}</span></Link></article>)}</div><div className="glass-inset p-6 sm:p-8 mt-10"><h2 className="!text-2xl">Start with a sample workflow.</h2><p className="text-muted-foreground mt-4">Explore the structure before connecting business tools. The free workspace includes sample data and a setup guide.</p><Link href="/#pricing" className="glass-button glass-button--primary mt-5">Explore workspace and plans</Link></div></ContentShell>
}
