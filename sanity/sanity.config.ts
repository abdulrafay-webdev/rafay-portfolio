import { defineConfig } from 'sanity';
import { structureTool } from 'sanity/structure';
import { visionTool } from '@sanity/vision';
import { schemaTypes } from './schemas';

// Get project ID from environment variable (Sanity Studio uses SANITY_STUDIO_ prefix)
const projectId = process.env.SANITY_STUDIO_PROJECT_ID || process.env.NEXT_PUBLIC_SANITY_PROJECT_ID || '';
const dataset = process.env.SANITY_STUDIO_DATASET || process.env.NEXT_PUBLIC_SANITY_DATASET || 'production';

// Validate project ID
if (!projectId || projectId === 'your_project_id') {
  console.error('⚠️  Sanity Project ID not configured!');
  console.error('Please set SANITY_STUDIO_PROJECT_ID or NEXT_PUBLIC_SANITY_PROJECT_ID in your .env file');
}

export default defineConfig({
  name: 'rafay-portfolio',
  title: 'Abdul Rafay Portfolio CMS',
  basePath: '/studio',
  projectId,
  dataset,

  plugins: [
    structureTool({
      structure: (S, context) => {
        return S.list()
          .title('Content')
          .items([
            // Featured projects first
            S.listItem()
              .id('featured-projects')
              .title('Featured Projects')
              .child(
                S.documentList()
                  .title('Featured Projects')
                  .filter('_type == "project" && featured == true')
                  .defaultOrdering([{ field: 'order', direction: 'asc' }])
              ),
            
            // All projects
            S.listItem()
              .id('all-projects')
              .title('All Projects')
              .child(
                S.documentList()
                  .title('All Projects')
                  .filter('_type == "project"')
                  .defaultOrdering([{ field: 'title', direction: 'asc' }])
              ),

            S.divider(),

            // Case Studies
            S.listItem()
              .id('case-studies')
              .title('Case Studies')
              .child(
                S.documentList()
                  .title('Case Studies')
                  .filter('_type == "caseStudy"')
              ),

            // AI Context
            S.listItem()
              .id('ai-context')
              .title('AI Context')
              .child(
                S.documentList()
                  .title('AI Context')
                  .filter('_type == "aiContext"')
              ),

            S.divider(),

            // Skills
            S.listItem()
              .id('skills')
              .title('Skills')
              .child(
                S.documentList()
                  .title('Skills')
                  .filter('_type == "skill"')
                  .defaultOrdering([
                    { field: 'category', direction: 'asc' },
                    { field: 'order', direction: 'asc' }
                  ])
              ),

            // Testimonials
            S.listItem()
              .id('testimonials')
              .title('Testimonials')
              .child(
                S.documentList()
                  .title('Testimonials')
                  .filter('_type == "testimonial"')
                  .defaultOrdering([{ field: 'order', direction: 'asc' }])
              ),

            S.divider(),

            // Default ordering for any other document types
            ...S.documentTypeListItems(),
          ]);
      },
    }),
    visionTool(),
  ],

  schema: {
    types: schemaTypes,
  },
});
