/**
 * Project Schema
 * Represents a portfolio project with metadata and references
 */

export default {
  name: 'project',
  title: 'Projects',
  type: 'document',
  fields: [
    {
      name: 'title',
      title: 'Project Title',
      type: 'string',
      description: 'Maximum 100 characters',
      validation: (Rule: any) => Rule.required().max(100),
    },
    {
      name: 'slug',
      title: 'Slug',
      type: 'slug',
      description: 'URL-friendly identifier (auto-generated from title)',
      options: {
        source: 'title',
        maxLength: 96,
      },
      validation: (Rule: any) => Rule.required(),
    },
    {
      name: 'thumbnail',
      title: 'Thumbnail Image',
      type: 'image',
      description: 'Recommended size: 1200x630 (1.91:1 aspect ratio)',
      options: {
        hotspot: true,
      },
      fields: [
        {
          name: 'alt',
          title: 'Alternative Text',
          type: 'string',
          description: 'Important for accessibility and SEO',
        },
      ],
      validation: (Rule: any) => Rule.required(),
    },
    {
      name: 'shortDescription',
      title: 'Short Description',
      type: 'text',
      rows: 3,
      description: 'Brief description (maximum 200 characters)',
      validation: (Rule: any) => Rule.required().max(200),
    },
    {
      name: 'caseStudy',
      title: 'Case Study',
      type: 'reference',
      to: [{ type: 'caseStudy' }],
      description: 'Link to detailed case study content',
      validation: (Rule: any) => Rule.required(),
    },
    {
      name: 'aiContext',
      title: 'AI Context',
      type: 'reference',
      to: [{ type: 'aiContext' }],
      description: 'Context for AI Personality responses',
      validation: (Rule: any) => Rule.required(),
    },
    {
      name: 'featured',
      title: 'Featured in Carousel',
      type: 'boolean',
      description: 'Show this project in the homepage carousel',
      initialValue: true,
    },
    {
      name: 'order',
      title: 'Display Order',
      type: 'number',
      description: 'Lower numbers appear first in carousel',
      initialValue: 0,
      validation: (Rule: any) => Rule.min(0),
    },
    {
      name: 'tags',
      title: 'Technology Tags',
      type: 'array',
      of: [{ type: 'string' }],
      options: {
        layout: 'tags',
      },
      description: 'Technologies used in this project',
    },
  ],
  preview: {
    select: {
      title: 'title',
      media: 'thumbnail',
      subtitle: 'shortDescription',
    },
  },
};
