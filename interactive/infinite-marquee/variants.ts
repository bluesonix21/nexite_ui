/**
 * @fileoverview Infinite Marquee variants configuration
 * Style presets for auto-scrolling content strips
 */

import { MarqueeVariants, MarqueeVariant, MarqueeStyle, MarqueeSpeed } from './types';

/**
 * Layout variants for different marquee presentations
 */
export const layoutVariants: Record<MarqueeVariant, any> = {
  logos: {
    container: 'w-full',
    track: 'flex items-center',
    item: 'flex-shrink-0',
    gradient: 'pointer-events-none'
  },
  
  testimonials: {
    container: 'w-full py-8',
    track: 'flex items-center',
    item: 'flex-shrink-0',
    gradient: 'pointer-events-none'
  },
  
  text: {
    container: 'w-full',
    track: 'flex items-center whitespace-nowrap',
    item: 'flex-shrink-0',
    gradient: 'pointer-events-none'
  },
  
  mixed: {
    container: 'w-full',
    track: 'flex items-center',
    item: 'flex-shrink-0',
    gradient: 'pointer-events-none'
  },
  
  cards: {
    container: 'w-full py-4',
    track: 'flex items-stretch',
    item: 'flex-shrink-0',
    gradient: 'pointer-events-none'
  },
  
  minimal: {
    container: 'w-full',
    track: 'flex items-center',
    item: 'flex-shrink-0 opacity-70 hover:opacity-100',
    gradient: 'pointer-events-none'
  },
  
  gradient: {
    container: 'w-full relative',
    track: 'flex items-center',
    item: 'flex-shrink-0',
    gradient: 'bg-gradient-to-r from-transparent via-white to-transparent dark:via-gray-900'
  }
};

/**
 * Style variants for visual appearance
 */
export const styleVariants: Record<MarqueeStyle, any> = {
  modern: {
    container: '',
    track: '',
    item: 'transition-all duration-300',
    text: 'text-gray-900 dark:text-white',
    accent: 'text-blue-500'
  },
  
  classic: {
    container: 'border-y border-gray-200 dark:border-gray-800',
    track: '',
    item: '',
    text: 'text-gray-800 dark:text-gray-200',
    accent: 'text-gray-600'
  },
  
  bold: {
    container: 'bg-black text-white dark:bg-white dark:text-black',
    track: '',
    item: 'font-bold uppercase tracking-wider',
    text: 'text-white dark:text-black',
    accent: 'text-yellow-400'
  },
  
  subtle: {
    container: '',
    track: '',
    item: 'opacity-60 hover:opacity-100 transition-opacity',
    text: 'text-gray-600 dark:text-gray-400',
    accent: 'text-gray-500'
  },
  
  neon: {
    container: 'bg-black',
    track: '',
    item: 'text-glow neon-effect',
    text: 'text-cyan-400',
    accent: 'text-pink-400'
  },
  
  glassmorphic: {
    container: 'backdrop-blur-lg bg-white/10 dark:bg-black/10',
    track: '',
    item: 'backdrop-blur-sm',
    text: 'text-gray-900 dark:text-white',
    accent: 'text-blue-400'
  }
};

/**
 * Speed presets (pixels per second)
 */
export const speedVariants: Record<MarqueeSpeed, number> = {
  slow: 20,
  normal: 40,
  fast: 60,
  custom: 40 // Default for custom
};

/**
 * Gap size variants
 */
export const gapVariants = {
  none: 'gap-0',
  tight: 'gap-4',
  normal: 'gap-8',
  relaxed: 'gap-12',
  loose: 'gap-16'
};

/**
 * Size variants for marquee height
 */
export const sizeVariants = {
  sm: 'h-16 md:h-20',
  md: 'h-20 md:h-24 lg:h-28',
  lg: 'h-28 md:h-32 lg:h-36',
  xl: 'h-36 md:h-40 lg:h-48',
  auto: 'h-auto'
};

/**
 * Complete variants export
 */
export const marqueeVariants: MarqueeVariants = {
  layout: layoutVariants as any,
  style: styleVariants,
  speed: speedVariants,
  gap: gapVariants
};