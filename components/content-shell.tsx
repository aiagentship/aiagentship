import type { ReactNode } from 'react'
import { Navbar } from './navbar'
import { Footer } from './final-cta-footer'
export function ContentShell({ children }: { children: ReactNode }) {
  return <><Navbar /><main id="main-content" tabIndex={-1} className="mx-auto max-w-7xl px-6 pt-36 pb-20">{children}</main><Footer /></>
}
