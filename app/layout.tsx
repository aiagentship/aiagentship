import type { Metadata } from 'next'
import { Inter, Geist_Mono, Handjet } from 'next/font/google'
import { Analytics } from '@vercel/analytics/next'
import './globals.css'
import { GlassBackground } from '@/components/glass-background'
import { GlassEffects } from '@/components/glass-effects'
import { BRAND } from '@/lib/offer'
import { metadataForPage } from '@/lib/seo'
import { WebMcpRegistration } from '@/components/webmcp-registration'
import { ScrollToTop } from '@/components/scroll-to-top'
import { ScrollReveal } from '@/components/scroll-reveal'
import { PageAccent } from '@/components/page-accent'
import { LEADFEEDER_TRACKING_SCRIPT } from '@/lib/site-tracking'
import Script from 'next/script'

const inter = Inter({
  subsets: ['latin'],
  variable: '--font-inter',
  display: 'swap',
})

const geistMono = Geist_Mono({
  subsets: ['latin'],
  variable: '--font-geist-mono',
  display: 'swap',
})

const handjet = Handjet({
  subsets: ['latin'],
  weight: '600',
  variable: '--font-handjet',
  display: 'swap',
})

export const metadata: Metadata = {
  ...metadataForPage(`${BRAND.headline} | ${BRAND.name}`, BRAND.metaDescription),
  applicationName: 'AI Agentship',
  authors: [{ name: 'AI Agentship', url: 'https://www.aiagentship.com/' }],
  creator: 'AI Agentship', publisher: 'AI Agentship',
  icons: { icon: '/logo.png', apple: '/logo.png' },
  category: 'AI consulting',
  verification: {
    ...(process.env.GOOGLE_SITE_VERIFICATION ? { google: process.env.GOOGLE_SITE_VERIFICATION } : {}),
    ...(process.env.BING_SITE_VERIFICATION ? { other: { 'msvalidate.01': process.env.BING_SITE_VERIFICATION } } : {}),
  },
  keywords: [
    'Forward-Deployed AI-Native Systems Design',
    'Throughput Engineering',
    'Forward-Deployed Architect',
    'Agent Jobs',
    'Agent Factory',
    'Company Brain',
    'Company Harness',
    'domain-specific harness',
    'Agentic Document Processing',
    'AI-Native Operations',
    'governed digital roles',
    'decision foundation',
    'Company Brain deployment',
    'Company Harness installation',
    'Throughput bottleneck diagnosis',
    'Slack & Telegram HITL calibration',
    'SKILL.md',
    'AI-native organization',
    'payroll leverage',
    'revenue capacity per partner',
  ],
}

export const viewport = {
  themeColor: '#111111',
  colorScheme: 'light' as const,
  width: 'device-width',
  initialScale: 1,
  viewportFit: 'cover' as const,
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="en" className={`${inter.variable} ${geistMono.variable} ${handjet.variable} bg-background`}>
      <head>
        <link rel="alternate" type="application/rss+xml" title="AI Agentship Guides" href="/rss.xml" />
        {/* Google tag (gtag.js) */}
        <script async src="https://www.googletagmanager.com/gtag/js?id=G-44R32L26Q6"></script>
        <script dangerouslySetInnerHTML={{ __html: `
  window.dataLayer = window.dataLayer || [];
  function gtag(){dataLayer.push(arguments);}
  gtag('js', new Date());

  gtag('config', 'G-44R32L26Q6');
` }} />
        <script src="https://coldiq.websitevisitors.ai/s/ZYc1eRqvnNMSMb1hvYwVAQ.js" async></script>
        <script data-site-tracker="leadfeeder-header" dangerouslySetInnerHTML={{ __html: LEADFEEDER_TRACKING_SCRIPT }} />
      </head>
      <body className="font-sans antialiased">
        <GlassBackground />
        <GlassEffects />
        <WebMcpRegistration />
        <ScrollToTop />
        <ScrollReveal />
        <PageAccent />
        <div className="page-accent-glow" aria-hidden="true" />
        <a href="#main-content" className="skip-link">Skip to content</a>
        {children}
        <Script src="https://cdn.jotfor.ms/agent/embedjs/01a26f78f2187001a11f5df35f38ef90b693/embed.js" strategy="lazyOnload" />
        {process.env.NODE_ENV === 'production' && <Analytics />}
      </body>
    </html>
  )
}
