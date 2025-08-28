/**
 * @fileoverview Parallax Hero variants configuration
 * Style presets for hero sections with parallax effects
 */

import { ParallaxHeroVariants, HeroLayout, HeroStyle } from './types';

/**
 * Layout variants for different hero compositions
 */
export const layoutVariants: Record<HeroLayout, any> = {
  centered: {
    container: 'flex items-center justify-center text-center',
    content: 'max-w-4xl mx-auto px-4',
    title: 'mb-6',
    subtitle: 'mb-4',
    description: 'mb-8 max-w-2xl mx-auto',
    buttons: 'flex flex-wrap gap-4 justify-center',
    overlay: 'absolute inset-0'
  },
  
  split: {
    container: 'grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-12 items-center',
    content: 'px-4 lg:px-8',
    title: 'mb-6',
    subtitle: 'mb-4',
    description: 'mb-8',
    buttons: 'flex flex-wrap gap-4',
    overlay: 'absolute inset-0'
  },
  
  asymmetric: {
    container: 'flex items-center',
    content: 'w-full lg:w-2/3 px-4 lg:px-8',
    title: 'mb-6',
    subtitle: 'mb-4',
    description: 'mb-8 max-w-xl',
    buttons: 'flex flex-wrap gap-4',
    overlay: 'absolute inset-0'
  },
  
  fullscreen: {
    container: 'min-h-screen flex items-center justify-center text-center',
    content: 'max-w-5xl mx-auto px-4',
    title: 'text-4xl lg:text-6xl xl:text-7xl mb-8',
    subtitle: 'text-lg lg:text-xl mb-6',
    description: 'text-lg lg:text-xl mb-10 max-w-3xl mx-auto',
    buttons: 'flex flex-wrap gap-4 justify-center',
    overlay: 'fixed inset-0'
  },
  
  stacked: {
    container: 'flex flex-col justify-center min-h-[600px]',
    content: 'max-w-6xl mx-auto px-4 text-center',
    title: 'mb-8',
    subtitle: 'mb-6',
    description: 'mb-10 max-w-3xl mx-auto',
    buttons: 'flex flex-wrap gap-4 justify-center mb-12',
    overlay: 'absolute inset-0'
  },
  
  diagonal: {
    container: 'relative',
    content: 'relative z-10 px-4 lg:px-8 py-20 lg:py-32',
    title: 'mb-6',
    subtitle: 'mb-4',
    description: 'mb-8 max-w-2xl',
    buttons: 'flex flex-wrap gap-4',
    overlay: 'absolute inset-0 transform -skew-y-6'
  },
  
  circular: {
    container: 'flex items-center justify-center',
    content: 'text-center relative z-10',
    title: 'mb-6',
    subtitle: 'mb-4',
    description: 'mb-8 max-w-xl mx-auto',
    buttons: 'flex flex-wrap gap-4 justify-center',
    overlay: 'absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[150%] h-[150%] rounded-full'
  },
  
  zigzag: {
    container: 'relative',
    content: 'relative z-10 px-4 lg:px-8 py-20',
    title: 'mb-6',
    subtitle: 'mb-4',
    description: 'mb-8 max-w-2xl',
    buttons: 'flex flex-wrap gap-4',
    overlay: 'absolute inset-0'
  }
};

/**
 * Style variants for visual appearance
 */
export const styleVariants: Record<HeroStyle, any> = {
  modern: {
    container: '',
    title: 'text-gray-900 dark:text-white font-bold',
    subtitle: 'text-blue-600 dark:text-blue-400 font-semibold uppercase tracking-wider',
    description: 'text-gray-600 dark:text-gray-400',
    button: {
      primary: 'bg-blue-600 text-white hover:bg-blue-700 px-8 py-3 rounded-lg font-semibold transition-colors',
      secondary: 'bg-gray-200 text-gray-800 hover:bg-gray-300 dark:bg-gray-700 dark:text-gray-200 px-8 py-3 rounded-lg font-semibold transition-colors',
      outline: 'border-2 border-blue-600 text-blue-600 hover:bg-blue-50 dark:hover:bg-blue-900/20 px-8 py-3 rounded-lg font-semibold transition-colors'
    },
    overlay: 'bg-gradient-to-b from-white/90 to-white/70 dark:from-gray-900/90 dark:to-gray-900/70',
    scrollIndicator: 'text-gray-600 dark:text-gray-400'
  },
  
  gradient: {
    container: 'bg-gradient-to-br from-purple-600 via-blue-600 to-cyan-600',
    title: 'text-white font-bold drop-shadow-lg',
    subtitle: 'text-white/90 font-semibold uppercase tracking-wider',
    description: 'text-white/80',
    button: {
      primary: 'bg-white text-purple-600 hover:bg-white/90 px-8 py-3 rounded-lg font-semibold transition-all shadow-lg',
      secondary: 'bg-white/20 text-white hover:bg-white/30 backdrop-blur-sm px-8 py-3 rounded-lg font-semibold transition-all',
      outline: 'border-2 border-white text-white hover:bg-white/20 px-8 py-3 rounded-lg font-semibold transition-all'
    },
    overlay: 'bg-gradient-to-b from-transparent to-black/30',
    scrollIndicator: 'text-white'
  },
  
  glassmorphic: {
    container: '',
    title: 'text-gray-900 dark:text-white font-bold',
    subtitle: 'text-gray-700 dark:text-gray-300 font-semibold uppercase tracking-wider',
    description: 'text-gray-600 dark:text-gray-400',
    button: {
      primary: 'backdrop-blur-xl bg-white/20 text-white hover:bg-white/30 border border-white/30 px-8 py-3 rounded-xl font-semibold transition-all',
      secondary: 'backdrop-blur-xl bg-white/10 text-white hover:bg-white/20 border border-white/20 px-8 py-3 rounded-xl font-semibold transition-all',
      outline: 'backdrop-blur-xl border-2 border-white/30 text-white hover:bg-white/10 px-8 py-3 rounded-xl font-semibold transition-all'
    },
    overlay: 'backdrop-blur-xl bg-white/10 dark:bg-black/10',
    scrollIndicator: 'text-white/70'
  },
  
  cosmic: {
    container: 'bg-gradient-to-b from-purple-900 via-blue-900 to-black',
    title: 'text-transparent bg-gradient-to-r from-cyan-400 to-purple-400 bg-clip-text font-bold',
    subtitle: 'text-cyan-300 font-semibold uppercase tracking-wider',
    description: 'text-gray-300',
    button: {
      primary: 'bg-gradient-to-r from-cyan-500 to-purple-500 text-white hover:from-cyan-400 hover:to-purple-400 px-8 py-3 rounded-lg font-semibold transition-all shadow-[0_0_20px_rgba(6,182,212,0.5)]',
      secondary: 'bg-white/10 text-white hover:bg-white/20 backdrop-blur-sm px-8 py-3 rounded-lg font-semibold transition-all',
      outline: 'border-2 border-cyan-400 text-cyan-400 hover:bg-cyan-400/20 px-8 py-3 rounded-lg font-semibold transition-all shadow-[0_0_10px_rgba(6,182,212,0.3)]'
    },
    overlay: 'bg-gradient-to-t from-black/50 to-transparent',
    scrollIndicator: 'text-cyan-400'
  },
  
  nature: {
    container: 'bg-gradient-to-br from-green-50 to-emerald-100 dark:from-green-900 dark:to-emerald-900',
    title: 'text-green-900 dark:text-green-100 font-bold',
    subtitle: 'text-green-700 dark:text-green-300 font-semibold uppercase tracking-wider',
    description: 'text-green-800 dark:text-green-200',
    button: {
      primary: 'bg-green-600 text-white hover:bg-green-700 px-8 py-3 rounded-full font-semibold transition-all',
      secondary: 'bg-green-100 text-green-800 hover:bg-green-200 dark:bg-green-800 dark:text-green-100 px-8 py-3 rounded-full font-semibold transition-all',
      outline: 'border-2 border-green-600 text-green-600 hover:bg-green-50 dark:hover:bg-green-900/20 px-8 py-3 rounded-full font-semibold transition-all'
    },
    overlay: 'bg-gradient-to-b from-green-50/80 to-transparent dark:from-green-900/80',
    scrollIndicator: 'text-green-600'
  },
  
  tech: {
    container: 'bg-black',
    title: 'text-transparent bg-gradient-to-r from-blue-400 to-cyan-400 bg-clip-text font-mono font-bold',
    subtitle: 'text-cyan-400 font-mono uppercase tracking-widest text-sm',
    description: 'text-gray-400 font-mono',
    button: {
      primary: 'bg-cyan-500 text-black hover:bg-cyan-400 px-8 py-3 clip-path-tech font-mono font-bold transition-all shadow-[0_0_20px_rgba(6,182,212,0.5)]',
      secondary: 'bg-gray-800 text-cyan-400 hover:bg-gray-700 px-8 py-3 clip-path-tech font-mono font-bold transition-all border border-cyan-400/30',
      outline: 'border-2 border-cyan-400 text-cyan-400 hover:bg-cyan-400/10 px-8 py-3 clip-path-tech font-mono font-bold transition-all'
    },
    overlay: 'bg-gradient-to-b from-black/80 via-transparent to-black/80',
    scrollIndicator: 'text-cyan-400 animate-pulse'
  },
  
  minimal: {
    container: 'bg-white dark:bg-gray-900',
    title: 'text-gray-900 dark:text-white font-light',
    subtitle: 'text-gray-500 dark:text-gray-500 font-light uppercase tracking-[0.2em] text-sm',
    description: 'text-gray-600 dark:text-gray-400 font-light',
    button: {
      primary: 'text-blue-600 hover:text-blue-700 dark:text-blue-400 font-medium underline underline-offset-8 transition-colors',
      secondary: 'text-gray-600 hover:text-gray-900 dark:text-gray-400 font-medium transition-colors',
      outline: 'border-b-2 border-gray-900 dark:border-white text-gray-900 dark:text-white pb-1 font-medium transition-all hover:border-blue-600 hover:text-blue-600'
    },
    overlay: '',
    scrollIndicator: 'text-gray-400'
  },
  
  bold: {
    container: 'bg-black',
    title: 'text-white font-black uppercase',
    subtitle: 'text-yellow-400 font-black uppercase tracking-wider',
    description: 'text-gray-300 font-bold',
    button: {
      primary: 'bg-yellow-400 text-black hover:bg-yellow-300 px-10 py-4 font-black uppercase transition-all transform hover:scale-105',
      secondary: 'bg-white text-black hover:bg-gray-200 px-10 py-4 font-black uppercase transition-all transform hover:scale-105',
      outline: 'border-4 border-yellow-400 text-yellow-400 hover:bg-yellow-400 hover:text-black px-10 py-4 font-black uppercase transition-all'
    },
    overlay: 'bg-gradient-to-r from-black/90 to-transparent',
    scrollIndicator: 'text-yellow-400'
  }
};

/**
 * Height presets
 */
export const heightPresets = {
  screen: 'min-h-screen',
  large: 'min-h-[90vh]',
  medium: 'min-h-[70vh]',
  small: 'min-h-[50vh]',
  auto: ''
};

/**
 * Padding presets
 */
export const paddingPresets = {
  none: '',
  sm: 'py-12 px-4',
  md: 'py-16 px-6',
  lg: 'py-20 px-8',
  xl: 'py-24 px-12'
};

/**
 * Particle configurations
 */
export const particleConfigs = {
  stars: {
    shape: 'circle',
    size: [1, 3],
    color: '#ffffff',
    opacity: [0.3, 0.8],
    animation: 'twinkle'
  },
  snow: {
    shape: 'circle',
    size: [2, 5],
    color: '#ffffff',
    opacity: [0.4, 0.9],
    animation: 'fall'
  },
  bubbles: {
    shape: 'circle',
    size: [4, 12],
    color: 'rgba(255, 255, 255, 0.1)',
    opacity: [0.3, 0.6],
    animation: 'float'
  },
  fireflies: {
    shape: 'circle',
    size: [2, 4],
    color: '#ffeb3b',
    opacity: [0.4, 1],
    animation: 'glow-move'
  },
  geometric: {
    shape: 'triangle',
    size: [10, 30],
    color: 'rgba(255, 255, 255, 0.05)',
    opacity: [0.1, 0.3],
    animation: 'rotate-float'
  }
};

/**
 * Scroll indicator styles
 */
export const scrollIndicatorStyles = {
  arrow: `
    <svg class="w-6 h-6 animate-bounce" fill="none" stroke="currentColor" viewBox="0 0 24 24">
      <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M19 14l-7 7m0 0l-7-7m7 7V3"/>
    </svg>
  `,
  mouse: `
    <div class="w-6 h-10 border-2 border-current rounded-full relative">
      <div class="w-1 h-2 bg-current rounded-full absolute top-2 left-1/2 -translate-x-1/2 animate-scroll"></div>
    </div>
  `,
  chevron: `
    <svg class="w-8 h-8 animate-pulse" fill="none" stroke="currentColor" viewBox="0 0 24 24">
      <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M19 9l-7 7-7-7"/>
    </svg>
  `,
  text: `
    <span class="text-sm font-medium animate-pulse">Scroll Down</span>
  `
};

/**
 * Text animation configurations
 */
export const textAnimations = {
  fade: {
    initial: 'opacity-0',
    animate: 'opacity-100',
    transition: 'transition-opacity'
  },
  slide: {
    initial: 'opacity-0 translate-y-10',
    animate: 'opacity-100 translate-y-0',
    transition: 'transition-all'
  },
  typewriter: {
    initial: '',
    animate: '',
    transition: ''
  },
  glitch: {
    initial: '',
    animate: 'glitch',
    transition: ''
  },
  reveal: {
    initial: 'clip-path-inset-full',
    animate: 'clip-path-inset-none',
    transition: 'transition-all'
  }
};

/**
 * Complete variants export
 */
export const parallaxHeroVariants: ParallaxHeroVariants = {
  layout: layoutVariants as any,
  style: styleVariants
};