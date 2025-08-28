/**
 * @fileoverview Scroll Progress variants configuration
 * Style presets for scroll indicators
 */

import { ScrollProgressVariants, ProgressPosition, ProgressStyle, AnimationType } from './types';

/**
 * Position variants for progress bar placement
 */
export const positionVariants: Record<ProgressPosition, any> = {
  top: {
    container: 'fixed top-0 left-0 right-0 z-50',
    bar: 'h-full',
    text: 'absolute right-4 top-1/2 -translate-y-1/2',
    milestone: 'absolute top-full mt-2',
    section: 'h-full',
    orientation: 'horizontal'
  },
  
  bottom: {
    container: 'fixed bottom-0 left-0 right-0 z-50',
    bar: 'h-full',
    text: 'absolute right-4 top-1/2 -translate-y-1/2',
    milestone: 'absolute bottom-full mb-2',
    section: 'h-full',
    orientation: 'horizontal'
  },
  
  left: {
    container: 'fixed left-0 top-0 bottom-0 z-50',
    bar: 'w-full',
    text: 'absolute left-1/2 -translate-x-1/2 bottom-4 -rotate-90 origin-center',
    milestone: 'absolute left-full ml-2',
    section: 'w-full',
    orientation: 'vertical'
  },
  
  right: {
    container: 'fixed right-0 top-0 bottom-0 z-50',
    bar: 'w-full',
    text: 'absolute right-1/2 translate-x-1/2 bottom-4 rotate-90 origin-center',
    milestone: 'absolute right-full mr-2',
    section: 'w-full',
    orientation: 'vertical'
  },
  
  circular: {
    container: 'fixed bottom-8 right-8 z-50',
    bar: '',
    text: 'absolute inset-0 flex items-center justify-center',
    milestone: '',
    section: '',
    orientation: 'circular'
  },
  
  custom: {
    container: '',
    bar: '',
    text: '',
    milestone: '',
    section: '',
    orientation: 'custom'
  }
};

/**
 * Style variants for visual appearance
 */
export const styleVariants: Record<ProgressStyle, any> = {
  linear: {
    container: 'bg-gray-200 dark:bg-gray-800',
    bar: 'bg-blue-600 dark:bg-blue-400 transition-all duration-300',
    text: 'text-xs font-medium text-gray-700 dark:text-gray-300',
    milestone: 'bg-blue-600 dark:bg-blue-400 rounded-full',
    section: 'transition-all duration-300',
    shadow: '',
    glow: ''
  },
  
  gradient: {
    container: 'bg-gray-200 dark:bg-gray-800',
    bar: 'bg-gradient-to-r from-purple-600 via-blue-600 to-cyan-600 transition-all duration-300',
    text: 'text-xs font-medium text-white drop-shadow-sm',
    milestone: 'bg-white rounded-full shadow-lg',
    section: 'transition-all duration-300',
    shadow: '',
    glow: ''
  },
  
  segmented: {
    container: 'bg-gray-200 dark:bg-gray-800 flex gap-1',
    bar: 'bg-blue-600 dark:bg-blue-400 transition-all duration-300',
    text: 'text-xs font-medium text-gray-700 dark:text-gray-300',
    milestone: 'bg-blue-600 dark:bg-blue-400',
    section: 'bg-gray-300 dark:bg-gray-700 transition-all duration-300',
    shadow: '',
    glow: ''
  },
  
  dots: {
    container: 'flex items-center justify-center gap-2',
    bar: '',
    text: 'text-xs font-medium text-gray-700 dark:text-gray-300 ml-3',
    milestone: 'w-2 h-2 rounded-full bg-gray-400 dark:bg-gray-600 transition-all duration-300',
    section: 'w-3 h-3 rounded-full bg-blue-600 dark:bg-blue-400 scale-125',
    shadow: '',
    glow: ''
  },
  
  waves: {
    container: 'bg-gradient-to-r from-blue-100 to-purple-100 dark:from-blue-900 dark:to-purple-900',
    bar: 'bg-gradient-to-r from-blue-500 to-purple-500 transition-all duration-500',
    text: 'text-xs font-bold text-white',
    milestone: 'bg-white rounded-full shadow-xl',
    section: 'transition-all duration-500',
    shadow: '',
    glow: '',
    wave: 'absolute inset-0 opacity-50'
  },
  
  glow: {
    container: 'bg-black',
    bar: 'bg-gradient-to-r from-cyan-400 to-purple-400 transition-all duration-300',
    text: 'text-xs font-bold text-cyan-400',
    milestone: 'bg-cyan-400 rounded-full',
    section: 'transition-all duration-300',
    shadow: 'shadow-[0_0_20px_rgba(6,182,212,0.8)]',
    glow: 'filter drop-shadow-[0_0_10px_rgba(6,182,212,0.8)]'
  },
  
  neon: {
    container: 'bg-gray-900',
    bar: 'bg-gradient-to-r from-pink-500 via-purple-500 to-indigo-500 transition-all duration-300',
    text: 'text-xs font-bold text-pink-400 text-shadow-neon',
    milestone: 'bg-pink-500 rounded-full',
    section: 'transition-all duration-300',
    shadow: 'shadow-[0_0_30px_rgba(236,72,153,0.8)]',
    glow: 'filter drop-shadow-[0_0_15px_rgba(236,72,153,0.8)]'
  },
  
  minimal: {
    container: 'bg-transparent',
    bar: 'bg-gray-900 dark:bg-white transition-all duration-200',
    text: 'hidden',
    milestone: 'bg-gray-900 dark:bg-white rounded-full',
    section: 'transition-all duration-200',
    shadow: '',
    glow: ''
  }
};

/**
 * Animation configurations
 */
export const animationConfigs: Record<AnimationType, string> = {
  smooth: 'transition-all duration-300 ease-out',
  spring: 'transition-all duration-500 cubic-bezier(0.68, -0.55, 0.265, 1.55)',
  elastic: 'transition-all duration-700 cubic-bezier(0.68, -0.55, 0.265, 1.55)',
  none: ''
};

/**
 * Size classes
 */
export const sizeClasses = {
  thin: {
    horizontal: 'h-1',
    vertical: 'w-1',
    circular: 'w-12 h-12',
    text: 'text-xs'
  },
  medium: {
    horizontal: 'h-2',
    vertical: 'w-2',
    circular: 'w-16 h-16',
    text: 'text-sm'
  },
  thick: {
    horizontal: 'h-3',
    vertical: 'w-3',
    circular: 'w-20 h-20',
    text: 'text-sm'
  },
  'extra-thick': {
    horizontal: 'h-4',
    vertical: 'w-4',
    circular: 'w-24 h-24',
    text: 'text-base'
  }
};

/**
 * Shadow classes
 */
export const shadowClasses = {
  light: 'shadow-sm',
  medium: 'shadow-md',
  heavy: 'shadow-xl'
};

/**
 * Rounded classes
 */
export const roundedClasses = {
  none: '',
  sm: 'rounded-sm',
  md: 'rounded-md',
  lg: 'rounded-lg',
  full: 'rounded-full'
};

/**
 * Default gradient colors
 */
export const defaultGradients = {
  rainbow: ['#FF0080', '#FF8C00', '#FFD700', '#00CED1', '#9370DB'],
  ocean: ['#00C9FF', '#0088CC', '#005299', '#003366', '#001933'],
  sunset: ['#FF512F', '#F09819', '#FFD194', '#FFA751', '#FF6B6B'],
  forest: ['#134E5E', '#71B280', '#88D498', '#A8E6CF', '#C1FCD3'],
  cosmic: ['#667EEA', '#764BA2', '#C471F5', '#FA709A', '#FEE140'],
  monochrome: ['#000000', '#333333', '#666666', '#999999', '#CCCCCC']
};

/**
 * Milestone icon map
 */
export const milestoneIcons = {
  start: '▶',
  quarter: '◆',
  half: '◉',
  threeQuarter: '◆',
  end: '✓',
  chapter: '📖',
  section: '§',
  bookmark: '🔖',
  star: '⭐',
  flag: '🚩'
};

/**
 * Reading time calculation
 */
export const readingTimeConfig = {
  averageWPM: 200,
  minReadTime: 1,
  formatShort: (minutes: number) => `${minutes} min`,
  formatLong: (minutes: number) => `${minutes} minute${minutes !== 1 ? 's' : ''} read`
};

/**
 * Complete variants export
 */
export const scrollProgressVariants: ScrollProgressVariants = {
  position: positionVariants as any,
  style: styleVariants,
  animation: animationConfigs
};