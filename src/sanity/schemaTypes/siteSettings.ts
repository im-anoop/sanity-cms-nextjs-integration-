import { defineField, defineType } from 'sanity'

export const siteSettings = defineType({
  name: 'siteSettings',
  title: 'Site settings',
  type: 'document',
  fields: [
    defineField({ name: 'title', title: 'Site title', type: 'string', validation: (r) => r.required() }),
    defineField({ name: 'tagline', type: 'string' }),
  ],
})