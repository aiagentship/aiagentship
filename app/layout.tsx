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
  metadataBase: new URL('https://aiagentship.com'),
  title: 'AI Agentship — Train AI Agents on How Your Organization Works',
  description:
    'AI agents become useful when they learn how organizations operate. AI Agentship builds governed Knowledge Systems that turn raw AI into reliable Operator Agents.',
  keywords: [
    'AI agent training',
    'organizational knowledge systems',
    'AgentOps governance',
    'reliable Operator Agents',
    'agent workflows',
    'AI automation governance',
    'MCP systems',
  ],
  alternates: { canonical: '/' },
  openGraph: {
    title: 'AI Agentship — Train AI Agents on How Your Organization Works',
    description:
      'Models keep changing. Knowledge Systems make execution reliable. Train AI agents on your rules, workflows, and decision trees.',
    type: 'website',
    url: 'https://aiagentship.com/',
    images: [{ url: '/logo.png', width: 512, height: 512, alt: 'AI Agentship logo' }],
  },
  robots: { index: true, follow: true },
  generator: 'v0.app',
}

export const viewport = {
  themeColor: '#DE7356',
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
        {process.env.NODE_ENV === 'production' && <Analytics />}
      </body>
    </html>
  )
}
