import {defineField, defineType} from 'sanity'

export const quote = defineType({
  name: 'quote',
  title: 'Quote',
  type: 'document',
  fields: [
    defineField({name: 'text', type: 'text', rows: 4, validation: (r) => r.required()}),
    defineField({name: 'author', type: 'string'}),
    defineField({name: 'slug', type: 'slug', options: {source: 'text', maxLength: 60}, validation: (r) => r.required()}),
    defineField({name: 'publishedAt', type: 'datetime', initialValue: () => new Date().toISOString(), validation: (r) => r.required()}),
    defineField({name: 'fullReading', title: 'Full reading', type: 'array', of: [{type: 'block'}]}),
  ],
  preview: {select: {title: 'text', subtitle: 'author'}},
})