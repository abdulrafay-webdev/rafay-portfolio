'use client';

import { useState, useCallback, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { Project } from '@/types/portfolio';
import Card from './Card';
import NavigationArrows from './NavigationArrows';
import {
  getCardPosition,
  getNextIndex,
  getPreviousIndex,
} from './utils';

interface CarouselProps {
  projects: Project[];
  isLoading?: boolean;
  error?: string | null;
  onProjectClick?: (slug: string) => void;
}

export default function Carousel({
  projects,
  isLoading = false,
  error = null,
  onProjectClick,
}: CarouselProps) {
  const router = useRouter();
  const [activeIndex, setActiveIndex] = useState(0);
  const [isMobile, setIsMobile] = useState(false);
  const [touchStart, setTouchStart] = useState<number | null>(null);
  const [touchEnd, setTouchEnd] = useState<number | null>(null);

  // Detect mobile viewport
  useEffect(() => {
    const checkMobile = () => {
      setIsMobile(window.innerWidth < 768);
    };

    checkMobile();
    window.addEventListener('resize', checkMobile);
    return () => window.removeEventListener('resize', checkMobile);
  }, []);

  const handleNext = useCallback(() => {
    setActiveIndex((prev) => getNextIndex(prev, projects.length));
  }, [projects.length]);

  const handlePrevious = useCallback(() => {
    setActiveIndex((prev) => getPreviousIndex(prev, projects.length));
  }, [projects.length]);

  // Handle keyboard navigation
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'ArrowLeft') {
        handlePrevious();
      } else if (e.key === 'ArrowRight') {
        handleNext();
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [handleNext, handlePrevious]);

  const handleProjectClick = useCallback(
    (slug: string) => {
      if (onProjectClick) {
        onProjectClick(slug);
      } else {
        router.push(`/projects/${slug}`);
      }
    },
    [onProjectClick, router]
  );

  // Touch handlers for swipe
  const handleTouchStart = (e: React.TouchEvent) => {
    setTouchEnd(null);
    setTouchStart(e.targetTouches[0].clientX);
  };

  const handleTouchMove = (e: React.TouchEvent) => {
    setTouchEnd(e.targetTouches[0].clientX);
  };

  const handleTouchEnd = () => {
    if (!touchStart || !touchEnd) return;

    const distance = touchStart - touchEnd;
    if (distance > 50) {
      handleNext();
    } else if (distance < -50) {
      handlePrevious();
    }

    setTouchStart(null);
    setTouchEnd(null);
  };

  // Loading state
  if (isLoading) {
    return (
      <div className="relative w-full h-[340px] md:h-[380px] flex items-center justify-center">
        <div className="text-center">
          <div className="flex gap-2 justify-center mb-3">
            <span
              className="w-2.5 h-2.5 bg-neon-pink rounded-full animate-bounce"
              style={{ animationDelay: '0ms' }}
            />
            <span
              className="w-2.5 h-2.5 bg-neon-purple rounded-full animate-bounce"
              style={{ animationDelay: '150ms' }}
            />
            <span
              className="w-2.5 h-2.5 bg-neon-pink rounded-full animate-bounce"
              style={{ animationDelay: '300ms' }}
            />
          </div>
          <p className="text-sm text-gray-600">Loading projects...</p>
        </div>
      </div>
    );
  }

  // Error state
  if (error) {
    return (
      <div className="relative w-full h-[260px] flex items-center justify-center">
        <div className="text-center p-4">
          <p className="text-red-500 text-base font-medium mb-2">
            Failed to load projects
          </p>
          <p className="text-gray-600 text-sm">{error}</p>
        </div>
      </div>
    );
  }

  // Empty state
  if (!projects || projects.length === 0) {
    return (
      <div className="relative w-full h-[220px] flex items-center justify-center">
        <div className="text-center">
          <p className="text-gray-500 text-base mb-1">No projects available</p>
          <p className="text-gray-400 text-sm">Check back soon for updates!</p>
        </div>
      </div>
    );
  }

  return (
    <div className="w-full py-0 my-0">
      {/* Compact 3D Stage */}
      <div
        className="relative w-full h-[350px] md:h-[385px] overflow-hidden"
        onTouchStart={handleTouchStart}
        onTouchMove={handleTouchMove}
        onTouchEnd={handleTouchEnd}
      >
        <NavigationArrows
          onPrevious={handlePrevious}
          onNext={handleNext}
          totalItems={projects.length}
          currentIndex={activeIndex}
        />

        {/* Cards Container */}
        <div className="relative w-full h-full perspective-1000">
          {projects.map((project, index) => {
            const position = getCardPosition(index, activeIndex, projects.length);
            const isActive = index === activeIndex;

            return (
              <Card
                key={project._id}
                project={project}
                position={position}
                isActive={isActive}
                isMobile={isMobile}
                onClick={handleProjectClick}
                onFocus={() => setActiveIndex(index)}
              />
            );
          })}
        </div>
      </div>

      {/* Compact Controls / Pagination Bar */}
      <div className="flex items-center justify-center gap-3 pt-1 pb-0">
        <div className="flex items-center gap-1.5">
          {projects.map((project, idx) => (
            <button
              key={project._id}
              type="button"
              onClick={() => setActiveIndex(idx)}
              aria-label={`Go to project ${idx + 1}: ${project.title}`}
              className={`h-2 rounded-full transition-all duration-300 ${
                idx === activeIndex
                  ? 'w-6 bg-gradient-to-r from-neon-pink to-neon-purple'
                  : 'w-2 bg-gray-300 hover:bg-gray-400'
              }`}
            />
          ))}
        </div>
        <span className="hidden sm:inline text-xs text-gray-400">
          • Use ← → or click any card
        </span>
      </div>
    </div>
  );
}
