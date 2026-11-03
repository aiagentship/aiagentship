import type { Metadata } from 'next'
import Link from 'next/link'
import { ContentShell } from '@/components/content-shell'
import { ContactForm } from '@/components/contact-form'
import { CONTACT, BRAND, CTAS, FAQS } from '@/lib/offer'
import { metadataForPage } from '@/lib/seo'

export const metadata: Metadata = metadataForPage(`Contact | ${BRAND.name}`, CONTACT.body, '/contact')

export default function ContactPage() {
  return (
    <ContentShell>
      <div className="grid gap-10 lg:grid-cols-[1.05fr_.95fr]">
        <header className="page-hero !px-0 !pt-0">
          <span className="section-eyebrow">Contact</span>
          <h1 className="mt-3">{CONTACT.h2}</h1>
          <p className="mt-6 max-w-xl text-lg text-muted-foreground">{CONTACT.body}</p>
          <div className="mt-8 flex flex-wrap gap-3">
            <Link href={CTAS.primary.url} className="glass-button glass-button--primary">
              {CTAS.primary.label}
            </Link>
            <Link href={CTAS.secondary.url} className="glass-button">
              {CTAS.secondary.label}
            </Link>
          </div>
          <div className="glass-panel mt-10 p-6">
            <h2 className="!text-lg">Quick answers</h2>
            <div className="mt-4 space-y-3">
              {FAQS.slice(0, 3).map((item) => (
                <details key={item.q}>
                  <summary className="cursor-pointer list-none text-[15px] font-semibold">
                    {item.q}
                  </summary>
                  <p className="mt-2 text-[14.5px] leading-relaxed text-muted-foreground">{item.a}</p>
                </details>
              ))}
            </div>
          </div>
        </header>
        <div className="pt-2">
          <ContactForm />
        </div>
      </div>
    </ContentShell>
  )
}
