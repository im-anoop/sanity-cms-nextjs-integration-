import { getQuotes } from '@/sanity/lib/fetch'

export default async function Home() {
  const quotes = await getQuotes()

  return (
    <div className="space-y-12">
      {quotes.map((q) => (
        <figure key={q._id} className="border-l-2 border-royal pl-6">
          <blockquote className="font-serif text-2xl leading-relaxed">
            <span className="text-eggplant">&ldquo;</span>{q.text}<span className="text-eggplant">&rdquo;</span>
          </blockquote>
          <figcaption className="mt-3 text-sm text-slate-600">
            <span className="font-medium text-royal">{q.book?.title}</span>
            {' · '}{q.book?.author}{q.page ? ` · p. ${q.page}` : ''}
          </figcaption>
          {q.note && <p className="mt-3 text-sm italic text-slate-500">{q.note}</p>}
        </figure>
      ))}
    </div>
  )
}