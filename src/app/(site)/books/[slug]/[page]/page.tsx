import {notFound} from 'next/navigation'
import {PortableText} from '@portabletext/react'
import {client} from '@/sanity/lib/client'
import Pager from '@/components/Pager'

export default async function BookReader({params}: {params: Promise<{slug: string; page: string}>}) {
  const {slug, page} = await params
  const n = parseInt(page)
  if (!n || n < 1) notFound()

  const book = await client.fetch(
    `*[_type == "book" && slug.current == $slug][0]{title, author, "total": count(pages), "current": pages[$i]}`,
    {slug, i: n - 1},
    {next: {revalidate: 60}},
  )
  if (!book || !book.current) notFound()

  return (
    <article>
      <div className="eyebrow">{book.title}{book.author ? ` · ${book.author}` : ''}</div>
      {book.current.heading && <h1 className="page-title" style={{marginTop: '0.75rem'}}>{book.current.heading}</h1>}
      <div className="prose"><PortableText value={book.current.body ?? []} /></div>
      <Pager
        prev={n > 1 ? `/books/${slug}/${n - 1}` : null}
        next={n < book.total ? `/books/${slug}/${n + 1}` : null}
        prevLabel="Previous page"
        nextLabel="Next page"
        mid={`${n} / ${book.total}`}
      />
    </article>
  )
}