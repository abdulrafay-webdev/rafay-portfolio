/**
 * Case Study Schema
 * Structured case study following: Problem → Architecture → Tech Stack → Impact
 */

export default {
  name: 'caseStudy',
  title: 'Case Studies',
  type: 'document',
  fields: [
    {
      name: 'problem',
      title: 'Problem Statement',
      type: 'array',
      of: [{ type: 'block' }],
      description: 'Describe the problem or challenge that was addressed',
      validation: (Rule: any) => Rule.required(),
    },
    {
      name: 'architecture',
      title: 'Architecture Description',
      type: 'array',
      of: [{ type: 'block' }],
      description: 'Describe the system architecture and design decisions',
      validation: (Rule: any) => Rule.required(),
    },
    {
      name: 'architectureDiagram',
      title: 'Architecture Diagram',
      type: 'image',
      description: 'Optional visual diagram of the architecture',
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
      name: 'techStack',
      title: 'Technology Stack',
      type: 'array',
      of: [
        {
          type: 'object',
          name: 'techStackItem',
          fields: [
            {
              name: 'technology',
              title: 'Technology Name',
              type: 'string',
              validation: (Rule: any) => Rule.required(),
            },
            {
              name: 'category',
              title: 'Category',
              type: 'string',
              options: {
                list: [
                  { title: 'Frontend', value: 'Frontend' },
                  { title: 'Backend', value: 'Backend' },
                  { title: 'Database', value: 'Database' },
                  { title: 'DevOps', value: 'DevOps' },
                  { title: 'Cloud', value: 'Cloud' },
                  { title: 'Tool', value: 'Tool' },
                  { title: 'Language', value: 'Language' },
                  { title: 'Framework', value: 'Framework' },
                ],
              },
              validation: (Rule: any) => Rule.required(),
            },
            {
              name: 'icon',
              title: 'Technology Icon',
              type: 'image',
              options: {
                hotspot: true,
              },
            },
          ],
          preview: {
            select: {
              technology: 'technology',
              category: 'category',
            },
            prepare({ technology, category }: { technology: string; category: string }) {
              return {
                title: technology,
                subtitle: category,
              };
            },
          },
        },
      ],
      validation: (Rule: any) => Rule.required().min(3),
    },
    {
      name: 'impact',
      title: 'Impact Metrics',
      type: 'array',
      of: [
        {
          type: 'object',
          name: 'impactMetric',
          fields: [
            {
              name: 'metric',
              title: 'Metric Name',
              type: 'string',
              description: 'e.g., "Performance improvement"',
              validation: (Rule: any) => Rule.required(),
            },
            {
              name: 'value',
              title: 'Metric Value',
              type: 'string',
              description: 'e.g., "40% faster"',
              validation: (Rule: any) => Rule.required(),
            },
            {
              name: 'icon',
              title: 'Icon',
              type: 'string',
              description: 'Icon identifier (e.g., "speed", "conversion")',
            },
          ],
          preview: {
            select: {
              metric: 'metric',
              value: 'value',
            },
            prepare({ metric, value }: { metric: string; value: string }) {
              return {
                title: metric,
                subtitle: value,
              };
            },
          },
        },
      ],
      validation: (Rule: any) => Rule.required().min(2),
    },
  ],
  preview: {
    select: {
      title: 'problem[0].children[0].text',
    },
    prepare(value: any) {
      const { title } = value;
      return {
        title: title ? title.substring(0, 50) + '...' : 'Untitled Case Study',
      };
    },
  },
};
