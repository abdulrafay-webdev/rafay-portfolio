/**
 * AI Context Fetcher
 * 
 * Fetches context from Sanity CMS to inject into Gemini AI prompts.
 * This allows the AI to respond with knowledge about actual projects and experience.
 */

import { fetchFromSanity } from './client';
import { getAIContextQuery } from './queries';
import { AIContext } from '@/types/portfolio';

/**
 * Fetch AI context from Sanity CMS
 * This context is used to ground AI responses in actual data
 * Cached for 1 hour to reduce Sanity requests
 */
export async function getAIContext(contextId?: string): Promise<AIContext | null> {
  try {
    // If no contextId provided, fetch the first available AI context
    if (!contextId) {
      const query = `*[_type == "aiContext"][0] {
        _id,
        businessSummary,
        technicalSummary,
        yearsExperience,
        specializations[] {
          name,
          level
        },
        notableProjects[] {
          title,
          description
        },
        industries,
        certifications[] {
          name,
          issuer,
          year
        }
      }`;

      const context = await fetchFromSanity<AIContext>(query, undefined, {
        revalidate: 3600, // Cache for 1 hour
      });
      return context || null;
    }

    // Fetch specific context by ID
    const context = await fetchFromSanity<AIContext>(getAIContextQuery, { contextId }, {
      revalidate: 3600, // Cache for 1 hour
    });
    return context || null;
  } catch (error) {
    console.error('Error fetching AI context from Sanity:', error);
    return null;
  }
}

/**
 * Build context summary for AI prompt injection
 * Creates a concise summary based on the mode (business/technical)
 */
export function buildContextSummary(
  context: AIContext,
  mode: 'business' | 'technical'
): string {
  const baseInfo = `You are an AI assistant for a developer portfolio with ${context.yearsExperience} years of experience.`;

  const specializations = context.specializations
    .map((s) => `${s.name} (${s.level})`)
    .join(', ');

  const projects = context.notableProjects
    ?.map((p) => `- ${p.title}: ${p.description}`)
    .join('\n') || 'No notable projects listed.';

  if (mode === 'business') {
    return `${baseInfo}

BUSINESS CONTEXT:
${context.businessSummary}

AREAS OF EXPERTISE:
${specializations}

NOTABLE PROJECTS:
${projects}

When responding:
- Focus on business value and outcomes
- Use client-friendly language
- Emphasize results and impact
- Avoid overly technical jargon`;
  }

  // Technical mode
  return `${baseInfo}

TECHNICAL CONTEXT:
${context.technicalSummary}

TECHNICAL EXPERTISE:
${specializations}

NOTABLE PROJECTS:
${projects}

When responding:
- Use precise technical terminology
- Discuss architecture and implementation details
- Reference specific technologies and patterns
- Explain technical tradeoffs`;
}

/**
 * Get formatted AI context for prompt injection
 * Combines fetching and building into one step
 */
export async function getFormattedAIContext(
  contextId: string | undefined,
  mode: 'business' | 'technical'
): Promise<string> {
  const context = await getAIContext(contextId);

  if (!context) {
    // Return fallback context if none available
    return mode === 'business'
      ? 'You are an AI assistant for a professional developer portfolio. Focus on business value and outcomes.'
      : 'You are an AI assistant for a professional developer portfolio. Provide technical details and implementation insights.';
  }

  return buildContextSummary(context, mode);
}

export default {
  getAIContext,
  buildContextSummary,
  getFormattedAIContext,
};
