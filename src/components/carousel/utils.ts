/**
 * Carousel Utilities
 *
 * Helper functions for calculating card positions and transforms
 * in the 3D carousel layout.
 */

import type { Project } from '@/types/portfolio';

export type CardPosition =
  | 'hidden-left'
  | 'left-2'
  | 'left-1'
  | 'center'
  | 'right-1'
  | 'right-2'
  | 'hidden-right';

/**
 * Compute shortest circular offset from activeIndex to index.
 */
export function getCircularOffset(
  index: number,
  activeIndex: number,
  total: number
): number {
  if (total <= 0) return 0;
  let diff = index - activeIndex;
  const half = total / 2;
  if (diff > half) diff -= total;
  if (diff < -half) diff += total;
  return diff;
}

/**
 * Get the card position based on index relative to active index (circular).
 */
export function getCardPosition(
  index: number,
  activeIndex: number,
  total = 5
): CardPosition {
  const diff = total > 0 ? getCircularOffset(index, activeIndex, total) : index - activeIndex;

  if (diff <= -3) return 'hidden-left';
  if (diff === -2) return 'left-2';
  if (diff === -1) return 'left-1';
  if (diff === 0) return 'center';
  if (diff === 1) return 'right-1';
  if (diff === 2) return 'right-2';
  return 'hidden-right';
}

/**
 * Check if a card should be visible based on its position.
 */
export function isCardVisible(position: CardPosition): boolean {
  return position !== 'hidden-left' && position !== 'hidden-right';
}

/**
 * Calculate X position for a card based on its position.
 * Uses responsive spacing for different screen sizes.
 */
export function getCardXPosition(position: CardPosition, isMobile = false): number {
  const spacing = isMobile ? 48 : 300;

  switch (position) {
    case 'hidden-left':
      return -spacing * 2.5;
    case 'left-2':
      return isMobile ? -spacing * 1.6 : -spacing * 1.75;
    case 'left-1':
      return -spacing;
    case 'center':
      return 0;
    case 'right-1':
      return spacing;
    case 'right-2':
      return isMobile ? spacing * 1.6 : spacing * 1.75;
    case 'hidden-right':
      return spacing * 2.5;
    default:
      return 0;
  }
}

/**
 * Calculate scale for a card based on its position.
 */
export function getCardScale(position: CardPosition): number {
  switch (position) {
    case 'center':
      return 1;
    case 'left-1':
    case 'right-1':
      return 0.86;
    case 'left-2':
    case 'right-2':
      return 0.72;
    case 'hidden-left':
    case 'hidden-right':
      return 0.6;
    default:
      return 1;
  }
}

/**
 * Calculate opacity for a card based on its position.
 */
export function getCardOpacity(position: CardPosition): number {
  switch (position) {
    case 'center':
      return 1;
    case 'left-1':
    case 'right-1':
      return 0.82;
    case 'left-2':
    case 'right-2':
      return 0.45;
    case 'hidden-left':
    case 'hidden-right':
      return 0;
    default:
      return 1;
  }
}

/**
 * Calculate Y rotation for a card based on its position.
 */
export function getCardRotateY(position: CardPosition): number {
  switch (position) {
    case 'hidden-left':
    case 'left-2':
      return -16;
    case 'left-1':
      return -8;
    case 'center':
      return 0;
    case 'right-1':
      return 8;
    case 'right-2':
    case 'hidden-right':
      return 16;
    default:
      return 0;
  }
}

/**
 * Get z-index for a card based on its position.
 */
export function getCardZIndex(position: CardPosition): number {
  switch (position) {
    case 'center':
      return 50;
    case 'left-1':
    case 'right-1':
      return 40;
    case 'left-2':
    case 'right-2':
      return 30;
    default:
      return 10;
  }
}

/**
 * Prepare carousel data with positions.
 */
export function prepareCarouselData(projects: Project[], activeIndex: number) {
  const total = projects.length;
  return projects.map((project, index) => {
    const position = getCardPosition(index, activeIndex, total);
    return {
      project,
      position,
      isActive: index === activeIndex,
      x: getCardXPosition(position),
      scale: getCardScale(position),
      opacity: getCardOpacity(position),
      rotateY: getCardRotateY(position),
      zIndex: getCardZIndex(position),
    };
  });
}

/**
 * Get the next active index (with wrapping).
 */
export function getNextIndex(currentIndex: number, total: number): number {
  if (total <= 0) return 0;
  return (currentIndex + 1) % total;
}

/**
 * Get the previous active index (with wrapping).
 */
export function getPreviousIndex(currentIndex: number, total: number): number {
  if (total <= 0) return 0;
  return (currentIndex - 1 + total) % total;
}

/**
 * Clamp index to valid range.
 */
export function clampIndex(index: number, total: number): number {
  if (total === 0) return 0;
  return ((index % total) + total) % total;
}

export default {
  getCircularOffset,
  getCardPosition,
  isCardVisible,
  getCardXPosition,
  getCardScale,
  getCardOpacity,
  getCardRotateY,
  getCardZIndex,
  prepareCarouselData,
  getNextIndex,
  getPreviousIndex,
  clampIndex,
};
