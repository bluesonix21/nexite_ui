/**
 * @fileoverview Before/After Slider variants configuration
 * Style presets for comparison sliders
 */

import { BeforeAfterVariants, BeforeAfterVariant, BeforeAfterStyle, HandleStyle } from './types';

/**
 * Layout variants for different slider presentations
 */
export const layoutVariants: Record<BeforeAfterVariant, any> = {
  standard: {
    container: 'relative',
    wrapper: 'w-full',
    before: 'select-none pointer-events-none',
    after: 'select-none pointer-events-none',
    handle: 'z-30',
    label: 'px-3 py-1 rounded-full text-sm font-medium'
  },
  
  minimal: {
    container: 'relative',
    wrapper: 'w-full',
    before: 'select-none pointer-events-none',
    after: 'select-none pointer-events-none',
    handle: 'z-30 opacity-50 hover:opacity-100 transition-opacity',
    label: 'px-2 py-1 text-xs font-medium'
  },
  
  detailed: {
    container: 'relative',
    wrapper: 'w-full',
    before: 'select-none pointer-events-none',
    after: 'select-none pointer-events-none',
    handle: 'z-30',
    label: 'px-4 py-2 rounded-lg text-sm font-semibold shadow-lg'
  },
  
  split: {
    container: 'relative',
    wrapper: 'w-full',
    before: 'select-none pointer-events-none',
    after: 'select-none pointer-events-none transition-all duration-300',
    handle: 'z-30',
    label: 'px-3 py-1 rounded text-sm'
  },
  
  overlay: {
    container: 'relative',
    wrapper: 'w-full',
    before: 'select-none pointer-events-none opacity-50',
    after: 'select-none pointer-events-none',
    handle: 'z-30',
    label: 'px-3 py-1 rounded-full backdrop-blur-sm'
  },
  
  spotlight: {
    container: 'relative',
    wrapper: 'w-full',
    before: 'select-none pointer-events-none filter brightness-50',
    after: 'select-none pointer-events-none',
    handle: 'z-30 mix-blend-screen',
    label: 'px-3 py-1 rounded-full'
  },
  
  reveal: {
    container: 'relative overflow-hidden',
    wrapper: 'w-full',
    before: 'select-none pointer-events-none',
    after: 'select-none pointer-events-none transition-all duration-500',
    handle: 'z-30',
    label: 'px-3 py-1 rounded-lg'
  }
};

/**
 * Style variants for visual appearance
 */
export const styleVariants: Record<BeforeAfterStyle, any> = {
  modern: {
    container: '',
    handle: 'bg-white shadow-lg',
    labelBefore: 'bg-gray-900 text-white',
    labelAfter: 'bg-white text-gray-900',
    accent: 'bg-blue-500'
  },
  
  classic: {
    container: 'border-2 border-gray-300',
    handle: 'bg-gray-800',
    labelBefore: 'bg-black text-white',
    labelAfter: 'bg-white text-black border border-gray-300',
    accent: 'bg-gray-600'
  },
  
  elegant: {
    container: '',
    handle: 'bg-gradient-to-b from-white to-gray-100',
    labelBefore: 'bg-gradient-to-r from-purple-600 to-blue-600 text-white',
    labelAfter: 'bg-gradient-to-r from-blue-600 to-cyan-600 text-white',
    accent: 'bg-gradient-to-r from-purple-500 to-cyan-500'
  },
  
  bold: {
    container: 'ring-4 ring-yellow-400',
    handle: 'bg-yellow-400',
    labelBefore: 'bg-red-600 text-white font-bold uppercase tracking-wider',
    labelAfter: 'bg-green-600 text-white font-bold uppercase tracking-wider',
    accent: 'bg-yellow-400'
  },
  
  minimal: {
    container: '',
    handle: 'bg-gray-400/50',
    labelBefore: 'text-gray-700 bg-white/80',
    labelAfter: 'text-gray-700 bg-white/80',
    accent: 'bg-gray-400'
  },
  
  glassmorphic: {
    container: '',
    handle: 'backdrop-blur-lg bg-white/30 border border-white/50',
    labelBefore: 'backdrop-blur-lg bg-black/30 text-white border border-white/20',
    labelAfter: 'backdrop-blur-lg bg-white/30 text-white border border-white/20',
    accent: 'bg-gradient-to-r from-white/30 to-white/10'
  },
  
  neon: {
    container: 'ring-2 ring-cyan-400 shadow-[0_0_20px_rgba(0,255,255,0.5)]',
    handle: 'bg-cyan-400 shadow-[0_0_20px_rgba(0,255,255,0.8)]',
    labelBefore: 'bg-purple-600 text-cyan-300 shadow-[0_0_10px_rgba(147,51,234,0.8)]',
    labelAfter: 'bg-pink-600 text-cyan-300 shadow-[0_0_10px_rgba(236,72,153,0.8)]',
    accent: 'bg-gradient-to-r from-cyan-400 to-purple-400'
  }
};

/**
 * Handle style configurations
 */
export const handleStyles: Record<HandleStyle, any> = {
  line: {
    wrapper: 'flex items-center justify-center',
    line: 'w-0.5 h-full bg-white shadow-lg',
    arrows: '',
    custom: ''
  },
  
  circle: {
    wrapper: 'flex items-center justify-center',
    inner: 'w-10 h-10 bg-white rounded-full shadow-lg flex items-center justify-center ring-2 ring-white/50',
    arrows: '',
    custom: ''
  },
  
  arrow: {
    wrapper: 'flex items-center justify-center',
    line: 'w-0.5 h-full bg-white/80',
    arrows: 'absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 flex flex-col items-center gap-6 text-white',
    custom: ''
  },
  
  custom: {
    wrapper: 'flex items-center justify-center',
    custom: 'flex items-center justify-center',
    line: '',
    arrows: ''
  }
};

/**
 * Aspect ratio classes
 */
export const aspectRatios = {
  'square': 'aspect-square',
  '16:9': 'aspect-video',
  '4:3': 'aspect-4/3',
  '21:9': 'aspect-[21/9]',
  'auto': ''
};

/**
 * Border radius classes
 */
export const roundedClasses = {
  'none': '',
  'sm': 'rounded-sm',
  'md': 'rounded-md',
  'lg': 'rounded-lg',
  'xl': 'rounded-xl',
  '2xl': 'rounded-2xl',
  'full': 'rounded-full'
};

/**
 * Shadow classes
 */
export const shadowClasses = {
  'none': '',
  'sm': 'shadow-sm',
  'md': 'shadow-md',
  'lg': 'shadow-lg',
  'xl': 'shadow-xl',
  '2xl': 'shadow-2xl'
};

/**
 * Complete variants export
 */
export const beforeAfterVariants: BeforeAfterVariants = {
  layout: layoutVariants as any,
  style: styleVariants,
  handle: handleStyles
};