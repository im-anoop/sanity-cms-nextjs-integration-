import { cacheLife, cacheTag } from 'next/cache'
import { client } from './client'
import {
  QUOTES_QUERY,
  SETTINGS_QUERY,
  type QuoteItem,
  type SiteSettings,
} from './queries'

export async function getQuotes(): Promise<QuoteItem[]> {
  'use cache'
  cacheLife('minutes')
  cacheTag('quotes')

  return client.fetch<QuoteItem[]>(QUOTES_QUERY)
}

export async function getSiteSettings(): Promise<SiteSettings> {
  'use cache'
  cacheLife('minutes')
  cacheTag('quotes') // same tag, so your existing webhook refreshes it too

  return client.fetch<SiteSettings>(SETTINGS_QUERY)
}