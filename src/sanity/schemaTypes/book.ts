import {defineField, defineType} from 'sanity'

export const book = defineType({
  name: 'book',
  title: 'Book',
  type: 'document',
  fields: [
    defineField({name: 'title', type: 'string', validation: (r) => r.required()}),
    defineField({name: 'author', type: 'string'}),
    defineField({name: 'slug', type: 'slug', options: {source: 'title'}, validation: (r) => r.required()}),
    defineField({
      name: 'pages',
      type: 'array',
      of: [{
        type: 'object',
        name: 'bookPage',
        fields: [
          {name: 'heading', type: 'string'},
          {name: 'body', type: 'array', of: [{type: 'block'}]},
        ],
        preview: {select: {title: 'heading'}},
      }],
    }),
  ],
})