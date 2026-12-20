import type {MetadataRoute} from 'next'
import {client} from '@/sanity/lib/client'
import {SITE_URL} from '@/lib/site'

export const revalidate = 3600

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const {quotes, books} = await client.fetch(`{
    "quotes": *[_type == "quote" && defined(slug.current)]{"slug": slug.current, _updatedAt},
    "books": *[_type == "book" && defined(slug.current)]{"slug": slug.current, _updatedAt, "pages": count(pages)}
  }`)

  const bookPages = books.flatMap((b: any) =>
    Array.from({length: b.pages ?? 0}, (_, i) => ({
      url: `${SITE_URL}/books/${b.slug}/${i + 1}`,
      lastModified: new Date(b._updatedAt),
    })),
  )

  return [
    {url: SITE_URL, lastModified: new Date()},
    {url: `${SITE_URL}/books`, lastModified: new Date()},
    ...quotes.map((q: any) => ({url: `${SITE_URL}/quotes/${q.slug}`, lastModified: new Date(q._updatedAt)})),
    ...books.map((b: any) => ({url: `${SITE_URL}/books/${b.slug}/1`, lastModified: new Date(b._updatedAt)})),
    ...bookPages,
  ]
}