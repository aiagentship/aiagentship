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
  title: 'AI Agentship — Build the Orchestration Layer for AI-Native Companies',
  description:
    'AI Agentship helps AI-native companies build orchestration systems that coordinate agents, tools, memory, approvals, and human work into reliable operations.',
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
    title: 'AI Agentship — Build the Orchestration Layer for AI-Native Companies',
    description:
      'Models keep changing. Orchestration makes execution reliable. Coordinate agents, tools, memory, approvals, and people around real company workflows.',
    type: 'website',
    url: 'https://aiagentship.com/',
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
