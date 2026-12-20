import type {Metadata} from 'next'
import Link from 'next/link'
import {client} from '@/sanity/lib/client'

export const metadata: Metadata = {
  title: 'Books',
  description: 'Read books page by page.',
  alternates: {canonical: '/books'},
}

export default async function Books() {
  const books = await client.fetch(
    `*[_type == "book"] | order(title asc){_id, title, author, "slug": slug.current, "count": count(pages)}`,
    {},
    {next: {revalidate: 60}},
  )
  return (
    <>
      <h1 className="page-title">Books</h1>
      <ol className="index">
        {books.map((b: any, i: number) => (
          <li key={b._id}>
            <Link href={`/books/${b.slug}`}>
              <span className="num">{String(i + 1).padStart(2, '0')}</span>
              <span>
                <span className="q">{b.title}</span>
                <div className="by">{[b.author, `${b.count ?? 0} pages`].filter(Boolean).join(' · ')}</div>
              </span>
            </Link>
          </li>
        ))}
      </ol>
    </>
  )
}