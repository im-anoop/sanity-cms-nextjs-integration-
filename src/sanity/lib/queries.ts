import { defineQuery } from 'next-sanity'

export const QUOTES_QUERY = defineQuery(`
  *[_type == "quote"] | order(publishedAt desc) {
    _id, text, page, note, tags,
    "book": book->{ title, author }
  }
`)