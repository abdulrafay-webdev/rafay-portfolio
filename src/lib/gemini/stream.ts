/**
 * Streaming Response Handler for Gemini AI
 * 
 * Handles progressive streaming of AI responses using Server-Sent Events
 */

import { generateContentStream } from './client';
import { AIMode } from '@/types/gemini';
import { buildSystemPrompt } from './prompts';

export interface StreamOptions {
  message: string;
  mode: AIMode;
  context?: {
    businessSummary?: string;
    technicalSummary?: string;
    projects?: string;
    skills?: string;
    experience?: string;
  };
}

/**
 * Create a streaming response for AI chat
 * Returns a ReadableStream that yields text chunks
 */
export async function createChatStream(options: StreamOptions): Promise<ReadableStream<Uint8Array>> {
  const { message, mode, context } = options;

  // Build system prompt with context
  const systemPrompt = buildSystemPrompt(mode, context);

  try {
    // Get streaming model
    const stream = await generateContentStream(message, {
      systemInstruction: systemPrompt,
      temperature: mode === 'business' ? 0.7 : 0.5,
      maxTokens: 2048,
    });

    // Create ReadableStream for SSE
    const encoder = new TextEncoder();

    return new ReadableStream({
      async start(controller) {
        try {
          // Iterate through stream chunks
          for await (const chunk of stream.stream) {
            const text = chunk.text();
            if (text) {
              // Send chunk as SSE data
              controller.enqueue(encoder.encode(`data: ${JSON.stringify({ text, done: false })}\n\n`));
            }
          }

          // Send completion signal
          controller.enqueue(encoder.encode(`data: ${JSON.stringify({ text: '', done: true })}\n\n`));
          controller.close();
        } catch (error) {
          // Send error to client
          const errorMessage = error instanceof Error ? error.message : 'Unknown error occurred';
          controller.enqueue(
            encoder.encode(`data: ${JSON.stringify({ error: errorMessage, done: true })}\n\n`)
          );
          controller.close();
        }
      },

      cancel() {
        // Handle client disconnect
        console.log('Stream cancelled by client');
      },
    });
  } catch (error) {
    // Handle initialization errors
    console.error('Error creating chat stream:', error);
    throw error;
  }
}

/**
 * Create SSE response headers
 */
export const getSSEHeaders = () => ({
  'Content-Type': 'text/event-stream',
  'Cache-Control': 'no-cache',
  Connection: 'keep-alive',
  'X-Accel-Buffering': 'no', // Disable nginx buffering
});

export default {
  createChatStream,
  getSSEHeaders,
};
