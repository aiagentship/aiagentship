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
  title: 'AI Agentship — AI Systems for the Agentic Era',
  description:
    'We build AI-powered operational workspaces, conversational systems, and agentic infrastructure for agencies, consulting firms, and AI-native businesses.',
  keywords: [
    'AI operational systems',
    'agentic infrastructure',
    'AI workspaces',
    'conversational AI',
    'AI agents',
    'operational intelligence',
    'AI development environments',
    'MCP systems',
  ],
  openGraph: {
    title: 'AI Agentship — AI Systems for the Agentic Era',
    description:
      'Operational intelligence infrastructure for modern teams. Build AI-native operational systems with AI Agentship.',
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
