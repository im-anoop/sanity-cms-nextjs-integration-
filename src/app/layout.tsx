import type {Metadata, Viewport} from 'next'
import '@fontsource-variable/source-serif-4'
import './globals.css'

export const metadata: Metadata = {
  title: 'Quotebook',
  description: 'A collection of quotes and books to read.',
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