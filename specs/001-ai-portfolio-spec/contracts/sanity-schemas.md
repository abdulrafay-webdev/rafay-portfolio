# Sanity Schemas: AI-Powered Portfolio

**Feature**: 001-ai-portfolio-spec  
**Created**: 2026-02-23  
**Location**: `sanity/schemas/`

---

## Schema: project.ts

```typescript
// sanity/schemas/project.ts
import { defineField, defineType } from 'sanity';

export const project = defineType({
  name: 'project',
  title: 'Projects',
  type: 'document',
  fields: [
    defineField({
      name: 'title',
      title: 'Project Title',
      type: 'string',
      validation: (Rule) => Rule.required().max(100),
    }),
    defineField({
      name: 'slug',
      title: 'Slug',
      type: 'slug',
      options: {
        source: 'title',
        maxLength: 96,
      },
      validation: (Rule) => Rule.required(),
    }),
    defineField({
      name: 'thumbnail',
      title: 'Thumbnail Image',
      type: 'image',
      options: {
        hotspot: true,
      },
      fields: [
        {
          name: 'alt',
          type: 'string',
          title: 'Alternative text',
          validation: (Rule) => Rule.required(),
        },
      ],
      validation: (Rule) => Rule.required(),
    }),
    defineField({
      name: 'shortDescription',
      title: 'Short Description',
      type: 'text',
      rows: 3,
      validation: (Rule) => Rule.required().max(200),
    }),
    defineField({
      name: 'caseStudy',
      title: 'Case Study',
      type: 'reference',
      to: [{ type: 'caseStudy' }],
      validation: (Rule) => Rule.required(),
    }),
    defineField({
      name: 'aiContext',
      title: 'AI Context',
      type: 'reference',
      to: [{ type: 'aiContext' }],
      validation: (Rule) => Rule.required(),
    }),
    defineField({
      name: 'featured',
      title: 'Featured in Carousel',
      type: 'boolean',
      initialValue: true,
    }),
    defineField({
      name: 'order',
      title: 'Display Order',
      type: 'number',
      description: 'Lower numbers appear first in carousel',
      validation: (Rule) => Rule.min(0).integer(),
    }),
    defineField({
      name: 'tags',
      title: 'Technology Tags',
      type: 'array',
      of: [{ type: 'string' }],
      options: {
        layout: 'tags',
      },
    }),
  ],
  preview: {
    select: {
      title: 'title',
      media: 'thumbnail',
      subtitle: 'shortDescription',
    },
  },
});
```

---

## Schema: caseStudy.ts

```typescript
// sanity/schemas/caseStudy.ts
import { defineField, defineType } from 'sanity';

export const caseStudy = defineType({
  name: 'caseStudy',
  title: 'Case Studies',
  type: 'document',
  fields: [
    defineField({
      name: 'problem',
      title: 'Problem',
      type: 'array',
      of: [{ type: 'block' }],
      description: 'Describe the problem or challenge being solved',
      validation: (Rule) => Rule.required(),
    }),
    defineField({
      name: 'architecture',
      title: 'Architecture',
      type: 'array',
      of: [{ type: 'block' }],
      description: 'Describe the system architecture and design decisions',
      validation: (Rule) => Rule.required(),
    }),
    defineField({
      name: 'architectureDiagram',
      title: 'Architecture Diagram',
      type: 'image',
      options: {
        hotspot: true,
      },
      fields: [
        {
          name: 'alt',
          type: 'string',
          title: 'Alternative text',
        },
      ],
    }),
    defineField({
      name: 'techStack',
      title: 'Technology Stack',
      type: 'array',
      of: [
        {
          type: 'object',
          fields: [
            defineField({
              name: 'technology',
              title: 'Technology',
              type: 'string',
              validation: (Rule) => Rule.required(),
            }),
            defineField({
              name: 'category',
              title: 'Category',
              type: 'string',
              options: {
                list: [
                  { title: 'Frontend', value: 'Frontend' },
                  { title: 'Backend', value: 'Backend' },
                  { title: 'Database', value: 'Database' },
                  { title: 'DevOps', value: 'DevOps' },
                  { title: 'AI/ML', value: 'AI/ML' },
                  { title: 'Tools', value: 'Tools' },
                ],
              },
              validation: (Rule) => Rule.required(),
            }),
            defineField({
              name: 'icon',
              title: 'Technology Icon',
              type: 'image',
              options: {
                hotspot: true,
              },
            }),
          ],
          preview: {
            select: {
              technology: 'technology',
              category: 'category',
            },
            prepare({ technology, category }) {
              return {
                title: technology,
                subtitle: category,
              };
            },
          },
        },
      ],
      validation: (Rule) => Rule.required().min(3),
    }),
    defineField({
      name: 'impact',
      title: 'Impact Metrics',
      type: 'array',
      of: [
        {
          type: 'object',
          fields: [
            defineField({
              name: 'metric',
              title: 'Metric Name',
              type: 'string',
              validation: (Rule) => Rule.required(),
            }),
            defineField({
              name: 'value',
              title: 'Metric Value',
              type: 'string',
              validation: (Rule) => Rule.required(),
            }),
            defineField({
              name: 'icon',
              title: 'Icon',
              type: 'string',
              description: 'Icon identifier (e.g., "clock", "chart", "users")',
            }),
          ],
          preview: {
            select: {
              metric: 'metric',
              value: 'value',
            },
            prepare({ metric, value }) {
              return {
                title: metric,
                subtitle: value,
              };
            },
          },
        },
      ],
      validation: (Rule) => Rule.required().min(2),
    }),
  ],
  preview: {
    select: {
      title: 'problem',
    },
    prepare({ title }) {
      return {
        title: 'Case Study',
        subtitle: title?.[0]?.children?.[0]?.text || 'No content',
      };
    },
  },
});
```

---

## Schema: aiContext.ts

```typescript
// sanity/schemas/aiContext.ts
import { defineField, defineType } from 'sanity';

export const aiContext = defineType({
  name: 'aiContext',
  title: 'AI Context',
  type: 'document',
  fields: [
    defineField({
      name: 'businessSummary',
      title: 'Business Summary',
      type: 'text',
      rows: 4,
      description: 'Client-focused overview of experience and value proposition',
      validation: (Rule) => Rule.required().max(500),
    }),
    defineField({
      name: 'technicalSummary',
      title: 'Technical Summary',
      type: 'text',
      rows: 4,
      description: 'Engineering-focused details about tech stack and architecture',
      validation: (Rule) => Rule.required().max(500),
    }),
    defineField({
      name: 'yearsExperience',
      title: 'Years of Experience',
      type: 'number',
      validation: (Rule) => Rule.required().min(0).integer(),
    }),
    defineField({
      name: 'specializations',
      title: 'Specializations',
      type: 'array',
      of: [
        {
          type: 'object',
          fields: [
            defineField({
              name: 'name',
              title: 'Specialization',
              type: 'string',
              validation: (Rule) => Rule.required(),
            }),
            defineField({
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
              validation: (Rule) => Rule.required(),
            }),
          ],
          preview: {
            select: {
              name: 'name',
              level: 'level',
            },
            prepare({ name, level }) {
              return {
                title: name,
                subtitle: level,
              };
            },
          },
        },
      ],
      validation: (Rule) => Rule.required().min(3),
    }),
    defineField({
      name: 'notableProjects',
      title: 'Notable Projects',
      type: 'array',
      of: [
        {
          type: 'object',
          fields: [
            defineField({
              name: 'title',
              title: 'Project Title',
              type: 'string',
              validation: (Rule) => Rule.required(),
            }),
            defineField({
              name: 'description',
              title: 'Description',
              type: 'text',
              rows: 2,
              validation: (Rule) => Rule.required().max(200),
            }),
          ],
          preview: {
            select: {
              title: 'title',
            },
            prepare({ title }) {
              return {
                title: title,
              };
            },
          },
        },
      ],
    }),
    defineField({
      name: 'industries',
      title: 'Industries',
      type: 'array',
      of: [{ type: 'string' }],
      options: {
        layout: 'tags',
      },
    }),
    defineField({
      name: 'education',
      title: 'Education',
      type: 'array',
      of: [{ type: 'block' }],
    }),
    defineField({
      name: 'certifications',
      title: 'Certifications',
      type: 'array',
      of: [
        {
          type: 'object',
          fields: [
            defineField({
              name: 'name',
              title: 'Certification Name',
              type: 'string',
              validation: (Rule) => Rule.required(),
            }),
            defineField({
              name: 'issuer',
              title: 'Issuing Organization',
              type: 'string',
              validation: (Rule) => Rule.required(),
            }),
            defineField({
              name: 'year',
              title: 'Year Obtained',
              type: 'number',
              validation: (Rule) => Rule.min(1900).max(new Date().getFullYear() + 1),
            }),
          ],
          preview: {
            select: {
              name: 'name',
              issuer: 'issuer',
            },
            prepare({ name, issuer }) {
              return {
                title: name,
                subtitle: issuer,
              };
            },
          },
        },
      ],
    }),
  ],
  preview: {
    select: {
      title: 'businessSummary',
    },
    prepare({ title }) {
      return {
        title: 'AI Context',
        subtitle: title?.slice(0, 50) + '...' || 'No content',
      };
    },
  },
});
```

---

## Schema: skill.ts

```typescript
// sanity/schemas/skill.ts
import { defineField, defineType } from 'sanity';

export const skill = defineType({
  name: 'skill',
  title: 'Skills',
  type: 'document',
  fields: [
    defineField({
      name: 'name',
      title: 'Skill Name',
      type: 'string',
      validation: (Rule) => Rule.required(),
    }),
    defineField({
      name: 'category',
      title: 'Category',
      type: 'string',
      options: {
        list: [
          { title: 'Languages', value: 'Languages' },
          { title: 'Frameworks', value: 'Frameworks' },
          { title: 'Tools', value: 'Tools' },
          { title: 'Platforms', value: 'Platforms' },
          { title: 'Databases', value: 'Databases' },
          { title: 'Cloud', value: 'Cloud' },
          { title: 'Soft Skills', value: 'Soft Skills' },
        ],
      },
      validation: (Rule) => Rule.required(),
    }),
    defineField({
      name: 'proficiencyLevel',
      title: 'Proficiency Level',
      type: 'string',
      options: {
        list: [
          { title: 'Beginner', value: 'Beginner' },
          { title: 'Intermediate', value: 'Intermediate' },
          { title: 'Advanced', value: 'Advanced' },
          { title: 'Expert', value: 'Expert' },
        ],
      },
      validation: (Rule) => Rule.required(),
    }),
    defineField({
      name: 'yearsUsed',
      title: 'Years of Experience',
      type: 'number',
      validation: (Rule) => Rule.min(0).max(50).integer(),
    }),
    defineField({
      name: 'icon',
      title: 'Skill Icon',
      type: 'image',
      options: {
        hotspot: true,
      },
      fields: [
        {
          name: 'alt',
          type: 'string',
          title: 'Alternative text',
        },
      ],
    }),
    defineField({
      name: 'order',
      title: 'Display Order',
      type: 'number',
      description: 'Lower numbers appear first within category',
      validation: (Rule) => Rule.integer(),
    }),
  ],
  preview: {
    select: {
      title: 'name',
      category: 'category',
      level: 'proficiencyLevel',
      media: 'icon',
    },
    prepare({ title, category, level }) {
      return {
        title: title,
        subtitle: `${category} - ${level}`,
      };
    },
  },
});
```

---

## Schema: testimonial.ts

```typescript
// sanity/schemas/testimonial.ts
import { defineField, defineType } from 'sanity';

export const testimonial = defineType({
  name: 'testimonial',
  title: 'Testimonials',
  type: 'document',
  fields: [
    defineField({
      name: 'quote',
      title: 'Quote',
      type: 'text',
      rows: 4,
      validation: (Rule) => Rule.required().max(500),
    }),
    defineField({
      name: 'authorName',
      title: 'Author Name',
      type: 'string',
      validation: (Rule) => Rule.required(),
    }),
    defineField({
      name: 'authorRole',
      title: 'Author Role',
      type: 'string',
      validation: (Rule) => Rule.required(),
    }),
    defineField({
      name: 'authorCompany',
      title: 'Author Company',
      type: 'string',
    }),
    defineField({
      name: 'authorAvatar',
      title: 'Author Avatar',
      type: 'image',
      options: {
        hotspot: true,
      },
      fields: [
        {
          name: 'alt',
          type: 'string',
          title: 'Alternative text',
        },
      ],
    }),
    defineField({
      name: 'project',
      title: 'Related Project',
      type: 'reference',
      to: [{ type: 'project' }],
    }),
    defineField({
      name: 'featured',
      title: 'Featured on Homepage',
      type: 'boolean',
      initialValue: false,
    }),
    defineField({
      name: 'order',
      title: 'Display Order',
      type: 'number',
      validation: (Rule) => Rule.integer(),
    }),
  ],
  preview: {
    select: {
      title: 'quote',
      author: 'authorName',
      role: 'authorRole',
      media: 'authorAvatar',
    },
    prepare({ title, author, role }) {
      return {
        title: title?.slice(0, 50) + '...' || 'Testimonial',
        subtitle: `${author}, ${role}`,
      };
    },
  },
});
```

---

## Schema Index: index.ts

```typescript
// sanity/schemas/index.ts
import { project } from './project';
import { caseStudy } from './caseStudy';
import { aiContext } from './aiContext';
import { skill } from './skill';
import { testimonial } from './testimonial';

export const schemaTypes = [
  project,
  caseStudy,
  aiContext,
  skill,
  testimonial,
];
```

---

## Deployment Steps

1. **Install Sanity CLI** (if not already installed):
   ```bash
   npm install -g @sanity/cli
   ```

2. **Initialize Sanity project** (if starting fresh):
   ```bash
   cd sanity
   sanity init
   ```

3. **Copy schemas** to `sanity/schemas/` directory

4. **Update `sanity.config.ts`**:
   ```typescript
   import { defineConfig } from 'sanity';
   import { structureTool } from 'sanity/structure';
   import { schemaTypes } from './schemas';

   export default defineConfig({
     name: 'portfolio-cms',
     title: 'Abdul Rafay Portfolio CMS',
     projectId: process.env.SANITY_PROJECT_ID,
     dataset: process.env.SANITY_DATASET || 'production',
     plugins: [structureTool()],
     schema: {
       types: schemaTypes,
     },
   });
   ```

5. **Deploy schemas**:
   ```bash
   sanity deploy
   ```

6. **Start Sanity Studio locally**:
   ```bash
   npm run dev
   # or
   sanity dev
   ```

---

## Next Steps

1. ✅ Sanity schemas defined
2. Write quickstart.md for onboarding
3. Proceed to `/sp.tasks` for implementation task breakdown
