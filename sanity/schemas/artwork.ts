import { defineField, defineType } from 'sanity'
import { availabilities, rooms, seriesNames } from '../../lib/options'

export default defineType({
  name: 'artwork',
  title: 'Work',
  type: 'document',
  groups: [
    { name: 'work', title: 'The work', default: true },
    { name: 'label', title: 'The label' },
    { name: 'showing', title: 'Showing it' },
  ],
  initialValue: { onSite: true, room: 'black' },
  fields: [
    defineField({
      name: 'image',
      title: 'Picture',
      type: 'image',
      group: 'work',
      description: 'The biggest, sharpest version you have: JPG, PNG or WebP. Nothing gets cropped on its own page.',
      options: { accept: 'image/jpeg,image/png,image/webp' },
      validation: (Rule) => Rule.required().assetRequired(),
      fields: [
        defineField({
          name: 'alt',
          title: "Describe it for someone who can't see it",
          type: 'string',
          description: 'One or two plain sentences: what is there, what it is doing, the colours.',
          validation: (Rule) => Rule.required().max(300),
        }),
      ],
    }),
    defineField({
      name: 'title',
      title: 'Title',
      type: 'string',
      group: 'work',
      validation: (Rule) => Rule.required().max(60),
    }),
    defineField({
      name: 'slug',
      title: 'Web address',
      type: 'slug',
      group: 'work',
      description: 'Press Generate once. Changing it later breaks links people already shared.',
      options: { source: 'title', maxLength: 80 },
      validation: (Rule) =>
        Rule.required().custom((slug) =>
          !slug?.current || /^[a-z0-9]+(-[a-z0-9]+)*$/.test(slug.current)
            ? true
            : 'Use small letters, numbers and single dashes only.',
        ),
    }),
    defineField({
      name: 'series',
      title: 'Where it belongs',
      type: 'string',
      group: 'work',
      options: { list: [...seriesNames], layout: 'radio' },
      validation: (Rule) => Rule.required(),
    }),
    defineField({
      name: 'medium',
      title: 'Made with',
      type: 'string',
      group: 'label',
      description: 'For example: Pen on ruled paper, or Digital edit of a photograph.',
      validation: (Rule) => Rule.required().max(80),
    }),
    defineField({
      name: 'size',
      title: 'Size',
      type: 'string',
      group: 'label',
      description: 'Width × height, for example 21 × 29.7 cm. Leave empty if you have not measured it.',
      validation: (Rule) => Rule.max(60),
    }),
    defineField({
      name: 'year',
      title: 'Year',
      type: 'string',
      group: 'label',
      description: 'Leave empty if you are not sure. The label skips it.',
      validation: (Rule) => Rule.regex(/^\d{4}$/, { name: 'four-digit year' }),
    }),
    defineField({
      name: 'note',
      title: 'Say something about it',
      type: 'text',
      rows: 3,
      group: 'label',
      description: 'Optional. In your own words.',
      validation: (Rule) => Rule.max(500),
    }),
    defineField({
      name: 'availability',
      title: 'Can someone have it?',
      type: 'string',
      group: 'label',
      description: 'Leave empty to say nothing.',
      options: { list: [...availabilities], layout: 'radio' },
    }),
    defineField({
      name: 'rights',
      title: 'Is everything in it yours to show?',
      type: 'string',
      group: 'showing',
      description: 'Think about photos someone else took, logos, characters, and the person in the picture.',
      options: {
        list: [
          { title: 'Yes, all of it is mine', value: 'mine' },
          { title: 'Part of it is someone else’s, and they said yes', value: 'cleared' },
          { title: 'Not sure yet (keeps it off the site)', value: 'unsure' },
        ],
        layout: 'radio',
      },
      validation: (Rule) => Rule.required(),
    }),
    defineField({
      name: 'onSite',
      title: 'Show it on the site',
      type: 'boolean',
      group: 'showing',
      description: 'Off takes it off the site. Anything published here can still be found by someone technical, so keep secrets out.',
    }),
    defineField({
      name: 'room',
      title: 'Colour of its page',
      type: 'string',
      group: 'showing',
      options: {
        list: Object.keys(rooms).map((value) => ({ value, title: value[0].toUpperCase() + value.slice(1) })),
        layout: 'radio',
        direction: 'horizontal',
      },
      validation: (Rule) => Rule.required(),
    }),
  ],
  orderings: [{ title: 'Newest first', name: 'newest', by: [{ field: '_createdAt', direction: 'desc' }] }],
  preview: {
    select: { title: 'title', media: 'image', series: 'series', onSite: 'onSite', rights: 'rights' },
    prepare: ({ title, media, series, onSite, rights }) => ({
      title,
      media,
      subtitle: rights === 'unsure' ? 'Off the site: rights not sure' : onSite === false ? 'Off the site' : series,
    }),
  },
})
