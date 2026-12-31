/**
 * Testimonial Schema
 * Client or colleague endorsements with attribution
 */

import { Image } from '../../src/types/portfolio';

export default {
  name: 'testimonial',
  title: 'Testimonials',
  type: 'document',
  fields: [
    {
      name: 'quote',
      title: 'Quote',
      type: 'text',
      rows: 4,
      description: 'The testimonial text (max 500 characters)',
      validation: (Rule: any) => Rule.required().max(500),
    },
    {
      name: 'authorName',
      title: 'Author Name',
      type: 'string',
      description: 'Full name of the person giving the testimonial',
      validation: (Rule: any) => Rule.required(),
    },
    {
      name: 'authorRole',
      title: 'Author Role',
      type: 'string',
      description: 'Job title of the author',
      validation: (Rule: any) => Rule.required(),
    },
    {
      name: 'authorCompany',
      title: 'Author Company',
      type: 'string',
      description: 'Company or organization of the author',
    },
    {
      name: 'authorAvatar',
      title: 'Author Avatar',
      type: 'image',
      description: 'Photo of the author',
      options: {
        hotspot: true,
      },
      fields: [
        {
          name: 'alt',
          title: 'Alternative Text',
          type: 'string',
        },
      ],
    },
    {
      name: 'project',
      title: 'Related Project',
      type: 'reference',
      to: [{ type: 'project' }],
      description: 'Optionally link this testimonial to a specific project',
    },
    {
      name: 'featured',
      title: 'Featured',
      type: 'boolean',
      description: 'Show on homepage (recommended: 3-5 featured testimonials)',
      initialValue: false,
    },
    {
      name: 'order',
      title: 'Display Order',
      type: 'number',
      description: 'Lower numbers appear first',
      initialValue: 0,
      validation: (Rule: any) => Rule.min(0),
    },
  ],
  preview: {
    select: {
      title: 'quote',
      author: 'authorName',
      role: 'authorRole',
      media: 'authorAvatar',
    },
    prepare(value: any) {
      const { title, author, role, media } = value;
      return {
        title: title ? `"${title.substring(0, 50)}..."` : 'Testimonial',
        subtitle: `${author} - ${role}`,
        media: media,
      };
    },
  },
};
