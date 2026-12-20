import type {Metadata} from 'next'
import Link from 'next/link'
import {client} from '@/sanity/lib/client'
import Pager from '@/components/Pager'

const PAGE_SIZE = 5

export async function generateMetadata({
  searchParams,
}: {
  searchParams: Promise<{page?: string}>
}): Promise<Metadata> {
  const {page} = await searchParams
  const n = Math.max(1, parseInt(page ?? '1') || 1)
  return {
    title: n > 1 ? `Anoop Kumar — Page ${n}` : 'Silence of Words – A World of Thoughts and Emotions',
    description: 'Explore Silence of Words, a collection of inspiring quotes, deep thoughts, meaningful words, life lessons, and emotional reflections that speak to the heart and soul by Anoop Kumar.',
    alternates: {canonical: n > 1 ? `/?page=${n}` : '/'},
  }
}

export default async function Home({searchParams}: {searchParams: Promise<{page?: string}>}) {
  const {page} = await searchParams
  const current = Math.max(1, parseInt(page ?? '1') || 1)
  const start = (current - 1) * PAGE_SIZE

  const {quotes, total} = await client.fetch(
    `{
      "quotes": *[_type == "quote"] | order(publishedAt desc)[$start...$end]{_id, text, author, "slug": slug.current},
      "total": count(*[_type == "quote"])
    }`,
    {start, end: start + PAGE_SIZE},
    {next: {revalidate: 60}},
  )
  const pages = Math.max(1, Math.ceil(total / PAGE_SIZE))

  return (
    <>
      <h1 className="page-title">All Pages</h1>
      <ol className="index">
        {quotes.map((q: any, i: number) => (
          <li key={q._id}>
            <Link href={`/quotes/${q.slug}`}>
              <span className="num">{String(start + i + 1).padStart(2, '0')}</span>
              <span>
                <span className="q">{q.text}</span>
                {q.author && <div className="by">— {q.author}</div>}
              </span>
            </Link>
          </li>
        ))}
      </ol>
      <Pager
        prev={current > 1 ? `/?page=${current - 1}` : null}
        next={current < pages ? `/?page=${current + 1}` : null}
        mid={`${current} / ${pages}`}
      />
    </>
  )
}