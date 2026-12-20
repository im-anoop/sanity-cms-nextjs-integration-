import type {Metadata} from 'next'
import {notFound} from 'next/navigation'
import {PortableText} from '@portabletext/react'
import {client} from '@/sanity/lib/client'
import Pager from '@/components/Pager'

export async function generateMetadata({
  params,
}: {
  params: Promise<{slug: string; page: string}>
}): Promise<Metadata> {
  const {slug, page} = await params
  const n = parseInt(page) || 1
  const b = await client.fetch(
    `*[_type == "book" && slug.current == $slug][0]{title, author, "heading": pages[$i].heading}`,
    {slug, i: n - 1},
  )
  if (!b) return {title: 'Not found', robots: {index: false}}

  return {
    title: b.heading ? `${b.heading} — ${b.title}` : `${b.title}, page ${n}`,
    description: `Read ${b.title}${b.author ? ` by ${b.author}` : ''}, page ${n}.`,
    alternates: {canonical: `/books/${slug}/${n}`},
  }
}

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
      <div className="eyebrow">
        {book.title}
        {book.author ? ` · ${book.author}` : ''}
      </div>
      {book.current.heading && (
        <h1 className="page-title" style={{marginTop: '0.75rem'}}>
          {book.current.heading}
        </h1>
      )}
      <div className="prose">
        <PortableText value={book.current.body ?? []} />
      </div>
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