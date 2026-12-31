import { GoogleGenerativeAI } from '@google/generative-ai';

// Validate API key exists
if (!process.env.GEMINI_API_KEY) {
  console.warn('Warning: GEMINI_API_KEY is not configured in environment variables');
}

// Initialize Gemini AI
const genAI = new GoogleGenerativeAI(process.env.GEMINI_API_KEY || '');

// Default model configuration
export const DEFAULT_MODEL = 'gemini-2.5-flash';
export const DEFAULT_TEMPERATURE = 0.7;
export const DEFAULT_MAX_TOKENS = 2048;

/**
 * Get a generative model instance
 * @param model - Model name (default: gemini-2.5-flash)
 * @param temperature - Temperature for response randomness (0-2)
 * @param maxOutputTokens - Maximum tokens in response
 */
export function getGenerativeModel(
  model: string = DEFAULT_MODEL,
  temperature: number = DEFAULT_TEMPERATURE,
  maxOutputTokens: number = DEFAULT_MAX_TOKENS
) {
  return genAI.getGenerativeModel({
    model,
    generationConfig: {
      temperature,
      maxOutputTokens,
    },
  });
}

/**
 * Generate content from Gemini API
 * @param prompt - The prompt to send
 * @param options - Optional model configuration
 */
export async function generateContent(
  prompt: string,
  options?: {
    model?: string;
    temperature?: number;
    maxTokens?: number;
    systemInstruction?: string;
  }
) {
  const model = getGenerativeModel(
    options?.model,
    options?.temperature,
    options?.maxTokens
  );

  // Use system instruction if provided
  if (options?.systemInstruction) {
    const result = await model.generateContent(`${options.systemInstruction}\n\nUser: ${prompt}`);
    const response = await result.response;
    return response.text();
  }

  const result = await model.generateContent(prompt);
  const response = await result.response;
  return response.text();
}

/**
 * Generate streaming content from Gemini API
 * @param prompt - The prompt to send
 * @param options - Optional model configuration
 */
export async function generateContentStream(
  prompt: string,
  options?: {
    model?: string;
    temperature?: number;
    maxTokens?: number;
    systemInstruction?: string;
  }
) {
  const model = getGenerativeModel(
    options?.model,
    options?.temperature,
    options?.maxTokens
  );

  // Use system instruction if provided
  if (options?.systemInstruction) {
    return await model.generateContentStream(`${options.systemInstruction}\n\nUser: ${prompt}`);
  }

  return await model.generateContentStream(prompt);
}

export default genAI;
