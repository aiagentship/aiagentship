import Link from 'next/link'

export default function NotFound() {
  return (
    <main className="min-h-screen bg-background px-6 py-24 text-foreground">
      <div className="mx-auto max-w-2xl">
        <p className="font-mono text-sm text-accent">404 · resource not found</p>
        <h1 className="mt-4 text-4xl font-semibold tracking-tight">This resource does not exist.</h1>
        <p className="mt-4 max-w-xl leading-relaxed text-muted-foreground">
          Agents can continue from the machine-readable site map or developer portal.
        </p>
        <nav className="mt-8 flex flex-wrap gap-4 text-sm" aria-label="Recovery links">
          <Link href="/llms.txt" className="text-accent underline underline-offset-4">llms.txt</Link>
          <Link href="/agents.txt" className="text-accent underline underline-offset-4">agents.txt</Link>
          <Link href="/developers" className="text-accent underline underline-offset-4">Developer portal</Link>
          <Link href="/sitemap.xml" className="text-accent underline underline-offset-4">Sitemap</Link>
        </nav>
      </div>
    </main>
  )
}
