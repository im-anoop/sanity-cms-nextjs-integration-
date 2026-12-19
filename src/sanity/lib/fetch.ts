import { cacheLife, cacheTag } from 'next/cache'
import { client } from './client'
import { QUOTES_QUERY, type QuoteItem } from './queries'

export async function getQuotes(): Promise<QuoteItem[]> {
  'use cache'
  cacheLife('minutes')
  cacheTag('quotes')

  return client.fetch<QuoteItem[]>(QUOTES_QUERY)
}