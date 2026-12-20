import type {Metadata, Viewport} from 'next'
import '@fontsource-variable/source-serif-4'
import './globals.css'
import {SITE_NAME, SITE_DESCRIPTION, SITE_URL} from '@/lib/site'

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {default: `${SITE_NAME} — Notes & Quotes`, template: `%s | ${SITE_NAME}`},
  description: SITE_DESCRIPTION,
  alternates: {canonical: '/'},
  openGraph: {type: 'website', siteName: SITE_NAME, title: SITE_NAME, description: SITE_DESCRIPTION, url: '/'},
  twitter: {card: 'summary_large_image', title: SITE_NAME, description: SITE_DESCRIPTION},
}

export const viewport: Viewport = {
  width: 'device-width',
  initialScale: 1,
  viewportFit: 'cover',
  themeColor: '#EFFAFD',
}

export default function RootLayout({children}: {children: React.ReactNode}) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  )
}