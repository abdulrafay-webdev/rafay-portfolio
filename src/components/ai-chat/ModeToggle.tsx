'use client';

import { AIMode } from '@/types/gemini';
import { cn } from '@/lib/utils';

interface ModeToggleProps {
  mode: AIMode;
  onModeChange: (mode: AIMode) => void;
  disabled?: boolean;
}

export default function ModeToggle({ mode, onModeChange, disabled = false }: ModeToggleProps) {
  return (
    <div className="inline-flex items-center gap-2">
      <span className="text-sm text-gray-600">Mode:</span>
      
      <div className="flex rounded-lg border border-gray-200 bg-gray-50 p-1">
        <button
          type="button"
          onClick={() => onModeChange('business')}
          disabled={disabled}
          className={cn(
            'px-4 py-2 text-sm font-medium rounded-md transition-all duration-200',
            'focus:outline-none focus:ring-2 focus:ring-neon-pink focus:ring-offset-2',
            disabled && 'opacity-50 cursor-not-allowed',
            mode === 'business'
              ? 'bg-neon-pink text-white shadow-glow-pink'
              : 'text-gray-700 hover:text-gray-900'
          )}
          aria-pressed={mode === 'business'}
        >
          💼 Business
        </button>
        
        <button
          type="button"
          onClick={() => onModeChange('technical')}
          disabled={disabled}
          className={cn(
            'px-4 py-2 text-sm font-medium rounded-md transition-all duration-200',
            'focus:outline-none focus:ring-2 focus:ring-neon-purple focus:ring-offset-2',
            disabled && 'opacity-50 cursor-not-allowed',
            mode === 'technical'
              ? 'bg-neon-purple text-white shadow-glow-purple'
              : 'text-gray-700 hover:text-gray-900'
          )}
          aria-pressed={mode === 'technical'}
        >
          ⚙️ Technical
        </button>
      </div>
    </div>
  );
}
