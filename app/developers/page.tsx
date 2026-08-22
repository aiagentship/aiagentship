import Link from 'next/link'

const resources = [
  ['Agent card', '/.well-known/agent-card.json', 'A2A-compatible identity and capability metadata.'],
  ['API catalog', '/.well-known/api-catalog', 'Machine-readable links to public resources.'],
  ['OpenAPI schema', '/openapi.json', 'Public discovery endpoint specification.'],
  ['MCP discovery', '/.well-known/mcp', 'Discovery-only MCP server information.'],
  ['Auth.md', '/auth.md', 'Registration and authentication guidance.'],
  ['Agents.txt', '/agents.txt', 'Plain-text overview for AI agents and crawlers.'],
  ['LLMs.txt', '/llms.txt', 'AI-readable site overview and resource index.'],
]

export default function DevelopersPage() {
  return <main className="min-h-screen bg-background text-foreground"><div className="mx-auto max-w-5xl px-6 py-20"><Link href="/" className="font-mono text-sm text-muted-foreground hover:text-foreground">← AI Agentship</Link><header className="mt-16 max-w-3xl"><p className="font-mono text-xs uppercase tracking-[0.2em] text-accent">Developer portal</p><h1 className="mt-4 text-5xl font-semibold tracking-tight text-balance">Build with AI Agentship</h1><p className="mt-6 text-xl leading-relaxed text-muted-foreground">Discover the public interfaces that help agents understand AI Agentship, evaluate our capabilities, and begin a governed integration.</p></header><section className="mt-16 grid gap-4 sm:grid-cols-2"><h2 className="sr-only">Discovery resources</h2>{resources.map(([name, href, description]) => <a key={href} href={href} className="group rounded-lg border border-border bg-card p-6 transition-colors hover:border-accent"><div className="flex items-start justify-between gap-4"><h3 className="font-semibold group-hover:text-accent">{name}</h3><span aria-hidden="true" className="text-muted-foreground">↗</span></div><p className="mt-3 text-sm leading-relaxed text-muted-foreground">{description}</p><code className="mt-4 block text-xs text-accent">{href}</code></a>)}</section><section className="mt-16 border-t border-border pt-10"><h2 className="text-2xl font-semibold">Integration principle</h2><p className="mt-4 max-w-3xl leading-relaxed text-muted-foreground">AI agents become useful when they learn how organizations actually work. AI Agentship builds the governed Knowledge Systems that encode agent rules, business rules, workflows, and decision trees before agents perform operational work.</p><a href="/#contact" className="mt-6 inline-flex rounded-md bg-primary px-5 py-3 text-sm font-medium text-primary-foreground">Discuss an integration</a></section></div></main>
}
