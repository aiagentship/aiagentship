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
  title: 'AI Agentship — AI-Native Organization Design',
  description:
    'AI Agentship designs AI-native organizations where humans and AI agents work as one operating system—with clear roles, workflows, decision rights, tools, and governance.',
  keywords: [
    'AI-native organization design',
    'AI operating model',
    'human-agent collaboration',
    'agent team topology',
    'AI workflow design',
    'AI governance',
    'MCP systems',
  ],
  alternates: { canonical: '/' },
  openGraph: {
    title: 'AI Agentship — AI-Native Organization Design',
    description:
      'We design AI-native organizations where humans and AI agents work as one operating system.',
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
