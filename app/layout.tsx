import type { Metadata } from 'next'
import { Inter, Geist_Mono } from 'next/font/google'
import { Analytics } from '@vercel/analytics/next'
import './globals.css'
import { GlassBackground } from '@/components/glass-background'
import { GlassEffects } from '@/components/glass-effects'
import { SITE_TITLE, SITE_DESCRIPTION } from '@/lib/site-content'
import { metadataForPage } from '@/lib/seo'
import { WebMcpRegistration } from '@/components/webmcp-registration'
import { LEADFEEDER_TRACKING_SCRIPT } from '@/lib/site-tracking'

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

export const metadata: Metadata = {
  ...metadataForPage(SITE_TITLE, SITE_DESCRIPTION),
  applicationName: 'AI Agentship',
  authors: [{ name: 'AI Agentship', url: 'https://www.aiagentship.com/' }],
  creator: 'AI Agentship', publisher: 'AI Agentship',
  icons: { icon: '/logo.png', apple: '/logo.png' },
  category: 'AI business research systems',
  keywords: ['research intelligence systems', 'AI business research', 'account intelligence', 'GTM research', 'competitive intelligence', 'market research workflows', 'expert-reviewed AI research'],
}

export const viewport = {
  themeColor: '#c15f3c',
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="en" className={`${inter.variable} ${geistMono.variable} bg-background`}>
      <head>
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
        <a href="#main-content" className="skip-link">Skip to content</a>
        {children}
        <script dangerouslySetInnerHTML={{ __html: '!function(w,d,s,u,n,a,b){if(w[n])return;a=w[n]={q:[],t:+new Date,s:[],o:u,track:function(){a.q.push([+new Date].concat([].slice.call(arguments)))},setScope:function(){a.s=[].slice.call(arguments).filter(function(x){return typeof x==="string"});a.q.push([+new Date,"setScope"].concat(a.s))},scope:function(){var c=[].slice.call(arguments);return{track:function(){a.q.push([+new Date].concat([].slice.call(arguments)).concat([{__scope:c}]))}}}};b=d.createElement(s);b.async=1;b.src=u+"/s.js";d.getElementsByTagName(s)[0].parentNode.insertBefore(b,d.getElementsByTagName(s)[0])}(window,document,"script","https://t.whop.tw","whop");whop.setScope("biz_r7LQt6PtS7NcKY");whop.track("page");' }} />
        {process.env.NODE_ENV === 'production' && <Analytics />}
      </body>
    </html>
  )
}
