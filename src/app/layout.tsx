import type {Metadata} from 'next'
import '@fontsource-variable/source-serif-4'
import './globals.css'

export const metadata: Metadata = {title: 'Quotebook', description: 'A collection of quotes and books to read.'}

export default function RootLayout({children}: {children: React.ReactNode}) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  )
}