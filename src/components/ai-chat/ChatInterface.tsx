'use client';

import { useChat } from '@/hooks/useChat';
import ModeToggle from './ModeToggle';
import MessageInput from './MessageInput';
import MessageList from './MessageList';
import { cn } from '@/lib/utils';

export default function ChatInterface() {
  const {
    messages,
    mode,
    isLoading,
    error,
    isStreaming,
    sendMessage,
    setMode,
    clearChat,
  } = useChat('business');

  return (
    <div className="flex flex-col h-full max-w-4xl mx-auto">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 p-4 border-b border-gray-200 bg-white">
        <div>
          <h1 className="text-lg md:text-xl font-bold text-gray-900">
            AI Personality Assistant
          </h1>
          <p className="text-xs md:text-sm text-gray-500">
            Ask me anything about Abdul&apos;s work and experience
          </p>
        </div>

        <div className="flex items-center justify-between sm:justify-end gap-3">
          <ModeToggle mode={mode} onModeChange={setMode} disabled={isLoading || isStreaming} />
          
          {messages.length > 0 && (
            <button
              type="button"
              onClick={clearChat}
              disabled={isLoading || isStreaming}
              className={cn(
                'px-3 py-2 text-sm font-medium rounded-lg',
                'border border-gray-300 text-gray-700',
                'hover:bg-gray-50 transition-colors',
                'focus:outline-none focus:ring-2 focus:ring-neon-pink focus:ring-offset-2',
                (isLoading || isStreaming) && 'opacity-50 cursor-not-allowed'
              )}
            >
              Clear Chat
            </button>
          )}
        </div>
      </div>

      {/* Error Banner */}
      {error && (
        <div className="mx-4 mt-4 p-4 bg-red-50 border border-red-200 rounded-lg">
          <div className="flex items-start gap-3">
            <span className="text-red-500 text-xl">⚠️</span>
            <div className="flex-1">
              <p className="text-sm font-medium text-red-800">Error</p>
              <p className="text-sm text-red-700 mt-1">{error}</p>
            </div>
            <button
              type="button"
              onClick={() => sendMessage(messages[messages.length - 1]?.content || '')}
              className="text-sm text-red-700 hover:text-red-900 font-medium"
            >
              Retry
            </button>
          </div>
        </div>
      )}

      {/* Message List */}
      <MessageList messages={messages} isLoading={isLoading} />

      {/* Input Area */}
      <div className="p-4 border-t border-gray-200 bg-white">
        <MessageInput
          onSend={sendMessage}
          disabled={isLoading || isStreaming}
          placeholder={
            mode === 'business'
              ? 'Ask about business value, outcomes, or client work...'
              : 'Ask about technical architecture, implementation, or code...'
          }
        />
      </div>
    </div>
  );
}
