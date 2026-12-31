/**
 * System Prompt Builder for Gemini AI
 * 
 * Builds structured prompts with context injection for Business and Technical modes
 */

import { AIMode, AIContextData } from '@/types/gemini';

/**
 * Build system prompt based on mode and context
 */
export function buildSystemPrompt(mode: AIMode, context?: AIContextData): string {
  const basePrompt = `You are an AI assistant for Abdul Rafay's developer portfolio. You help visitors learn about Abdul's work, expertise, and experience.`;

  if (!context) {
    return basePrompt;
  }

  const modeSpecificInstructions =
    mode === 'business'
      ? `
BUSINESS MODE INSTRUCTIONS:
- Focus on business value, outcomes, and impact
- Use clear, client-friendly language
- Emphasize results, ROI, and problem-solving
- Avoid overly technical jargon
- Highlight leadership and communication skills
- Keep responses concise and action-oriented`
      : `
TECHNICAL MODE INSTRUCTIONS:
- Use precise technical terminology
- Discuss architecture, patterns, and implementation details
- Reference specific technologies, frameworks, and tools
- Explain technical tradeoffs and decisions
- Dive deep into code quality, performance, and scalability
- Share best practices and lessons learned`;

  const contextSection = buildContextSection(context);

  return `${basePrompt}

${contextSection}

${modeSpecificInstructions}

GENERAL GUIDELINES:
- Be friendly, professional, and helpful
- Admit when you don't know something
- Keep responses focused and relevant
- Reference actual projects and experience when possible
- Never make up information not provided in the context`;
}

/**
 * Build context section from AI context data
 */
function buildContextSection(context: AIContextData): string {
  const sections: string[] = [];

  if (context.businessSummary || context.technicalSummary) {
    sections.push(`ABOUT:
${context.businessSummary || ''}
${context.technicalSummary ? `\nTechnical Background: ${context.technicalSummary}` : ''}`);
  }

  if (context.experience) {
    sections.push(`EXPERIENCE:
${context.experience}`);
  }

  if (context.projects) {
    sections.push(`NOTABLE PROJECTS:
${context.projects}`);
  }

  if (context.skills) {
    sections.push(`CORE SKILLS:
${context.skills}`);
  }

  return sections.join('\n\n') || 'No additional context available.';
}

/**
 * Build a user prompt with conversation history
 */
export function buildUserPrompt(
  message: string,
  history?: Array<{ role: string; content: string }>
): string {
  if (!history || history.length === 0) {
    return message;
  }

  const historyText = history
    .map((h) => `${h.role === 'user' ? 'User' : 'Assistant'}: ${h.content}`)
    .join('\n');

  return `Conversation History:
${historyText}

Current Question: ${message}`;
}

/**
 * Get temperature for mode
 * Business mode: slightly more creative (0.7-0.8)
 * Technical mode: more focused (0.5-0.6)
 */
export function getTemperatureForMode(mode: AIMode): number {
  return mode === 'business' ? 0.7 : 0.5;
}

export default {
  buildSystemPrompt,
  buildContextSection,
  buildUserPrompt,
  getTemperatureForMode,
};
