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
  title: 'AI Agentship — AI-Native Project Management for AI Agents',
  description:
    'The AI-Native project management layer where AI agents and humans plan, execute, and track work together. Structured knowledge, agentic workflows, and orchestration for operator-led AI-Native companies.',
  keywords: [
    'AI-native project management',
    'project management for AI agents',
    'agentic infrastructure',
    'agent orchestration',
    'AI workspaces',
    'AI agents',
    'operational intelligence',
    'MCP systems',
  ],
  openGraph: {
    title: 'AI Agentship — AI-Native Project Management for AI Agents',
    description:
      'The project management layer built for agents and humans. Plan, execute, and orchestrate agentic work at 100X speed with AI Agentship.',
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
