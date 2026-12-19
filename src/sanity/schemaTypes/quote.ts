import { defineField, defineType } from 'sanity'

export const quote = defineType({
  name: 'quote',
  title: 'Quote',
  type: 'document',
  fields: [
    defineField({ name: 'text', type: 'text', rows: 4, validation: (r) => r.required() }),
    defineField({ name: 'book', type: 'reference', to: [{ type: 'book' }], validation: (r) => r.required() }),
    defineField({ name: 'page', type: 'number' }),
    defineField({ name: 'note', title: 'My thoughts', type: 'text', rows: 3 }),
    defineField({ name: 'tags', type: 'array', of: [{ type: 'string' }], options: { layout: 'tags' } }),
    defineField({ name: 'publishedAt', type: 'datetime', initialValue: () => new Date().toISOString() }),
  ],
  orderings: [{ title: 'Newest', name: 'new', by: [{ field: 'publishedAt', direction: 'desc' }] }],
  preview: { select: { title: 'text', subtitle: 'book.title' } },
})