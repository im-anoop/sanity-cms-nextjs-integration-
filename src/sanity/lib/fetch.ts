import { cacheLife, cacheTag } from 'next/cache'
import { client } from './client'
import { QUOTES_QUERY } from './queries'

export async function getQuotes() {
  'use cache'
  cacheLife('minutes')
  cacheTag('quotes')

  return client.fetch(QUOTES_QUERY)
}