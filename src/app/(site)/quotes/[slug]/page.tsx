import type {Metadata} from 'next'
import {notFound} from 'next/navigation'
import {PortableText} from '@portabletext/react'
import {client} from '@/sanity/lib/client'
import Pager from '@/components/Pager'
import {SITE_NAME, SITE_URL} from '@/lib/site'

const clip = (s: string, n: number) => (s.length > n ? s.slice(0, n - 1).trimEnd() + '…' : s)

export async function generateMetadata({
  params,
}: {
  params: Promise<{slug: string}>
}): Promise<Metadata> {
  const {slug} = await params
  const q = await client.fetch(`*[_type == "quote" && slug.current == $slug][0]{text, author}`, {slug})
  if (!q) return {title: 'Not found', robots: {index: false}}

  const title = clip(q.text, 60)
  const description = clip(q.author ? `${q.text} — ${q.author}` : q.text, 155)
  return {
    title,
    description,
    alternates: {canonical: `/quotes/${slug}`},
    openGraph: {type: 'article', title, description, url: `/quotes/${slug}`},
  }
}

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

  const jsonLd = {
    '@context': 'https://schema.org',
    '@type': 'Quotation',
    text: q.text,
    ...(q.author ? {creator: {'@type': 'Person', name: q.author}} : {}),
    url: `${SITE_URL}/quotes/${slug}`,
    isPartOf: {'@type': 'WebSite', name: SITE_NAME, url: SITE_URL},
  }

  return (
    <article>
      <div className="eyebrow">{q.author ?? 'Quote'}</div>
      <h1 className="read-quote">{q.text}</h1>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{__html: JSON.stringify(jsonLd).replace(/</g, '\\u003c')}}
      />
      {q.fullReading && (
        <div className="prose">
          <PortableText value={q.fullReading} />
        </div>
      )}
      <Pager
        prev={q.newer ? `/quotes/${q.newer}` : null}
        next={q.older ? `/quotes/${q.older}` : null}
        prevLabel="Newer"
        nextLabel="Older"
      />
    </article>
  )
}