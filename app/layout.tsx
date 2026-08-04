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
  title: 'AI Agentship — Knowledge Systems for Agent Operations',
  description:
    'We build the knowledge layer between AI agents and your tools. Stop hallucinations, token waste, and broken automations. We structure your AOPs and rules into a secure Knowledge System that turns raw AI into reliable Operator Agents.',
  keywords: [
    'knowledge systems for AI agents',
    'agent operations',
    'AOPs',
    'agent grounding',
    'stop AI hallucinations',
    'operator agents',
    'MCP systems',
    'reliable AI automation',
  ],
  openGraph: {
    title: 'AI Agentship — Knowledge Systems for Agent Operations',
    description:
      'The knowledge layer between AI agents and your tools. We structure your AOPs and rules into a secure Knowledge System that turns raw AI into reliable Operator Agents.',
    type: 'website',
  },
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
