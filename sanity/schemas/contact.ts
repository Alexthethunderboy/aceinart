import { defineField, defineType } from 'sanity'

export default defineType({
  name: 'contact',
  title: 'Contact and links',
  type: 'document',
  fields: [
    defineField({
      name: 'email',
      title: 'Email for people who want something made',
      type: 'string',
      description: 'Everyone can see this. It adds an "Email it to Ace" button to the Ask page.',
      validation: (Rule) => Rule.email(),
    }),
    defineField({
      name: 'links',
      title: 'Where else to find you',
      type: 'array',
      description: 'These show at the bottom of every page.',
      validation: (Rule) => Rule.max(6),
      of: [
        {
          type: 'object',
          name: 'link',
          fields: [
            defineField({ name: 'label', title: 'Name', type: 'string', description: 'For example: Instagram.', validation: (Rule) => Rule.required().max(30) }),
            defineField({ name: 'url', title: 'Link', type: 'url', validation: (Rule) => Rule.required().uri({ scheme: ['https'] }) }),
          ],
          preview: { select: { title: 'label', subtitle: 'url' } },
        },
      ],
    }),
  ],
  preview: { prepare: () => ({ title: 'Contact and links' }) },
})
