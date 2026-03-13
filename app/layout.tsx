import type { Metadata, Viewport } from 'next'
import { Geist, Geist_Mono } from 'next/font/google'
import { Analytics } from '@vercel/analytics/next'
import './globals.css'

const _geist = Geist({ subsets: ["latin"] });
const _geistMono = Geist_Mono({ subsets: ["latin"] });

export const metadata: Metadata = {
  title: 'CrossFit by Daniel | Online Fitness Coaching & Training Programs',
  description: 'Transform your body with certified personal trainer Daniel Cross. Structured training programs for fat loss, muscle building, and sustainable fitness results. 300+ clients coached.',
  keywords: ['online fitness coach', 'personal trainer', 'fat loss program', 'muscle building', 'fitness coaching Sofia', 'CrossFit training'],
  authors: [{ name: 'Daniel Cross' }],
  openGraph: {
    title: 'CrossFit by Daniel | Online Fitness Coaching',
    description: 'Build strength, lose fat, stay consistent with structured training programs.',
    type: 'website',
    locale: 'en_US',
    siteName: 'CrossFit by Daniel',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'CrossFit by Daniel',
    description: 'Online fitness coaching and structured training programs.',
  },
  robots: 'index, follow',
  icons: {
    icon: [
      {
        url: '/icon-light-32x32.png',
        media: '(prefers-color-scheme: light)',
      },
      {
        url: '/icon-dark-32x32.png',
        media: '(prefers-color-scheme: dark)',
      },
      {
        url: '/icon.svg',
        type: 'image/svg+xml',
      },
    ],
    apple: '/apple-icon.png',
  },
}

export const viewport: Viewport = {
  themeColor: '#16181d',
  width: 'device-width',
  initialScale: 1,
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="en">
      <body className="font-sans antialiased min-h-screen">
        {children}
        <Analytics />
      </body>
    </html>
  )
}
