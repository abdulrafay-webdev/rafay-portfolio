import { defineCliConfig } from 'sanity/cli';

// Get project ID from environment variable
// You MUST set this in .env.local or .env
const projectId = process.env.SANITY_STUDIO_PROJECT_ID || process.env.NEXT_PUBLIC_SANITY_PROJECT_ID;
const dataset = process.env.SANITY_STUDIO_DATASET || process.env.NEXT_PUBLIC_SANITY_DATASET || 'production';

if (!projectId) {
  console.error('Error: SANITY_STUDIO_PROJECT_ID or NEXT_PUBLIC_SANITY_PROJECT_ID must be set');
  console.error('Please create .env.local with your Sanity project ID');
  console.error('Example:');
  console.error('  NEXT_PUBLIC_SANITY_PROJECT_ID=abc12345');
  process.exit(1);
}

export default defineCliConfig({
  api: { projectId, dataset },
});
