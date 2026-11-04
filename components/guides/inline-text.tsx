import { Fragment } from 'react'
import Link from 'next/link'
import { renderInline } from '@/lib/articles/registry'

/** Renders **bold**, `code`, and [links](/path) inside guide prose. */
export function InlineText({ text }: { text: string }) {
  return (
    <>
      {renderInline(text).map((token, index) => {
        if (typeof token === 'string') return <Fragment key={index}>{token}</Fragment>
        if (token.type === 'strong') return <strong key={index}>{token.value}</strong>
        if (token.type === 'code')
          return (
            <code key={index} style={{ fontFamily: 'var(--font-geist-mono)', fontSize: '0.92em' }}>
              {token.value}
            </code>
          )
        const href = token.href ?? '/'
        if (href.startsWith('/'))
          return (
            <Link key={index} href={href} className="underline underline-offset-4 hover:text-foreground">
              {token.value}
            </Link>
          )
        return (
          <a key={index} href={href} className="underline underline-offset-4" rel="noopener noreferrer">
            {token.value}
          </a>
        )
      })}
    </>
  )
}
