import type { Metadata } from 'next'

import { cn } from '@/utilities/ui'
import { Hind_Siliguri, Mona_Sans } from 'next/font/google'
import React from 'react'

import { AdminBar } from '@/components/AdminBar'
import { Footer } from '@/Footer/Component'
import { Header } from '@/Header/Component'
import { Providers } from '@/providers'
import { InitTheme } from '@/providers/Theme/InitTheme'
import { mergeOpenGraph } from '@/utilities/mergeOpenGraph'
import { draftMode } from 'next/headers'

import './globals.css'
// Pushpo: the design "Skyline, day and night"
import './skyline.css'
import './site-header.css'
import './skyline-pages.css'
import { getServerSideURL } from '@/utilities/getURL'

// Pushpo: one family, wide for headings, normal for text. Hind Siliguri only for Bangla letters.
const mona = Mona_Sans({
  subsets: ['latin'],
  weight: 'variable',
  axes: ['wdth'],
  variable: '--font-mona',
  display: 'swap',
})
const hind = Hind_Siliguri({
  subsets: ['bengali', 'latin'],
  weight: ['400', '600'],
  variable: '--font-hind',
  display: 'swap',
  preload: false,
})

export default async function RootLayout({ children }: { children: React.ReactNode }) {
  const { isEnabled } = await draftMode()

  return (
    <html className={cn(hind.variable, mona.variable)} lang="en" suppressHydrationWarning>
      <head>
        <InitTheme />
        <link href="/favicon.ico" rel="icon" sizes="32x32" />
        <link href="/favicon.svg" rel="icon" type="image/svg+xml" />
      </head>
      <body>
        <Providers>
          <AdminBar
            adminBarProps={{
              preview: isEnabled,
            }}
          />

          <div className="sk">
            <Header />
            {children}
            <Footer />
          </div>
        </Providers>
      </body>
    </html>
  )
}

export const metadata: Metadata = {
  metadataBase: new URL(getServerSideURL()),
  openGraph: mergeOpenGraph(),
  // Goldeneye: the template's "@payloadcms" creator was removed
  twitter: {
    card: 'summary_large_image',
  },
}
