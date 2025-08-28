/**
 * @fileoverview Animated Counter variants configuration
 * Style presets for numerical animations
 */

import { AnimatedCounterVariants, CounterVariant, CounterStyle, AnimationEasing, TriggerType } from './types';

/**
 * Layout variants for different counter presentations
 */
export const layoutVariants: Record<CounterVariant, any> = {
  single: {
    container: 'flex items-center justify-center',
    item: 'text-center',
    number: 'block',
    label: 'block mt-2',
    description: 'block mt-1',
    icon: 'mb-4',
    progress: 'mt-4'
  },
  
  inline: {
    container: 'flex flex-wrap items-center justify-center gap-8',
    item: 'flex items-center gap-3',
    number: 'inline-block',
    label: 'inline-block',
    description: 'hidden',
    icon: '',
    progress: ''
  },
  
  grid: {
    container: 'grid gap-6',
    item: 'text-center p-6',
    number: 'block',
    label: 'block mt-3',
    description: 'block mt-2',
    icon: 'mb-4',
    progress: 'mt-4'
  },
  
  cards: {
    container: 'grid gap-6',
    item: 'bg-white dark:bg-gray-800 rounded-xl p-6 shadow-lg text-center',
    number: 'block',
    label: 'block mt-3',
    description: 'block mt-2',
    icon: 'mb-4',
    progress: 'mt-4'
  },
  
  stacked: {
    container: 'space-y-6',
    item: 'flex items-center justify-between p-4',
    number: 'text-right',
    label: 'text-left',
    description: 'text-left text-sm mt-1',
    icon: 'mr-4',
    progress: 'absolute bottom-0 left-0 w-full'
  },
  
  horizontal: {
    container: 'flex overflow-x-auto gap-6 snap-x snap-mandatory pb-4',
    item: 'flex-shrink-0 snap-center text-center min-w-[200px]',
    number: 'block',
    label: 'block mt-2',
    description: 'block mt-1',
    icon: 'mb-3',
    progress: 'mt-3'
  },
  
  circular: {
    container: 'grid gap-8',
    item: 'relative',
    number: 'absolute inset-0 flex items-center justify-center',
    label: 'text-center mt-4',
    description: 'text-center mt-2',
    icon: 'absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2',
    progress: 'svg-circular'
  },
  
  dashboard: {
    container: 'grid gap-4',
    item: 'bg-white dark:bg-gray-800 rounded-lg p-4 flex items-start justify-between',
    number: 'text-2xl font-bold',
    label: 'text-sm text-gray-600 dark:text-gray-400',
    description: 'text-xs text-gray-500 dark:text-gray-500 mt-1',
    icon: 'p-2 rounded-lg bg-gray-100 dark:bg-gray-700',
    progress: 'h-1 bg-gray-200 dark:bg-gray-700 rounded-full mt-3'
  }
};

/**
 * Style variants for visual appearance
 */
export const styleVariants: Record<CounterStyle, any> = {
  modern: {
    container: '',
    heading: 'text-gray-900 dark:text-white',
    item: '',
    number: 'text-gray-900 dark:text-white font-bold',
    label: 'text-gray-700 dark:text-gray-300 font-medium',
    description: 'text-gray-500 dark:text-gray-400',
    icon: 'text-blue-600 dark:text-blue-400',
    progress: 'bg-blue-600 dark:bg-blue-400',
    progressBg: 'bg-gray-200 dark:bg-gray-700'
  },
  
  minimal: {
    container: '',
    heading: 'text-gray-900 dark:text-white',
    item: '',
    number: 'text-gray-900 dark:text-white font-light',
    label: 'text-gray-600 dark:text-gray-400 font-light',
    description: 'text-gray-400 dark:text-gray-500',
    icon: 'text-gray-600 dark:text-gray-400',
    progress: 'bg-gray-900 dark:bg-white',
    progressBg: 'bg-gray-100 dark:bg-gray-800'
  },
  
  bold: {
    container: '',
    heading: 'text-gray-900 dark:text-white font-black',
    item: '',
    number: 'text-gray-900 dark:text-white font-black',
    label: 'text-gray-800 dark:text-gray-200 font-bold uppercase tracking-wider',
    description: 'text-gray-600 dark:text-gray-400 font-semibold',
    icon: 'text-gray-900 dark:text-white',
    progress: 'bg-gray-900 dark:bg-white',
    progressBg: 'bg-gray-300 dark:bg-gray-600'
  },
  
  gradient: {
    container: '',
    heading: 'bg-gradient-to-r from-purple-600 to-pink-600 bg-clip-text text-transparent',
    item: '',
    number: 'bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent font-bold',
    label: 'text-gray-700 dark:text-gray-300',
    description: 'text-gray-500 dark:text-gray-400',
    icon: 'text-purple-600 dark:text-purple-400',
    progress: 'bg-gradient-to-r from-blue-600 to-purple-600',
    progressBg: 'bg-gray-200 dark:bg-gray-700'
  },
  
  neon: {
    container: 'bg-black',
    heading: 'text-transparent bg-gradient-to-r from-cyan-400 to-purple-400 bg-clip-text',
    item: '',
    number: 'text-cyan-400 font-bold text-shadow-neon',
    label: 'text-cyan-300 text-shadow-sm',
    description: 'text-cyan-200/60',
    icon: 'text-cyan-400 drop-shadow-[0_0_10px_rgba(0,255,255,0.8)]',
    progress: 'bg-cyan-400 shadow-[0_0_10px_rgba(0,255,255,0.8)]',
    progressBg: 'bg-gray-900'
  },
  
  retro: {
    container: 'bg-gray-900',
    heading: 'text-green-400 font-mono',
    item: 'font-mono',
    number: 'text-green-400 font-mono font-bold tracking-wider',
    label: 'text-green-500 font-mono uppercase',
    description: 'text-green-600 font-mono text-xs',
    icon: 'text-green-400',
    progress: 'bg-green-400',
    progressBg: 'bg-gray-800'
  },
  
  glassmorphic: {
    container: '',
    heading: 'text-gray-900 dark:text-white',
    item: 'backdrop-blur-xl bg-white/10 dark:bg-white/5 rounded-2xl p-6 border border-white/20 dark:border-white/10',
    number: 'text-white font-bold drop-shadow-lg',
    label: 'text-white/80',
    description: 'text-white/60',
    icon: 'text-white drop-shadow-lg',
    progress: 'bg-white/50',
    progressBg: 'bg-white/10'
  },
  
  brutalist: {
    container: '',
    heading: 'text-black dark:text-white font-black uppercase',
    item: 'bg-yellow-400 border-4 border-black dark:border-white p-4',
    number: 'text-black dark:text-white font-black',
    label: 'text-black dark:text-white font-bold uppercase',
    description: 'text-black dark:text-white font-medium',
    icon: 'text-black dark:text-white',
    progress: 'bg-black dark:bg-white',
    progressBg: 'bg-transparent border-2 border-black dark:border-white'
  }
};

/**
 * Animation easing functions
 */
export const easingFunctions: Record<AnimationEasing, string> = {
  linear: 'linear',
  easeIn: 'cubic-bezier(0.42, 0, 1, 1)',
  easeOut: 'cubic-bezier(0, 0, 0.58, 1)',
  easeInOut: 'cubic-bezier(0.42, 0, 0.58, 1)',
  bounce: 'cubic-bezier(0.68, -0.55, 0.265, 1.55)',
  elastic: 'cubic-bezier(0.68, -0.55, 0.265, 1.55)',
  exponential: 'cubic-bezier(0.95, 0.05, 0.795, 0.035)',
  custom: 'cubic-bezier(0.4, 0, 0.2, 1)'
};

/**
 * Trigger configurations
 */
export const triggerConfigs: Record<TriggerType, any> = {
  viewport: {
    observer: true,
    threshold: 0.5,
    rootMargin: '0px'
  },
  immediate: {
    delay: 0,
    autoStart: true
  },
  hover: {
    event: 'mouseenter',
    reset: true
  },
  click: {
    event: 'click',
    reset: true
  },
  delay: {
    delay: 1000,
    autoStart: true
  },
  scroll: {
    scrollTrigger: true,
    scrollPosition: 0.5
  },
  manual: {
    autoStart: false,
    controlled: true
  }
};

/**
 * Number size classes
 */
export const numberSizes = {
  sm: 'text-2xl',
  md: 'text-3xl lg:text-4xl',
  lg: 'text-4xl lg:text-5xl',
  xl: 'text-5xl lg:text-6xl',
  '2xl': 'text-6xl lg:text-7xl',
  '3xl': 'text-7xl lg:text-8xl'
};

/**
 * Icon size classes
 */
export const iconSizes = {
  sm: 'w-6 h-6',
  md: 'w-8 h-8',
  lg: 'w-12 h-12',
  xl: 'w-16 h-16'
};

/**
 * Gap classes
 */
export const gapClasses = {
  none: 'gap-0',
  tight: 'gap-2',
  normal: 'gap-4 lg:gap-6',
  relaxed: 'gap-6 lg:gap-8',
  loose: 'gap-8 lg:gap-12'
};

/**
 * Progress height classes
 */
export const progressHeights = {
  thin: 'h-1',
  medium: 'h-2',
  thick: 'h-3'
};

/**
 * Grid column classes
 */
export const gridColumns = {
  2: 'grid-cols-1 md:grid-cols-2',
  3: 'grid-cols-1 md:grid-cols-2 lg:grid-cols-3',
  4: 'grid-cols-1 md:grid-cols-2 lg:grid-cols-4',
  5: 'grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5',
  6: 'grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-6'
};

/**
 * Complete variants export
 */
export const animatedCounterVariants: AnimatedCounterVariants = {
  layout: layoutVariants as any,
  style: styleVariants,
  easing: easingFunctions,
  trigger: triggerConfigs
};