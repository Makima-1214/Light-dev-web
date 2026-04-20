import type { Metadata } from 'next'
import { Geist, Geist_Mono } from 'next/font/google'
import { Analytics } from '@vercel/analytics/next'
import { CustomCursor } from '@/components/ui/custom-cursor'
import './globals.css'

const _geist = Geist({ subsets: ["latin"] });
const _geistMono = Geist_Mono({ subsets: ["latin"] });

export const metadata: Metadata = {
  title: {
    default: 'Lighten | Minimalist UI Component Library',
    template: '%s | Lighten'
  },
  description: 'A complete collection of high-quality, minimalist UI components built with Next.js, Tailwind CSS, and shadcn/ui. Designed for developers who value aesthetics and speed.',
  keywords: ['nextjs', 'react', 'tailwind css', 'shadcn ui', 'component library', 'ui components', 'web development', 'minimalist design'],
  authors: [{ name: 'Lighten Team' }],
  creator: 'Lighten',
  openGraph: {
    type: 'website',
    locale: 'en_US',
    url: 'https://lighten.vercel.app',
    title: 'Lighten | Minimalist UI Component Library',
    description: 'A complete collection of ready-to-use UI components built with Next.js, Tailwind CSS, and shadcn/ui.',
    siteName: 'Lighten',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Lighten | Minimalist UI Component Library',
    description: 'Ready-to-use UI components built with Next.js, Tailwind CSS, and shadcn/ui.',
    creator: '@lighten',
  },
  icons: {
    icon: [
      {
        url: '/icon.svg',
        type: 'image/svg+xml',
      },
      {
        url: '/icon-light-32x32.png',
        media: '(prefers-color-scheme: light)',
      },
      {
        url: '/icon-dark-32x32.png',
        media: '(prefers-color-scheme: dark)',
      },
    ],
    shortcut: '/icon.svg',
    apple: '/apple-icon.png',
  },
  manifest: '/site.webmanifest',
}

import { ThemeProvider } from '@/components/theme-provider'
import { Toaster } from '@/components/ui/sonner'

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="en" suppressHydrationWarning style={{ backgroundColor: '#0a0a0a' }}>
      <body className="font-sans antialiased" suppressHydrationWarning>
        <ThemeProvider
          attribute="class"
          defaultTheme="dark"
          enableSystem={false}
          disableTransitionOnChange
          themes={['light', 'dark', 'night']}
        >
          {children}
          <Toaster position="bottom-right" />
          {process.env.NODE_ENV === 'production' && <Analytics />}
        </ThemeProvider>
      </body>
    </html>
  )
}
