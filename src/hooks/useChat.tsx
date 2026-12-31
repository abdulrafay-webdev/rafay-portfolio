'use client';

import { useState, useCallback, useRef } from 'react';
import { Message, ChatState, UseChatReturn } from '@/types/chat';
import { AIMode } from '@/types/gemini';
import { generateId } from '@/lib/utils';

/**
 * Custom hook for managing AI chat state and interactions
 */
export function useChat(initialMode: AIMode = 'business'): UseChatReturn {
  const [messages, setMessages] = useState<Message[]>([]);
  const [mode, setModeState] = useState<AIMode>(initialMode);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [isStreaming, setIsStreaming] = useState(false);

  // Ref to track current streaming message
  const streamingMessageRef = useRef<Message | null>(null);

  /**
   * Send a message to the AI chat endpoint
   */
  const sendMessage = useCallback(async (content: string) => {
    if (!content.trim()) return;

    // Clear previous errors
    setError(null);

    // Create user message
    const userMessage: Message = {
      id: generateId(),
      role: 'user',
      content: content.trim(),
      timestamp: new Date().toISOString(),
    };

    // Add user message to state
    setMessages((prev) => [...prev, userMessage]);

    // Create placeholder for AI response
    const aiMessage: Message = {
      id: generateId(),
      role: 'assistant',
      content: '',
      timestamp: new Date().toISOString(),
      isStreaming: true,
    };

    setMessages((prev) => [...prev, aiMessage]);
    streamingMessageRef.current = aiMessage;
    setIsLoading(true);
    setIsStreaming(true);

    try {
      // Send request to API
      const response = await fetch('/api/ai/chat', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          message: content.trim(),
          mode,
        }),
      });

      if (!response.ok) {
        const errorData = await response.json();
        throw new Error(errorData.error || 'Failed to get response');
      }

      // Handle streaming response
      const reader = response.body?.getReader();
      if (!reader) {
        throw new Error('No response body');
      }

      const decoder = new TextDecoder();

      while (true) {
        const { done, value } = await reader.read();

        if (done) {
          break;
        }

        // Decode chunk
        const chunk = decoder.decode(value);
        const lines = chunk.split('\n');

        for (const line of lines) {
          if (line.startsWith('data: ')) {
            try {
              const data = JSON.parse(line.slice(6));

              if (data.error) {
                throw new Error(data.error);
              }

              if (data.text && !data.done) {
                // Update streaming message content
                setMessages((prev) =>
                  prev.map((msg) =>
                    msg.id === aiMessage.id
                      ? { ...msg, content: msg.content + data.text }
                      : msg
                  )
                );
              }

              if (data.done) {
                // Mark message as complete
                setMessages((prev) =>
                  prev.map((msg) =>
                    msg.id === aiMessage.id ? { ...msg, isStreaming: false } : msg
                  )
                );
                setIsStreaming(false);
              }
            } catch (parseError) {
              console.warn('Failed to parse stream chunk:', parseError);
            }
          }
        }
      }
    } catch (err) {
      console.error('Chat error:', err);
      const errorMessage = err instanceof Error ? err.message : 'Failed to send message';
      setError(errorMessage);

      // Remove the placeholder AI message on error
      setMessages((prev) => prev.filter((msg) => msg.id !== aiMessage.id));
      setIsStreaming(false);
    } finally {
      setIsLoading(false);
      streamingMessageRef.current = null;
    }
  }, [mode]);

  /**
   * Update chat mode
   */
  const setMode = useCallback((newMode: AIMode) => {
    setModeState(newMode);
  }, []);

  /**
   * Clear chat history
   */
  const clearChat = useCallback(() => {
    setMessages([]);
    setError(null);
    setIsStreaming(false);
  }, []);

  return {
    messages,
    mode,
    isLoading,
    error,
    isStreaming,
    sendMessage,
    setMode,
    clearChat,
  };
}

export default useChat;
