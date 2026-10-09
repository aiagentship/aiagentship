import '@mcp-b/global'
import type { Metadata } from 'next'
import { Inter, Geist_Mono } from 'next/font/google'
import { Analytics } from '@vercel/analytics/next'
import './globals.css'
import { GlassBackground } from '@/components/glass-background'
import { GlassEffects } from '@/components/glass-effects'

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
  metadataBase: new URL('https://www.aiagentship.com'),
  title: 'AI Agentship  -  Intelligent Systems for Firms That Sell Expertise',
  description:
    'AI Agentship builds dashboards, research, and reporting systems based on your company knowledge, data, and tools.',
  keywords: [
    'AI Agentship',
    'Intelligent Systems',
    'research systems',
    'reporting systems',
    'MCP tools',
    'AI agent infrastructure',
    'company knowledge and decision support',
  ],
  alternates: { canonical: '/' },
  openGraph: {
    title: 'AI Agentship  -  Intelligent Systems for Firms That Sell Expertise',
    description:
      'We build dashboards, research, and reporting systems that help firms turn knowledge and data into better decisions and client work.',
    type: 'website',
    url: 'https://aiagentship.com/',
  },
  robots: { index: true, follow: true },
  generator: 'v0.app',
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
      <body className="font-sans antialiased">
        <GlassBackground />
        <GlassEffects />
        <a href="#main-content" className="skip-link">Skip to content</a>
        {children}
        <script dangerouslySetInnerHTML={{ __html: '!function(w,d,s,u,n,a,b){if(w[n])return;a=w[n]={q:[],t:+new Date,s:[],o:u,track:function(){a.q.push([+new Date].concat([].slice.call(arguments)))},setScope:function(){a.s=[].slice.call(arguments).filter(function(x){return typeof x==="string"});a.q.push([+new Date,"setScope"].concat(a.s))},scope:function(){var c=[].slice.call(arguments);return{track:function(){a.q.push([+new Date].concat([].slice.call(arguments)).concat([{__scope:c}]))}}}};b=d.createElement(s);b.async=1;b.src=u+"/s.js";d.getElementsByTagName(s)[0].parentNode.insertBefore(b,d.getElementsByTagName(s)[0])}(window,document,"script","https://t.whop.tw","whop");whop.setScope("biz_r7LQt6PtS7NcKY");whop.track("page");' }} />
        {process.env.NODE_ENV === 'production' && <Analytics />}
      </body>
    </html>
  )
}
