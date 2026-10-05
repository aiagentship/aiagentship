import '@mcp-b/global'
import type { Metadata } from 'next'
import { Inter, Geist_Mono } from 'next/font/google'
import { Analytics } from '@vercel/analytics/next'
import './globals.css'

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
  title: 'AI Agentship  -  Harness Setup for Frontier Models',
  description:
    'AI Agentship designs and builds the operating layer around frontier models: context, tools, instructions, skills, orchestration, and feedback loops that compound as models upgrade.',
  keywords: [
    'AI Agentship',
    'AI harness architecture',
    'harness setup',
    'AI operating layer',
    'MCP tools',
    'AI agent infrastructure',
    'frontier model operations',
  ],
  alternates: { canonical: '/' },
  openGraph: {
    title: 'AI Agentship  -  Harness Setup for Frontier Models',
    description:
      'We build the durable operating layer around frontier models so your business can upgrade models without rebuilding operations.',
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
        {children}
        <script dangerouslySetInnerHTML={{ __html: '!function(w,d,s,u,n,a,b){if(w[n])return;a=w[n]={q:[],t:+new Date,s:[],o:u,track:function(){a.q.push([+new Date].concat([].slice.call(arguments)))},setScope:function(){a.s=[].slice.call(arguments).filter(function(x){return typeof x==="string"});a.q.push([+new Date,"setScope"].concat(a.s))},scope:function(){var c=[].slice.call(arguments);return{track:function(){a.q.push([+new Date].concat([].slice.call(arguments)).concat([{__scope:c}]))}}}};b=d.createElement(s);b.async=1;b.src=u+"/s.js";d.getElementsByTagName(s)[0].parentNode.insertBefore(b,d.getElementsByTagName(s)[0])}(window,document,"script","https://t.whop.tw","whop");whop.setScope("biz_r7LQt6PtS7NcKY");whop.track("page");' }} />
        {process.env.NODE_ENV === 'production' && <Analytics />}
      </body>
    </html>
  )
}
