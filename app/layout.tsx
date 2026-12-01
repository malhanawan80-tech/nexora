import type { Metadata, Viewport } from 'next'
import { Inter, Space_Grotesk, DM_Sans, JetBrains_Mono } from 'next/font/google'
import { Providers } from './providers'
import { Header } from '@/components/layout/Header'
import { Footer } from '@/components/layout/Footer'
import { Toaster } from '@/components/ui/Toaster'
import './globals.css'

const inter = Inter({
  subsets: ['latin'],
  variable: '--font-body',
  display: 'swap',
})

const spaceGrotesk = Space_Grotesk({
  subsets: ['latin'],
  variable: '--font-display',
  display: 'swap',
})

const dmSans = DM_Sans({
  subsets: ['latin'],
  variable: '--font-body-alt',
  display: 'swap',
})

const jetbrainsMono = JetBrains_Mono({
  subsets: ['latin'],
  variable: '--font-mono',
  display: 'swap',
})

export const metadata: Metadata = {
  title: {
    default: 'NEXORA - Your Ideas. Your Digital Empire.',
    template: '%s | NEXORA',
  },
  description: 'A premium digital marketplace for templates, designs, and tools. Discover, buy, and sell digital products.',
  keywords: ['digital marketplace', 'templates', 'designs', 'tools', 'UI kits', 'creator economy', 'digital products'],
  authors: [{ name: 'NEXORA' }],
  creator: 'NEXORA',
  publisher: 'NEXORA',
  robots: 'index, follow',
  openGraph: {
    type: 'website',
    locale: 'en_US',
    url: 'https://nexora.dev',
    siteName: 'NEXORA',
    title: 'NEXORA - Your Ideas. Your Digital Empire.',
    description: 'A premium digital marketplace for templates, designs, and tools. Discover, buy, and sell digital products.',
    images: [
      {
        url: '/og-image.png',
        width: 1200,
        height: 630,
        alt: 'NEXORA Digital Marketplace',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'NEXORA - Your Ideas. Your Digital Empire.',
    description: 'A premium digital marketplace for templates, designs, and tools.',
    images: ['/og-image.png'],
    creator: '@nexora',
  },
  verification: {
    google: 'google-site-verification-code',
  },
}

export const viewport: Viewport = {
  themeColor: [
    { media: '(prefers-color-scheme: light)', color: '#FAFAFA' },
    { media: '(prefers-color-scheme: dark)', color: '#0A0A0F' },
  ],
  width: 'device-width',
  initialScale: 1,
  maximumScale: 5,
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en" className={`${inter.variable} ${spaceGrotesk.variable} ${dmSans.variable} ${jetbrainsMono.variable}`} suppressHydrationWarning>
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link rel="dns-prefetch" href="https://cdn.jsdelivr.net" />
      </head>
      <body className="min-h-screen bg-nexora-black text-nexora-white antialiased">
        <a href="#main-content" className="skip-link">
          Skip to main content
        </a>
        <Providers>
          <Header />
          <main id="main-content" className="relative z-10 pt-16 lg:pt-20">
            {children}
          </main>
          <Footer />
          <Toaster />
        </Providers>
      </body>
    </html>
  )
}