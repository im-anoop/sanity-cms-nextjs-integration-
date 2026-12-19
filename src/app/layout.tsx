import { Inter, Lora } from 'next/font/google'
import './globals.css'
import type { Metadata } from 'next'
import { getSiteSettings } from '@/sanity/lib/fetch'

const inter = Inter({ subsets: ['latin'], variable: '--font-inter' })
const lora = Lora({ subsets: ['latin'], variable: '--font-lora' })
export async function generateMetadata(): Promise<Metadata> {
  const settings = await getSiteSettings()

  return {
    title: settings?.title ?? 'Anoop',
    description: settings?.tagline ?? 'Quotes from the books I read.',
  }
}
export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${inter.variable} ${lora.variable}`}>
      <body className="font-sans antialiased">{children}</body>
    </html>
  )
}