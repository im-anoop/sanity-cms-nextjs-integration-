import {defineField, defineType} from 'sanity'

export const siteSettings = defineType({
  name: 'siteSettings',
  title: 'Site settings',
  type: 'document',
  fields: [
    defineField({name: 'title', type: 'string', initialValue: 'Quotebook'}),
    defineField({name: 'tagline', type: 'string'}),
    defineField({name: 'footerText', type: 'string'}),
  ],
})