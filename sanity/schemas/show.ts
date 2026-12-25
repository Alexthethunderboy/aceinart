import { defineField, defineType } from 'sanity'

export default defineType({
  name: 'show',
  title: 'Show',
  type: 'document',
  fields: [
    defineField({
      name: 'title',
      title: 'Name of the show',
      type: 'string',
      validation: (Rule) => Rule.required().max(80),
    }),
    defineField({
      name: 'place',
      title: 'Where',
      type: 'string',
      description: 'The gallery or venue, and the city.',
      validation: (Rule) => Rule.required().max(120),
    }),
    defineField({ name: 'starts', title: 'First day', type: 'date', validation: (Rule) => Rule.required() }),
    defineField({
      name: 'ends',
      title: 'Last day',
      type: 'date',
      description: 'Leave empty for a one-day show. The site moves it to past shows by itself.',
      validation: (Rule) => Rule.min(Rule.valueOfField('starts')).error('The last day comes before the first.'),
    }),
    defineField({
      name: 'link',
      title: 'Link',
      type: 'url',
      description: 'Tickets or the venue page. Optional.',
      validation: (Rule) => Rule.uri({ scheme: ['https'] }),
    }),
    defineField({ name: 'note', title: 'Anything else', type: 'text', rows: 3, validation: (Rule) => Rule.max(400) }),
  ],
  orderings: [{ title: 'Newest first', name: 'newest', by: [{ field: 'starts', direction: 'desc' }] }],
  preview: { select: { title: 'title', subtitle: 'place' } },
})
