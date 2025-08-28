/**
 * @fileoverview Bento Grid Gallery variants configuration
 * Style presets for magazine-style grid layouts
 */

import { BentoGridVariants, BentoVariant, BentoStyle, BentoAnimation } from './types';

/**
 * Layout variants for different grid presentations
 */
export const layoutVariants: Record<BentoVariant, any> = {
  magazine: {
    container: 'w-full',
    grid: 'grid-flow-dense',
    item: 'transform-gpu',
    overlay: 'backdrop-blur-sm',
    content: 'z-10 relative'
  },
  
  mosaic: {
    container: 'w-full overflow-hidden',
    grid: 'auto-rows-[200px] md:auto-rows-[250px] lg:auto-rows-[300px]',
    item: 'transform-gpu perspective-1000',
    overlay: 'backdrop-blur-md',
    content: 'z-20 relative'
  },
  
  featured: {
    container: 'w-full',
    grid: 'grid-flow-row',
    item: 'transition-all duration-300',
    overlay: 'backdrop-blur-sm',
    content: 'z-10 relative'
  },
  
  balanced: {
    container: 'w-full',
    grid: 'auto-rows-fr',
    item: 'aspect-square',
    overlay: 'backdrop-blur-sm',
    content: 'z-10 relative'
  },
  
  cascade: {
    container: 'w-full',
    grid: 'columns-1 md:columns-2 lg:columns-3 xl:columns-4 gap-4',
    item: 'break-inside-avoid mb-4',
    overlay: 'backdrop-blur-sm',
    content: 'z-10 relative'
  },
  
  minimal: {
    container: 'w-full',
    grid: 'gap-8 lg:gap-12',
    item: 'shadow-sm hover:shadow-xl',
    overlay: 'bg-white/95 dark:bg-black/95',
    content: 'z-10 relative'
  },
  
  compact: {
    container: 'w-full',
    grid: 'gap-2 lg:gap-3',
    item: 'rounded-lg overflow-hidden',
    overlay: 'backdrop-blur-sm',
    content: 'z-10 relative'
  },
  
  editorial: {
    container: 'w-full bg-gray-50 dark:bg-gray-900',
    grid: 'gap-px bg-gray-200 dark:bg-gray-800',
    item: 'bg-white dark:bg-gray-900',
    overlay: 'bg-gradient-to-t from-black/80 to-transparent',
    content: 'z-10 relative'
  }
};

/**
 * Style variants for visual appearance
 */
export const styleVariants: Record<BentoStyle, any> = {
  modern: {
    container: 'bg-white dark:bg-gray-950',
    item: 'rounded-xl lg:rounded-2xl overflow-hidden shadow-lg hover:shadow-2xl transition-shadow duration-300',
    overlay: 'bg-gradient-to-t from-black/70 via-black/30 to-transparent',
    text: 'text-white',
    accent: 'bg-blue-500'
  },
  
  glassmorphic: {
    container: 'bg-gradient-to-br from-gray-50 to-gray-100 dark:from-gray-900 dark:to-gray-950',
    item: 'rounded-2xl overflow-hidden backdrop-blur-xl bg-white/10 dark:bg-white/5 border border-white/20 dark:border-white/10',
    overlay: 'backdrop-blur-xl bg-gradient-to-t from-white/40 to-transparent dark:from-black/40',
    text: 'text-gray-900 dark:text-white',
    accent: 'bg-gradient-to-r from-purple-500 to-pink-500'
  },
  
  brutalist: {
    container: 'bg-yellow-50 dark:bg-gray-950',
    item: 'border-4 border-black dark:border-white shadow-[8px_8px_0px_0px_rgba(0,0,0,1)] dark:shadow-[8px_8px_0px_0px_rgba(255,255,255,1)] hover:shadow-[12px_12px_0px_0px_rgba(0,0,0,1)] dark:hover:shadow-[12px_12px_0px_0px_rgba(255,255,255,1)]',
    overlay: 'bg-black dark:bg-white text-white dark:text-black',
    text: 'font-mono uppercase',
    accent: 'bg-red-500'
  },
  
  neomorphic: {
    container: 'bg-gray-100 dark:bg-gray-900',
    item: 'rounded-2xl bg-gray-100 dark:bg-gray-900 shadow-[20px_20px_60px_#bebebe,-20px_-20px_60px_#ffffff] dark:shadow-[20px_20px_60px_#1a1a1a,-20px_-20px_60px_#2a2a2a]',
    overlay: 'bg-white/80 dark:bg-black/80 backdrop-blur-sm',
    text: 'text-gray-800 dark:text-gray-200',
    accent: 'bg-gradient-to-r from-blue-400 to-purple-400'
  },
  
  flat: {
    container: 'bg-white dark:bg-gray-900',
    item: 'rounded-lg overflow-hidden bg-gray-100 dark:bg-gray-800',
    overlay: 'bg-primary/90',
    text: 'text-gray-900 dark:text-white',
    accent: 'bg-primary'
  },
  
  material: {
    container: 'bg-gray-50 dark:bg-gray-900',
    item: 'rounded-lg overflow-hidden shadow-md hover:shadow-xl transition-all duration-200 hover:-translate-y-1',
    overlay: 'bg-gradient-to-t from-black/60 to-transparent',
    text: 'text-white',
    accent: 'bg-indigo-500'
  },
  
  organic: {
    container: 'bg-gradient-to-br from-green-50 to-blue-50 dark:from-gray-900 dark:to-gray-950',
    item: 'rounded-[2rem] overflow-hidden shadow-xl hover:shadow-2xl transition-all duration-500 hover:scale-[1.02]',
    overlay: 'bg-gradient-to-br from-green-500/20 to-blue-500/20 backdrop-blur-md',
    text: 'text-gray-900 dark:text-white',
    accent: 'bg-gradient-to-r from-green-400 to-blue-400'
  },
  
  cyberpunk: {
    container: 'bg-black',
    item: 'clip-path-polygon-[0_0,100%_0,100%_calc(100%-20px),calc(100%-20px)_100%,0_100%] border-2 border-cyan-500 shadow-[0_0_20px_rgba(0,255,255,0.5)] hover:shadow-[0_0_40px_rgba(0,255,255,0.8)]',
    overlay: 'bg-gradient-to-t from-purple-900/90 via-pink-900/50 to-transparent',
    text: 'text-cyan-300 font-mono',
    accent: 'bg-gradient-to-r from-cyan-500 to-purple-500'
  }
};

/**
 * Animation variants
 */
export const animationVariants: Record<BentoAnimation, any> = {
  subtle: {
    container: '',
    item: 'transition-transform duration-300 hover:scale-[1.02]',
    overlay: 'transition-opacity duration-300'
  },
  
  dynamic: {
    container: '',
    item: 'transition-all duration-500 hover:scale-105 hover:rotate-1',
    overlay: 'transition-all duration-500'
  },
  
  smooth: {
    container: '',
    item: 'transition-all duration-700 ease-in-out hover:scale-[1.03]',
    overlay: 'transition-all duration-700 ease-in-out'
  },
  
  bouncy: {
    container: '',
    item: 'transition-transform duration-300 hover:scale-110 hover:-rotate-2 hover:animate-bounce',
    overlay: 'transition-opacity duration-300'
  },
  
  glitch: {
    container: '',
    item: 'hover:animate-glitch',
    overlay: 'hover:animate-pulse'
  },
  
  morphing: {
    container: '',
    item: 'transition-all duration-500 hover:rounded-[3rem] hover:scale-105',
    overlay: 'transition-all duration-500'
  },
  
  parallax: {
    container: 'perspective-1000',
    item: 'transform-gpu transition-transform duration-700 hover:translateZ-10',
    overlay: 'transition-opacity duration-700'
  },
  
  none: {
    container: '',
    item: '',
    overlay: ''
  }
};

/**
 * Gap size variants
 */
export const gapVariants = {
  none: 'gap-0',
  tight: 'gap-2',
  normal: 'gap-4 lg:gap-6',
  relaxed: 'gap-6 lg:gap-8',
  loose: 'gap-8 lg:gap-12'
};

/**
 * Overlay style presets
 */
export const overlayStyles = {
  none: '',
  dark: 'bg-black/60',
  light: 'bg-white/60',
  gradient: 'bg-gradient-to-t from-black/80 via-black/40 to-transparent'
};

/**
 * Item animation classes
 */
export const itemAnimations = {
  zoom: 'hover:scale-105',
  slide: 'hover:translate-x-2',
  fade: 'hover:opacity-90',
  parallax: 'hover:translateZ-10'
};

/**
 * Complete variants export
 */
export const bentoGridVariants: BentoGridVariants = {
  layout: layoutVariants as any,
  style: styleVariants,
  animation: animationVariants,
  gap: gapVariants
};