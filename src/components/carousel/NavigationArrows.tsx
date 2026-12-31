'use client';

import { cn } from '@/lib/utils';

interface NavigationArrowsProps {
  onPrevious: () => void;
  onNext: () => void;
  disabled?: boolean;
  totalItems?: number;
  currentIndex?: number;
}

export default function NavigationArrows({
  onPrevious,
  onNext,
  disabled = false,
  totalItems = 0,
}: NavigationArrowsProps) {
  const canNavigate = totalItems > 1;

  return (
    <>
      {/* Previous Button */}
      <button
        type="button"
        onClick={onPrevious}
        disabled={disabled || !canNavigate}
        className={cn(
          'absolute left-2 md:left-6 top-1/2 -translate-y-1/2 z-[60]',
          'p-2.5 md:p-3 rounded-full',
          'bg-white/95 backdrop-blur-sm border border-gray-200 text-gray-800',
          'shadow-md hover:shadow-glow-pink',
          'transition-all duration-200',
          'focus:outline-none focus:ring-2 focus:ring-neon-pink focus:ring-offset-2',
          (disabled || !canNavigate) && 'opacity-40 cursor-not-allowed',
          canNavigate && 'hover:bg-neon-pink hover:border-neon-pink hover:text-white'
        )}
        aria-label="Previous project"
      >
        <svg
          xmlns="http://www.w3.org/2000/svg"
          viewBox="0 0 24 24"
          fill="currentColor"
          className="w-5 h-5 md:w-6 md:h-6"
        >
          <path
            fillRule="evenodd"
            d="M11.03 3.97a.75.75 0 0 1 0 1.06l-6.22 6.22H21a.75.75 0 0 1 0 1.5H4.81l6.22 6.22a.75.75 0 1 1-1.06 1.06l-7.5-7.5a.75.75 0 0 1 0-1.06l7.5-7.5a.75.75 0 0 1 1.06 0Z"
            clipRule="evenodd"
          />
        </svg>
      </button>

      {/* Next Button */}
      <button
        type="button"
        onClick={onNext}
        disabled={disabled || !canNavigate}
        className={cn(
          'absolute right-2 md:right-6 top-1/2 -translate-y-1/2 z-[60]',
          'p-2.5 md:p-3 rounded-full',
          'bg-white/95 backdrop-blur-sm border border-gray-200 text-gray-800',
          'shadow-md hover:shadow-glow-pink',
          'transition-all duration-200',
          'focus:outline-none focus:ring-2 focus:ring-neon-pink focus:ring-offset-2',
          (disabled || !canNavigate) && 'opacity-40 cursor-not-allowed',
          canNavigate && 'hover:bg-neon-pink hover:border-neon-pink hover:text-white'
        )}
        aria-label="Next project"
      >
        <svg
          xmlns="http://www.w3.org/2000/svg"
          viewBox="0 0 24 24"
          fill="currentColor"
          className="w-5 h-5 md:w-6 md:h-6"
        >
          <path
            fillRule="evenodd"
            d="M12.97 3.97a.75.75 0 0 1 1.06 0l7.5 7.5a.75.75 0 0 1 0 1.06l-7.5 7.5a.75.75 0 1 1-1.06-1.06l6.22-6.22H3a.75.75 0 0 1 0-1.5h16.19l-6.22-6.22a.75.75 0 0 1 0-1.06Z"
            clipRule="evenodd"
          />
        </svg>
      </button>
    </>
  );
}
