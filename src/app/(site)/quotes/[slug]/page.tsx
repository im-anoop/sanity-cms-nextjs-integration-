import {notFound} from 'next/navigation'
import {PortableText} from '@portabletext/react'
import {client} from '@/sanity/lib/client'
import Pager from '@/components/Pager'

export default async function QuotePage({params}: {params: Promise<{slug: string}>}) {
  const {slug} = await params
  const q = await client.fetch(
    `*[_type == "quote" && slug.current == $slug][0]{
      text, author, fullReading,
      "newer": *[_type == "quote" && publishedAt > ^.publishedAt] | order(publishedAt asc)[0].slug.current,
      "older": *[_type == "quote" && publishedAt < ^.publishedAt] | order(publishedAt desc)[0].slug.current
    }`,
    {slug},
    {next: {revalidate: 60}},
  )
  if (!q) notFound()

  return (
    <article>
      <div className="eyebrow">{q.author ?? 'Note'}</div>
      <blockquote className="read-quote" style={{margin: '1rem 0'}}>{q.text}</blockquote>
      {q.fullReading && <div className="prose"><PortableText value={q.fullReading} /></div>}
      <Pager
        prev={q.newer ? `/quotes/${q.newer}` : null}
        next={q.older ? `/quotes/${q.older}` : null}
        prevLabel="Newer"
        nextLabel="Older"
      />
    </article>
  )
}