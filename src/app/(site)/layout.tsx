import { getSiteSettings } from '@/sanity/lib/fetch'

export default async function SiteLayout({ children }: { children: React.ReactNode }) {
  const settings = await getSiteSettings()

  return (
    <div className="mx-auto max-w-2xl px-6">
      <header className="flex items-baseline justify-between py-10">
        <a href="/" className="font-serif text-xl text-eggplant">
          {settings?.title ?? 'Anoop'}
        </a>
        {settings?.tagline && (
          <span className="text-sm text-royal">{settings.tagline}</span>
        )}
      </header>
      <main className="pb-24">{children}</main>
    </div>
  )
}