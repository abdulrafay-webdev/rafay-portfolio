/**
 * AI Context Schema
 * Configurable background information for AI Personality responses
 */

export default {
  name: 'aiContext',
  title: 'AI Context',
  type: 'document',
  fields: [
    {
      name: 'businessSummary',
      title: 'Business Summary',
      type: 'text',
      rows: 5,
      description: 'Client-focused overview (max 500 characters)',
      validation: (Rule: any) => Rule.required().max(500),
    },
    {
      name: 'technicalSummary',
      title: 'Technical Summary',
      type: 'text',
      rows: 5,
      description: 'Engineering-focused details (max 500 characters)',
      validation: (Rule: any) => Rule.required().max(500),
    },
    {
      name: 'yearsExperience',
      title: 'Years of Experience',
      type: 'number',
      description: 'Total years of professional experience',
      validation: (Rule: any) => Rule.required().min(0).max(50),
    },
    {
      name: 'specializations',
      title: 'Specializations',
      type: 'array',
      of: [
        {
          type: 'object',
          name: 'specialization',
          fields: [
            {
              name: 'name',
              title: 'Specialization Name',
              type: 'string',
              validation: (Rule: any) => Rule.required(),
            },
            {
              name: 'level',
              title: 'Expertise Level',
              type: 'string',
              options: {
                list: [
                  { title: 'Expert', value: 'Expert' },
                  { title: 'Advanced', value: 'Advanced' },
                  { title: 'Intermediate', value: 'Intermediate' },
                ],
              },
              validation: (Rule: any) => Rule.required(),
            },
          ],
          preview: {
            select: {
              name: 'name',
              level: 'level',
            },
            prepare({ name, level }: { name: string; level: string }) {
              return {
                title: name,
                subtitle: level,
              };
            },
          },
        },
      ],
      validation: (Rule: any) => Rule.required().min(3),
    },
    {
      name: 'notableProjects',
      title: 'Notable Projects',
      type: 'array',
      of: [
        {
          type: 'object',
          name: 'notableProject',
          fields: [
            {
              name: 'title',
              title: 'Project Title',
              type: 'string',
              validation: (Rule: any) => Rule.required(),
            },
            {
              name: 'description',
              title: 'Description',
              type: 'text',
              rows: 2,
              validation: (Rule: any) => Rule.required(),
            },
          ],
          preview: {
            select: {
              title: 'title',
              subtitle: 'description',
            },
          },
        },
      ],
    },
    {
      name: 'industries',
      title: 'Industries',
      type: 'array',
      of: [{ type: 'string' }],
      options: {
        layout: 'tags',
      },
      description: 'Industries worked in',
    },
    {
      name: 'education',
      title: 'Education',
      type: 'array',
      of: [{ type: 'block' }],
      description: 'Educational background',
    },
    {
      name: 'certifications',
      title: 'Certifications',
      type: 'array',
      of: [
        {
          type: 'object',
          name: 'certification',
          fields: [
            {
              name: 'name',
              title: 'Certification Name',
              type: 'string',
              validation: (Rule: any) => Rule.required(),
            },
            {
              name: 'issuer',
              title: 'Issuing Organization',
              type: 'string',
              validation: (Rule: any) => Rule.required(),
            },
            {
              name: 'year',
              title: 'Year Obtained',
              type: 'number',
              validation: (Rule: any) => Rule.min(1900).max(2100),
            },
          ],
          preview: {
            select: {
              name: 'name',
              issuer: 'issuer',
              year: 'year',
            },
            prepare({ name, issuer, year }: { name: string; issuer: string; year?: number }) {
              return {
                title: name,
                subtitle: year ? `${issuer} (${year})` : issuer,
              };
            },
          },
        },
      ],
    },
  ],
  preview: {
    select: {
      title: 'businessSummary',
      subtitle: 'yearsExperience',
    },
    prepare(value: any) {
      const { title, subtitle } = value;
      return {
        title: title ? title.substring(0, 50) + '...' : 'AI Context',
        subtitle: subtitle ? `${subtitle} years experience` : '',
      };
    },
  },
};
