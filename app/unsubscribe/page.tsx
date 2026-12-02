import type { Metadata } from 'next'
import Link from 'next/link'
import { ContentShell } from '@/components/content-shell'
import { unsubscribePlunkContact } from '@/lib/plunk'

export const metadata: Metadata = {
  title: 'Unsubscribe',
  description: 'Unsubscribe from AI Agentship email.',
}

export default async function UnsubscribePage({
  searchParams,
}: {
  searchParams: Promise<{ email?: string }>
}) {
  const { email } = await searchParams
  const normalized = (email ?? '').trim().toLowerCase()
  const valid = /^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(normalized)

  let updated = false
  if (valid) {
    const result = await unsubscribePlunkContact(normalized)
    updated = result.ok
  }

  return (
    <ContentShell>
      <header className="page-hero !px-0 !pt-6">
        <h1>Unsubscribe</h1>
      </header>
      <section className="!py-8 max-w-2xl">
        {!valid ? (
          <p className="text-[15px] leading-relaxed text-muted-foreground">
            We couldn&rsquo;t find a valid email address in this link. To unsubscribe, reply to any of our emails with
            &ldquo;unsubscribe&rdquo; or email chat@aiagentship.com.
          </p>
        ) : (
          <>
            <p className="text-[15px] leading-relaxed text-muted-foreground">
              {normalized} has been unsubscribed from AI Agentship marketing email.
              {!updated ? ' If you keep receiving messages, reply with &ldquo;unsubscribe&rdquo; or email chat@aiagentship.com.' : ''}
            </p>
            <p className="mt-4 text-[13px] text-text-dim">
              Transactional emails you explicitly request (such as a document blueprint or audit you asked for) are not
              marketing and may still be sent.
            </p>
          </>
        )}
        <div className="mt-8">
          <Link href="/" className="glass-button">Return home</Link>
        </div>
      </section>
    </ContentShell>
  )
}
