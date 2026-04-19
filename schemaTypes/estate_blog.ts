import {defineField, defineType} from 'sanity'

export default defineType({
  name: 'estate_blog',
  title: 'Estate Blog',
  type: 'document',
  fields: [
    defineField({
      name: 'title',
      title: 'Title',
      type: 'string',
    }),
    defineField({
      name: 'slug',
      title: 'Slug',
      type: 'slug',
      options: {
        source: 'title',
        maxLength: 96,
      },
    }),
    defineField({
      name: 'category',
      title: 'Category',
      type: 'string',
      options: {
        list: [
          {title: 'Land Sales', value: 'Land Sales'},
          {title: 'Investment', value: 'Investment'},
          {title: 'Consultancy', value: 'Consultancy'},
          {title: 'Property Sales', value: 'Property Sales'},
        ],
      },
    }),
    defineField({
      name: 'date',
      title: 'Date',
      type: 'string',
      description: 'Format: Month Day, Year (e.g., April 10, 2026)',
    }),
    defineField({
      name: 'readTime',
      title: 'Read Time',
      type: 'string',
    }),
    defineField({
      name: 'image',
      title: 'Main Image',
      type: 'image',
      options: {
        hotspot: true,
      },
    }),
    defineField({
      name: 'excerpt',
      title: 'Excerpt',
      type: 'text',
      rows: 3,
    }),
    defineField({
      name: 'content',
      title: 'Content',
      type: 'blockContent',
    }),
  ],

  preview: {
    select: {
      title: 'title',
      author: 'category',
      media: 'image',
    },
    prepare(selection) {
      const {author} = selection
      return {...selection, subtitle: author && `Category: ${author}`}
    },
  },
})
