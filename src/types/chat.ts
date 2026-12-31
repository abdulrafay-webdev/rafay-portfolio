/**
 * Chat Type Definitions
 */

import { AIMode } from './gemini';

export interface Message {
  id: string;
  role: 'user' | 'assistant' | 'system';
  content: string;
  timestamp: string;
  isStreaming?: boolean;
}

export interface ChatState {
  messages: Message[];
  mode: AIMode;
  isLoading: boolean;
  error: string | null;
  isStreaming: boolean;
}

export interface UseChatReturn {
  messages: Message[];
  mode: AIMode;
  isLoading: boolean;
  error: string | null;
  isStreaming: boolean;
  sendMessage: (content: string) => Promise<void>;
  setMode: (mode: AIMode) => void;
  clearChat: () => void;
}

export interface ChatInput {
  message: string;
  mode: AIMode;
}
