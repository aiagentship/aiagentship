'use client'

import { useState, useEffect, useRef } from 'react'
import Link from 'next/link'
import { Menu, X, ArrowUpRight } from 'lucide-react'
import { track } from '@vercel/analytics/react'
import { NAV_LINKS, CTAS } from '@/lib/offer'

export function Navbar() {
  const [mobileOpen, setMobileOpen] = useState(false)
  const toggleRef = useRef<HTMLButtonElement>(null)
  const goTop = () => window.scrollTo({ top: 0, left: 0, behavior: 'instant' })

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
      <div className="glass-nav">
        <div className="flex items-center justify-between gap-3 h-[72px] px-5 sm:px-6">
          <Link href="/" aria-label="AI Agentship home" className="flex items-center gap-3 shrink-0">
            <img src="/logo.png" alt="" width={30} height={30} className="rounded-full" />
            <span className="text-base sm:text-lg font-semibold tracking-tight">AI Agentship</span>
          </Link>
          <nav className="hidden lg:flex items-center gap-1" aria-label="Main navigation">
            {NAV_LINKS.map((link) => {
              const children = 'children' in link ? link.children : []
              if (children.length > 0) {
                return (
                  <div key={link.url + link.label} className="group relative">
                    <button type="button" className="nav-link" aria-haspopup="menu" aria-expanded="false">{link.label} ▾</button>
                    <div className="invisible absolute left-0 top-full z-50 min-w-56 max-w-[min(22rem,calc(100vw-32px))] rounded-xl border border-[#E2E8F0] bg-white p-2 pt-4 opacity-0 shadow-sm transition-[visibility,opacity] duration-150 group-hover:visible group-hover:opacity-100 group-focus-within:visible group-focus-within:opacity-100">
                      {children.map((child) => (
                        child.url.startsWith('mailto:') ? (
                          <a key={child.url} href={child.url} className="block min-w-0 rounded-lg px-3 py-2.5 text-[15px] font-semibold text-[#111111] hover:bg-[#F8FAFC]" onClick={() => track('nav_link_click', { label: child.label, url: child.url })}>
                            {child.label}
                          </a>
                        ) : (
                          <Link key={child.url} href={child.url} className="block min-w-0 rounded-lg px-3 py-2.5 text-[15px] font-semibold text-[#111111] hover:bg-[#F8FAFC]" onClick={() => { goTop(); track('nav_link_click', { label: child.label, url: child.url }) }}>
                            {child.label}
                          </Link>
                        )
                      ))}
                    </div>
                  </div>
                )
              }
              return (
                <Link key={link.url} href={link.url} className="nav-link" onClick={() => { goTop(); track('nav_link_click', { label: link.label, url: link.url }) }}>
                  {link.label}
                </Link>
              )
            })}
          </nav>
          <div className="flex items-center gap-2">
            <Link href={CTAS.delivery.url} data-cta="primary" className="glass-button glass-button--primary nav-cta" onClick={() => track('cta_click', { location: 'navbar', label: CTAS.delivery.label })}>
              <span className="nav-cta__label">{CTAS.delivery.label}</span>
              <ArrowUpRight size={15} aria-hidden="true" className="nav-cta__arrow hidden sm:inline" />
            </Link>
            <button ref={toggleRef} type="button" className="glass-button lg:hidden !p-2 !min-h-11 w-11" onClick={() => setMobileOpen((open) => !open)} aria-label={mobileOpen ? 'Close navigation' : 'Open navigation'} aria-expanded={mobileOpen} aria-controls="mobile-navigation">
              {mobileOpen ? <X size={20} aria-hidden="true" /> : <Menu size={20} aria-hidden="true" />}
            </button>
          </div>
        </div>
        {mobileOpen && (
          <nav id="mobile-navigation" aria-label="Mobile navigation" className="glass-mobile-menu lg:hidden flex flex-col gap-1">
            {NAV_LINKS.map((link) => {
              const children = 'children' in link ? link.children : []
              return (
                <div key={link.url + link.label}>
                  <Link href={link.url} className="nav-link block" onClick={() => { goTop(); setMobileOpen(false) }}>{link.label}</Link>
                  {children.map((child) => (
                    child.url.startsWith('mailto:') ? (
                      <a key={child.url} href={child.url} className="nav-link block pl-6" onClick={() => setMobileOpen(false)}>{child.label}</a>
                    ) : (
                      <Link key={child.url} href={child.url} className="nav-link block pl-6" onClick={() => { goTop(); setMobileOpen(false) }}>{child.label}</Link>
                    )
                  ))}
                </div>
              )
            })}
            <Link href={CTAS.delivery.url} className="glass-button glass-button--primary mt-2" onClick={() => { goTop(); track('cta_click', { location: 'navbar_mobile', label: CTAS.delivery.label }); setMobileOpen(false) }}>
              {CTAS.delivery.label}
            </Link>
          </nav>
        )}
      </div>
    </header>
  )
}
