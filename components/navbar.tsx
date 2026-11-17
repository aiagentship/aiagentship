'use client'

import { useState, useEffect, useRef } from 'react'
import Link from 'next/link'
import { Menu, X, ArrowUpRight } from 'lucide-react'
import { track } from '@vercel/analytics/react'
import { NAV_LINKS, CTAS } from '@/lib/offer'

export function Navbar() {
  const [mobileOpen, setMobileOpen] = useState(false)
  const toggleRef = useRef<HTMLButtonElement>(null)

  useEffect(() => {
    const desktop = window.matchMedia('(min-width: 1024px)')
    const resize = () => { if (desktop.matches) setMobileOpen(false) }
    desktop.addEventListener('change', resize)
    return () => desktop.removeEventListener('change', resize)
  }, [])

  useEffect(() => {
    if (!mobileOpen) return
    const close = (event: KeyboardEvent) => {
      if (event.key !== 'Escape') return
      setMobileOpen(false)
      toggleRef.current?.focus()
    }
    window.addEventListener('keydown', close)
    return () => window.removeEventListener('keydown', close)
  }, [mobileOpen])

  return (
    <header className="fixed top-0 inset-x-0 z-50">
      <div className="glass-panel glass-strong glass-nav">
        <div className="flex items-center justify-between gap-3 h-[72px] px-5 sm:px-6">
          <Link href="/" aria-label="AI Agentship home" className="flex items-center gap-3 shrink-0">
            <img src="/logo.png" alt="" width={30} height={30} className="rounded-full" />
            <span className="text-sm sm:text-base font-semibold tracking-tight">AI Agentship</span>
          </Link>
          <nav className="hidden lg:flex items-center gap-1" aria-label="Main navigation">
            {NAV_LINKS.map((link) => (
              <Link
                key={link.url}
                href={link.url}
                className="nav-link"
                onClick={() => track('nav_link_click', { label: link.label, url: link.url })}
              >
                {link.label}
              </Link>
            ))}
          </nav>
          <div className="flex items-center gap-2">
            <Link
              href={CTAS.primary.url}
              data-cta="primary"
              className="glass-button glass-button--primary hidden sm:inline-flex"
              onClick={() => track('cta_click', { location: 'navbar', label: CTAS.primary.label })}
            >
              {CTAS.primary.label}
              <ArrowUpRight size={15} aria-hidden="true" />
            </Link>
            <button
              ref={toggleRef}
              type="button"
              className="glass-button lg:hidden !p-2 !min-h-11 w-11"
              onClick={() => setMobileOpen((open) => !open)}
              aria-label="Open navigation"
              aria-expanded={mobileOpen}
              aria-controls="mobile-navigation"
            >
              {mobileOpen ? <X size={20} aria-hidden="true" /> : <Menu size={20} aria-hidden="true" />}
            </button>
          </div>
        </div>
        {mobileOpen && (
          <nav id="mobile-navigation" aria-label="Mobile navigation" className="glass-mobile-menu lg:hidden flex flex-col gap-1">
            {NAV_LINKS.map((link) => (
              <Link key={link.url} href={link.url} className="nav-link" onClick={() => setMobileOpen(false)}>
                {link.label}
              </Link>
            ))}
            <Link
              href={CTAS.primary.url}
              className="glass-button glass-button--primary mt-2"
              onClick={() => {
                track('cta_click', { location: 'navbar_mobile', label: CTAS.primary.label })
                setMobileOpen(false)
              }}
            >
              {CTAS.primary.label}
            </Link>
          </nav>
        )}
      </div>
    </header>
  )
}
