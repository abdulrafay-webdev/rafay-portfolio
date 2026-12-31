import { createClient, type QueryParams } from '@sanity/client';
import { createImageUrlBuilder } from '@sanity/image-url';

// Validate environment variables
const projectId = process.env.NEXT_PUBLIC_SANITY_PROJECT_ID;
const dataset = process.env.NEXT_PUBLIC_SANITY_DATASET || 'production';
const apiToken = process.env.SANITY_API_TOKEN;

// Only initialize client if projectId is valid
const isValidProjectId = projectId && /^[a-z0-9-]+$/.test(projectId);

if (!projectId) {
  console.warn('Warning: NEXT_PUBLIC_SANITY_PROJECT_ID is not configured');
} else if (!isValidProjectId) {
  console.warn('Warning: NEXT_PUBLIC_SANITY_PROJECT_ID contains invalid characters');
}

// Create Sanity client (only if valid project ID)
export const sanityClient = isValidProjectId
  ? createClient({
      projectId,
      dataset,
      apiVersion: '2024-01-01',
      useCdn: process.env.NODE_ENV === 'production',
      token: apiToken,
      perspective: 'published',
    })
  : createClient({
      projectId: 'dummy',
      dataset: 'production',
      apiVersion: '2024-01-01',
      useCdn: true,
    });

// Image URL builder
const builder = createImageUrlBuilder(sanityClient);

/**
 * Get image URL from Sanity image reference
 * @param source - Image asset reference or ID
 * @param options - Image transformation options
 */
export function urlForImage(
  source: string | { _ref: string },
  options?: {
    width?: number;
    height?: number;
    fit?: 'max' | 'crop' | 'fill' | 'scale';
    quality?: number;
    format?: 'jpg' | 'png' | 'webp';
  }
) {
  let imageBuilder = typeof source === 'string' ? builder.image(source) : builder.image(source._ref);

  if (options?.width) imageBuilder = imageBuilder.width(options.width);
  if (options?.height) imageBuilder = imageBuilder.height(options.height);
  if (options?.fit) imageBuilder = imageBuilder.fit(options.fit);
  if (options?.quality) imageBuilder = imageBuilder.quality(options.quality);
  if (options?.format) imageBuilder = imageBuilder.format(options.format);

  return imageBuilder.auto('format');
}

/**
 * Fetch data from Sanity with optional revalidation
 * @param query - GROQ query
 * @param params - Query parameters
 * @param revalidate - ISR revalidation time in seconds (default: 3600 = 1 hour)
 */
export async function fetchFromSanity<T>(
  query: string,
  params?: QueryParams,
  options?: {
    revalidate?: number | false;
    tags?: string[];
  }
): Promise<T> {
  try {
    const data = await sanityClient.fetch<T>(query, params || {}, {
      next: {
        revalidate: options?.revalidate ?? 3600,
        tags: options?.tags,
      },
    });
    return data;
  } catch (error) {
    console.error('Sanity fetch error:', error);
    throw error;
  }
}

/**
 * Check if Sanity is configured
 */
export function isSanityConfigured(): boolean {
  return !!projectId && projectId !== 'dummy';
}

export default sanityClient;
