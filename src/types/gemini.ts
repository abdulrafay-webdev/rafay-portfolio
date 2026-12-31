/**
 * Gemini API Type Definitions
 */

export type AIMode = 'business' | 'technical';

export interface GeminiRequest {
  message: string;
  mode: AIMode;
  context?: AIContextData;
}

export interface AIContextData {
  businessSummary?: string;
  technicalSummary?: string;
  projects?: string;
  skills?: string;
  experience?: string;
}

export interface GeminiResponse {
  success: boolean;
  message?: string;
  response?: string;
  error?: string;
  model?: string;
  timestamp?: string;
}

export interface StreamChunk {
  text: string;
  done: boolean;
}

export interface GeminiError {
  code: number;
  message: string;
  hint?: string;
}

// System prompt structure
export interface SystemPrompt {
  mode: AIMode;
  context: AIContextData;
  constraints: string[];
}
