import {defineField, defineType} from 'sanity'

export default defineType({
  name: 'estate_project',
  title: 'Estate Project',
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
      name: 'location',
      title: 'Location',
      type: 'string',
      description: 'e.g., Independence Layout, Enugu',
    }),
    defineField({
      name: 'projectType',
      title: 'Project Type',
      type: 'string',
      initialValue: 'Landed Property',
      options: {
        list: [
          {title: 'Landed Property', value: 'Landed Property'},
          {title: 'Residential', value: 'Residential'},
          {title: 'Commercial', value: 'Commercial'},
        ],
      },
    }),
    defineField({
      name: 'priceRagne',
      title: 'Price Range',
      type: 'string',
    }),
    defineField({
      name: 'heroImage',
      title: 'Hero Image',
      type: 'image',
      options: {
        hotspot: true,
      },
    }),
    defineField({
      name: 'description',
      title: 'Description',
      type: 'blockContent',
    }),
    defineField({
      name: 'agent',
      title: 'Responsible Agent',
      type: 'object',
      fields: [
        defineField({name: 'phone', title: 'Phone Number', type: 'string'}),
        defineField({name: 'email', title: 'Email Address', type: 'string'}),
      ],
    }),
    defineField({
      name: 'gallery',
      title: 'Project Gallery',
      type: 'array',
      of: [{type: 'image', options: {hotspot: true}}],
    }),
    defineField({
      name: 'videos',
      title: 'Videos',
      type: 'array',
      of: [
        {
          type: 'object',
          fields: [
            {name: 'label', title: 'Label', type: 'string'},
            {name: 'url', title: 'Video URL', type: 'url'},
          ],
        },
      ],
    }),
    defineField({
      name: 'floorPlans',
      title: 'Floor Plans',
      type: 'array',
      of: [{type: 'image', options: {hotspot: true}}],
    }),
    defineField({
      name: 'mapLocation',
      title: 'Map Location',
      type: 'string',
      description: 'Embed URL or Coordinates for the map',
    }),
  ],

  preview: {
    select: {
      title: 'title',
      location: 'location',
      media: 'heroImage',
    },
    prepare(selection) {
      const {location} = selection
      return {...selection, subtitle: location}
    },
  },
})
