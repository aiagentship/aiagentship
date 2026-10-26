import { ContentShell } from '@/components/content-shell'
import { PublicSearch } from '@/components/public-search'
import { searchPublicContent } from '@/lib/webmcp-tools'
import { metadataForPage } from '@/lib/seo'
export const metadata = { ...metadataForPage('Search Guides & Answers | AI Agentship', 'Search public research guides, questions, plans, and services.', '/search'), robots: { index: false, follow: true } }
export default async function Search({ searchParams }: { searchParams: Promise<{ q?: string | string[] }> }) {
  const params = await searchParams
  const query = typeof params.q === 'string' ? params.q.trim() : ''
  const valid = query.length > 0 && query.length <= 160
  const result = valid ? searchPublicContent(query) : { results: [], count: 0 }
  return <ContentShell><p className="section-eyebrow mb-5">Public knowledge</p><h1 className="text-4xl sm:text-5xl font-semibold tracking-tight">Search guides and answers.</h1><PublicSearch />{query.length > 160 && <p className="mt-6">Please use a search of 160 characters or fewer.</p>}{valid && <section aria-label="Search results" className="!py-8 max-w-4xl"><p className="text-muted-foreground mb-6">{result.count} results for “{query}”</p><div className="space-y-4">{result.results.map((item, index) => <article key={item.url + index} className="glass-panel p-6"><p className="section-eyebrow mb-3">{item.type}</p><h2 className="!text-xl"><a className="underline underline-offset-4" href={item.url}>{item.title}</a></h2><p className="text-muted-foreground mt-4 leading-relaxed">{item.excerpt}</p></article>)}</div>{result.count === 0 && <p>Try a broader term such as knowledge, workspace, or support.</p>}</section>}</ContentShell>
}
