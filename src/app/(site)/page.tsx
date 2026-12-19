import Link from 'next/link'
import {client} from '@/sanity/lib/client'
import Pager from '@/components/Pager'

const PAGE_SIZE = 10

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
      <h1 className="page-title">Index</h1>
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