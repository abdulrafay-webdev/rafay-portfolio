'use client';

import { motion } from 'framer-motion';
import { Project } from '@/types/portfolio';
import { cn } from '@/lib/utils';
import {
  CardPosition,
  getCardOpacity,
  getCardRotateY,
  getCardScale,
  getCardXPosition,
  getCardZIndex,
  isCardVisible,
} from './utils';

interface CardProps {
  project: Project;
  position: CardPosition;
  isActive: boolean;
  isMobile?: boolean;
  onClick: (slug: string) => void;
  onFocus?: () => void;
}

export default function Card({
  project,
  position,
  isActive,
  isMobile = false,
  onClick,
  onFocus,
}: CardProps) {
  const isCenter = position === 'center';
  const visible = isCardVisible(position);

  const handleCardClick = () => {
    if (isCenter) {
      onClick(project.slug.current);
    } else if (onFocus) {
      onFocus();
    }
  };

  return (
    <motion.div
      className={cn(
        'absolute top-1/2 left-1/2',
        visible ? 'cursor-pointer' : 'pointer-events-none'
      )}
      style={{
        zIndex: getCardZIndex(position),
        transformStyle: 'preserve-3d',
      }}
      initial={false}
      animate={{
        x: `calc(-50% + ${getCardXPosition(position, isMobile)}px)`,
        y: '-50%',
        scale: getCardScale(position),
        opacity: getCardOpacity(position),
        rotateY: getCardRotateY(position),
      }}
      transition={{
        type: 'spring',
        stiffness: 280,
        damping: 28,
        mass: 0.85,
      }}
      onClick={handleCardClick}
      whileHover={isCenter ? { scale: 1.02 } : visible ? { opacity: 0.95 } : undefined}
      aria-hidden={!visible}
    >
      <div
        className={cn(
          'relative w-[290px] sm:w-[330px] md:w-[370px] bg-white rounded-2xl overflow-hidden',
          'border transition-shadow duration-300',
          isCenter
            ? 'border-neon-pink/60 ring-2 ring-neon-pink/30 shadow-glow-pink-strong'
            : 'border-gray-200 shadow-lg'
        )}
      >
        {/* Thumbnail */}
        <div className="aspect-[16/9] bg-gradient-to-br from-neon-pink/10 via-fuchsia-50 to-neon-purple/10 relative overflow-hidden">
          {project.thumbnail?.asset?.url ? (
            <img
              src={project.thumbnail.asset.url}
              alt={project.thumbnail.alt || project.title}
              className="w-full h-full object-cover transition-transform duration-500 hover:scale-105"
              loading="lazy"
            />
          ) : (
            <div className="w-full h-full flex items-center justify-center">
              <span className="text-4xl font-bold text-gradient-neon">
                {project.title.slice(0, 2).toUpperCase()}
              </span>
            </div>
          )}

          {/* Subtle gradient overlay */}
          <div className="absolute inset-0 bg-gradient-to-t from-black/35 via-transparent to-transparent" />

          {project.featured && (
            <span className="absolute top-3 left-3 px-2.5 py-0.5 text-[11px] font-semibold uppercase tracking-wider rounded-full bg-white/90 text-neon-pink-dark backdrop-blur-sm shadow-sm">
              Featured
            </span>
          )}
        </div>

        {/* Content */}
        <div className="p-4">
          <h3
            className={cn(
              'font-bold mb-1.5 line-clamp-1 transition-colors',
              isCenter ? 'text-lg md:text-xl text-gray-900' : 'text-base text-gray-700'
            )}
          >
            {project.title}
          </h3>

          <p
            className={cn(
              'text-xs md:text-sm mb-3 line-clamp-2 leading-relaxed',
              isCenter ? 'text-gray-600' : 'text-gray-500'
            )}
          >
            {project.shortDescription}
          </p>

          {/* Tags */}
          {project.tags && project.tags.length > 0 && (
            <div className="flex flex-wrap gap-1.5 mb-3">
              {project.tags.slice(0, 3).map((tag: string, index: number) => (
                <span
                  key={index}
                  className="px-2 py-0.5 text-[11px] font-medium rounded-full bg-gray-100 text-gray-700 border border-gray-200/60"
                >
                  {tag}
                </span>
              ))}
              {project.tags.length > 3 && (
                <span className="px-2 py-0.5 text-[11px] font-medium rounded-full bg-gray-100 text-gray-500">
                  +{project.tags.length - 3}
                </span>
              )}
            </div>
          )}

          {/* Action footer */}
          <div className="flex items-center justify-between pt-2 border-t border-gray-100">
            <span
              className={cn(
                'text-xs font-semibold flex items-center gap-1.5',
                isActive ? 'text-neon-pink-dark' : 'text-gray-400'
              )}
            >
              {isCenter ? 'View Case Study' : 'Click to focus'}
              <svg
                xmlns="http://www.w3.org/2000/svg"
                viewBox="0 0 24 24"
                fill="currentColor"
                className="w-3.5 h-3.5"
              >
                <path
                  fillRule="evenodd"
                  d="M12.97 3.97a.75.75 0 0 1 1.06 0l7.5 7.5a.75.75 0 0 1 0 1.06l-7.5 7.5a.75.75 0 1 1-1.06-1.06l6.22-6.22H3a.75.75 0 0 1 0-1.5h16.19l-6.22-6.22a.75.75 0 0 1 0-1.06Z"
                  clipRule="evenodd"
                />
              </svg>
            </span>
          </div>
        </div>
      </div>
    </motion.div>
  );
}
