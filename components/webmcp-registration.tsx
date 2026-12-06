'use client'

import { useEffect } from 'react'
import { useRouter, usePathname } from 'next/navigation'
import { createSiteTools, type SiteTool } from '@/lib/webmcp-tools'
import { SITE_ACTIONS, SITE_SECTIONS } from '@/lib/site-discovery'

type RuntimeContext = { registerTool: (tool: SiteTool, options?: { signal: AbortSignal }) => Promise<void> | void; unregisterTool?: (name: string) => void }
const contextOf = (owner: unknown) => (owner as { modelContext?: RuntimeContext }).modelContext

const urlMatches = (href: string, target: string) => {
  try {
    const a = new URL(href)
    const b = new URL(target, window.location.origin)
    return a.origin === b.origin && a.pathname === b.pathname
  } catch {
    return false
  }
}

export function WebMcpRegistration() {
  const router = useRouter()
  const pathname = usePathname()
  useEffect(() => {
    for (const link of document.querySelectorAll<HTMLAnchorElement>('a[href]')) {
      const action = Object.entries(SITE_ACTIONS).find(([, value]) => urlMatches(link.href, value.url))
      if (action) { link.dataset.webmcpAction = action[0]; link.dataset.webmcpTool = 'activate-site-action' }
      const section = Object.entries(SITE_SECTIONS).find(([, value]) => urlMatches(link.href, value.path))
      if (section) { link.dataset.webmcpSection = section[0]; if (!action) link.dataset.webmcpTool = 'navigate-site' }
    }
  }, [pathname])
  useEffect(() => {
    const controller = new AbortController()
    let context: RuntimeContext | undefined
    const registered: string[] = []
    const attach = async () => {
      context = contextOf(document) || contextOf(navigator)
      if (!context) {
        window.__webModelContextOptions = { autoInitialize: false }
        const runtime = await import('@mcp-b/global')
        if (controller.signal.aborted) return
        runtime.initializeWebModelContext({ transport: { tabServer: { allowedOrigins: [window.location.origin] } } })
        context = contextOf(document) || contextOf(navigator)
      }
      if (!context || controller.signal.aborted) return
      // WebMCP layer is experimental: register only the browser-agent tool subset
      // and never let core site functionality depend on it.
      for (const tool of createSiteTools(path => router.push(path)).filter((tool) => tool.layer === 'webmcp')) {
        if (controller.signal.aborted) break
        await context.registerTool(tool, { signal: controller.signal })
        registered.push(tool.name)
      }
      if (controller.signal.aborted) return
      document.documentElement.dataset.webmcp = 'ready'
      document.documentElement.dataset.webmcpStatus = 'experimental'
      for (const link of document.querySelectorAll<HTMLAnchorElement>('a[href]')) {
        const action = Object.entries(SITE_ACTIONS).find(([, value]) => urlMatches(link.href, value.url))
        if (action) { link.dataset.webmcpAction = action[0]; link.dataset.webmcpTool = 'activate-site-action' }
        const section = Object.entries(SITE_SECTIONS).find(([, value]) => urlMatches(link.href, value.path))
        if (section) { link.dataset.webmcpSection = section[0]; if (!action) link.dataset.webmcpTool = 'navigate-site' }
      }
    }
    void attach().catch(() => { if (!controller.signal.aborted) document.documentElement.dataset.webmcp = 'unavailable' })
    return () => {
      controller.abort()
      for (const name of registered) context?.unregisterTool?.(name)
      delete document.documentElement.dataset.webmcp
      delete document.documentElement.dataset.webmcpStatus
    }
  }, [router])
  return null
}
