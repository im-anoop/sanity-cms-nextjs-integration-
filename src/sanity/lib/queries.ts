import { defineQuery } from 'next-sanity'

export const QUOTES_QUERY = defineQuery(`
  *[_type == "quote"] | order(publishedAt desc) {
    _id, text, page, note, tags,
    "book": book->{ title, author }
  }
`)
export type QuoteItem = {
  _id: string
  text: string
  page?: number | null
  note?: string | null
  tags?: string[] | null
  book?: { title: string; author: string } | null
}

export const SETTINGS_QUERY = defineQuery(`
  *[_type == "siteSettings" && _id == "siteSettings"][0]{ title, tagline }
`)

export type SiteSettings = { title?: string | null; tagline?: string | null } | null