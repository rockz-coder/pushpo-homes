import type { Metadata } from 'next'

import { cn } from '@/utilities/ui'
import { GeistMono } from 'geist/font/mono'
import { GeistSans } from 'geist/font/sans'
import { Gabarito, Hind_Siliguri, Manrope, Mona_Sans, Playfair_Display } from 'next/font/google'
import React from 'react'

import { AdminBar } from '@/components/AdminBar'
import { Footer } from '@/Footer/Component'
import { Header } from '@/Header/Component'
import { Providers } from '@/providers'
import { InitTheme } from '@/providers/Theme/InitTheme'
import { mergeOpenGraph } from '@/utilities/mergeOpenGraph'
import { draftMode } from 'next/headers'

import './globals.css'
import './home-lift.css' // Pushpo: home design "Ride the lift"
import './home-skyline.css' // Pushpo: home design "Skyline, day and night"
import { getServerSideURL } from '@/utilities/getURL'

// Pushpo fonts (Phase 2): Playfair Display headings (matches "The Art of Living"), Manrope text.
const playfair = Playfair_Display({
  subsets: ['latin'],
  weight: ['500', '600'],
  style: ['normal', 'italic'],
  variable: '--font-playfair',
  display: 'swap',
})
const manrope = Manrope({
  subsets: ['latin'],
  weight: 'variable',
  variable: '--font-manrope',
  display: 'swap',
})
// Headings of the home design "Ride the lift"
const gabarito = Gabarito({
  subsets: ['latin'],
  weight: 'variable',
  variable: '--font-gabarito',
  display: 'swap',
  preload: false,
})
// Home design "Skyline, day and night": one family, wide for headings, normal for text
const mona = Mona_Sans({
  subsets: ['latin'],
  weight: 'variable',
  axes: ['wdth'],
  variable: '--font-mona',
  display: 'swap',
  preload: false,
})
const hind = Hind_Siliguri({
  subsets: ['bengali', 'latin'],
  weight: ['400', '600'],
  variable: '--font-hind',
  display: 'swap',
})

export default async function RootLayout({ children }: { children: React.ReactNode }) {
  const { isEnabled } = await draftMode()

  return (
    <html
      className={cn(
        GeistSans.variable,
        GeistMono.variable,
        playfair.variable,
        manrope.variable,
        hind.variable,
        gabarito.variable,
        mona.variable,
      )}
      lang="en"
      suppressHydrationWarning
    >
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

          <Header />
          {children}
          <Footer />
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
