/**
 * @fileoverview Testimonials Carousel variants configuration
 * Style presets for testimonials slider
 */

import { TestimonialsCarouselVariants, CarouselLayout, CarouselStyle, NavigationStyle, AnimationType } from './types';

/**
 * Layout variants for different carousel presentations
 */
export const layoutVariants: Record<CarouselLayout, any> = {
  single: {
    container: 'max-w-4xl mx-auto',
    wrapper: 'overflow-hidden',
    track: 'flex transition-transform duration-500',
    item: 'w-full flex-shrink-0',
    content: 'text-center',
    author: 'text-center mt-8'
  },
  
  multiple: {
    container: 'max-w-7xl mx-auto',
    wrapper: 'overflow-hidden',
    track: 'flex gap-6 transition-transform duration-500',
    item: 'w-full md:w-1/2 lg:w-1/3 flex-shrink-0',
    content: 'h-full',
    author: 'mt-auto pt-4'
  },
  
  centered: {
    container: 'max-w-6xl mx-auto',
    wrapper: 'overflow-hidden relative',
    track: 'flex items-center transition-transform duration-500',
    item: 'w-full md:w-2/3 flex-shrink-0 px-4',
    content: 'text-center',
    author: 'text-center mt-6',
    sideOpacity: 'opacity-50 scale-90'
  },
  
  stacked: {
    container: 'max-w-2xl mx-auto',
    wrapper: 'relative h-96',
    track: 'relative h-full',
    item: 'absolute inset-0 w-full',
    content: 'h-full flex flex-col justify-center',
    author: 'mt-auto',
    stackOffset: 'transform translate-x-4 translate-y-4'
  },
  
  masonry: {
    container: 'max-w-7xl mx-auto',
    wrapper: 'columns-1 md:columns-2 lg:columns-3 gap-6',
    track: '',
    item: 'break-inside-avoid mb-6',
    content: '',
    author: 'mt-4'
  },
  
  timeline: {
    container: 'max-w-4xl mx-auto',
    wrapper: 'relative',
    track: 'space-y-8',
    item: 'relative pl-8 pb-8 border-l-2 border-gray-200 dark:border-gray-700',
    content: '',
    author: 'mt-4',
    dot: 'absolute -left-2 top-0 w-4 h-4 bg-blue-600 rounded-full'
  },
  
  quotes: {
    container: 'max-w-5xl mx-auto',
    wrapper: 'relative',
    track: 'flex transition-transform duration-700',
    item: 'w-full flex-shrink-0',
    content: 'text-center text-2xl lg:text-3xl font-light italic',
    author: 'text-center mt-8',
    quoteMark: 'text-6xl lg:text-8xl text-blue-600/20 font-serif'
  },
  
  compact: {
    container: 'max-w-xl mx-auto',
    wrapper: 'overflow-hidden',
    track: 'flex transition-transform duration-300',
    item: 'w-full flex-shrink-0',
    content: 'text-sm',
    author: 'mt-3 text-sm'
  }
};

/**
 * Style variants for visual appearance
 */
export const styleVariants: Record<CarouselStyle, any> = {
  modern: {
    container: '',
    card: 'bg-white dark:bg-gray-800 rounded-xl shadow-sm p-6',
    content: 'text-gray-600 dark:text-gray-300',
    author: 'font-semibold text-gray-900 dark:text-white',
    role: 'text-sm text-gray-500 dark:text-gray-400',
    rating: 'text-yellow-400',
    avatar: 'w-12 h-12 rounded-full',
    quote: 'text-gray-400',
    badge: 'bg-blue-100 text-blue-700 dark:bg-blue-900 dark:text-blue-300 px-2 py-1 rounded-full text-xs font-semibold'
  },
  
  minimal: {
    container: '',
    card: 'bg-transparent',
    content: 'text-gray-700 dark:text-gray-300',
    author: 'font-medium text-gray-900 dark:text-white',
    role: 'text-sm text-gray-500 dark:text-gray-500',
    rating: 'text-gray-600',
    avatar: 'w-10 h-10 rounded-full',
    quote: 'text-gray-300',
    badge: 'text-blue-600 dark:text-blue-400 text-sm'
  },
  
  cards: {
    container: '',
    card: 'bg-white dark:bg-gray-800 rounded-2xl shadow-lg p-8 hover:shadow-xl transition-shadow',
    content: 'text-gray-600 dark:text-gray-300 mb-6',
    author: 'font-bold text-gray-900 dark:text-white',
    role: 'text-gray-500 dark:text-gray-400',
    rating: 'text-yellow-500',
    avatar: 'w-14 h-14 rounded-xl',
    quote: 'text-blue-500',
    badge: 'bg-gradient-to-r from-blue-600 to-purple-600 text-white px-3 py-1 rounded-full text-xs font-bold'
  },
  
  bubbles: {
    container: '',
    card: 'bg-gray-100 dark:bg-gray-700 rounded-3xl rounded-bl-none p-6 relative',
    content: 'text-gray-700 dark:text-gray-200',
    author: 'font-semibold text-gray-900 dark:text-white mt-4',
    role: 'text-sm text-gray-500 dark:text-gray-400',
    rating: 'text-orange-400',
    avatar: 'w-12 h-12 rounded-full',
    quote: 'hidden',
    badge: 'bg-green-500 text-white px-2 py-1 rounded-full text-xs',
    tail: 'absolute bottom-0 left-0 w-8 h-8 bg-gray-100 dark:bg-gray-700 transform translate-y-4 -translate-x-4 rotate-45'
  },
  
  gradient: {
    container: '',
    card: 'bg-gradient-to-br from-blue-50 to-purple-50 dark:from-gray-800 dark:to-gray-900 rounded-2xl p-8',
    content: 'text-gray-700 dark:text-gray-300',
    author: 'font-bold bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent',
    role: 'text-gray-600 dark:text-gray-400',
    rating: 'text-purple-500',
    avatar: 'w-16 h-16 rounded-2xl ring-4 ring-white dark:ring-gray-800',
    quote: 'text-purple-400',
    badge: 'bg-white/80 backdrop-blur text-purple-700 px-3 py-1 rounded-full text-sm font-semibold shadow-sm'
  },
  
  glassmorphic: {
    container: 'p-4',
    card: 'backdrop-blur-xl bg-white/30 dark:bg-gray-800/30 rounded-2xl border border-white/20 dark:border-gray-700/20 p-8',
    content: 'text-gray-700 dark:text-gray-300',
    author: 'font-semibold text-gray-900 dark:text-white',
    role: 'text-gray-600 dark:text-gray-400',
    rating: 'text-yellow-400',
    avatar: 'w-12 h-12 rounded-full ring-2 ring-white/50',
    quote: 'text-white/30',
    badge: 'backdrop-blur bg-white/20 text-white px-3 py-1 rounded-full text-xs font-medium'
  },
  
  neon: {
    container: 'bg-gray-900',
    card: 'bg-gray-900 border border-cyan-500/30 rounded-lg p-6 hover:shadow-[0_0_30px_rgba(6,182,212,0.3)] transition-all',
    content: 'text-gray-300',
    author: 'font-bold text-transparent bg-gradient-to-r from-cyan-400 to-blue-400 bg-clip-text',
    role: 'text-gray-500',
    rating: 'text-cyan-400',
    avatar: 'w-12 h-12 rounded-full border-2 border-cyan-400/50',
    quote: 'text-cyan-400/30',
    badge: 'bg-purple-500 text-white px-2 py-1 rounded text-xs font-bold animate-pulse'
  },
  
  elegant: {
    container: '',
    card: 'bg-white dark:bg-gray-900 rounded-none border-y border-gray-200 dark:border-gray-700 py-12',
    content: 'text-lg text-gray-700 dark:text-gray-300 font-light leading-relaxed',
    author: 'font-serif text-xl text-gray-900 dark:text-white mt-8',
    role: 'text-sm text-gray-500 dark:text-gray-500 uppercase tracking-widest mt-1',
    rating: 'hidden',
    avatar: 'w-20 h-20 rounded-full grayscale',
    quote: 'text-gray-300 dark:text-gray-700',
    badge: 'border border-gray-400 text-gray-600 dark:text-gray-400 px-3 py-1 text-xs uppercase tracking-wider'
  }
};

/**
 * Navigation style configurations
 */
export const navigationStyles: Record<NavigationStyle, any> = {
  arrows: {
    showArrows: true,
    showDots: false,
    arrowClass: 'absolute top-1/2 -translate-y-1/2 z-10 bg-white dark:bg-gray-800 rounded-full shadow-lg p-3 hover:shadow-xl transition-all',
    prevArrow: 'left-4',
    nextArrow: 'right-4'
  },
  
  dots: {
    showArrows: false,
    showDots: true,
    dotsContainer: 'flex justify-center gap-2 mt-8',
    dot: 'w-2 h-2 bg-gray-300 dark:bg-gray-600 rounded-full transition-all cursor-pointer hover:bg-gray-400',
    activeDot: 'w-8 bg-blue-600 dark:bg-blue-400'
  },
  
  both: {
    showArrows: true,
    showDots: true,
    arrowClass: 'absolute top-1/2 -translate-y-1/2 z-10 bg-white/80 dark:bg-gray-800/80 backdrop-blur rounded-full shadow-md p-2 hover:bg-white dark:hover:bg-gray-800 transition-all',
    prevArrow: 'left-2',
    nextArrow: 'right-2',
    dotsContainer: 'flex justify-center gap-2 mt-6',
    dot: 'w-2 h-2 bg-gray-300 dark:bg-gray-600 rounded-full transition-all cursor-pointer',
    activeDot: 'w-6 bg-blue-600'
  },
  
  thumbnails: {
    showArrows: false,
    showDots: false,
    showThumbnails: true,
    thumbnailContainer: 'flex justify-center gap-2 mt-6 overflow-x-auto',
    thumbnail: 'w-12 h-12 rounded-full opacity-50 cursor-pointer transition-opacity hover:opacity-75',
    activeThumbnail: 'opacity-100 ring-2 ring-blue-600'
  },
  
  numbers: {
    showArrows: true,
    showDots: false,
    showNumbers: true,
    numberContainer: 'absolute bottom-4 right-4 bg-black/50 text-white px-3 py-1 rounded-full text-sm',
    arrowClass: 'absolute top-1/2 -translate-y-1/2 z-10 text-gray-600 hover:text-gray-900 dark:text-gray-400 dark:hover:text-white transition-colors',
    prevArrow: 'left-4',
    nextArrow: 'right-4'
  },
  
  none: {
    showArrows: false,
    showDots: false
  }
};

/**
 * Animation configurations
 */
export const animationConfigs: Record<AnimationType, string> = {
  slide: 'transition-transform duration-500 ease-in-out',
  fade: 'transition-opacity duration-700 ease-in-out',
  scale: 'transition-all duration-500 ease-in-out transform',
  flip: 'transition-all duration-700 ease-in-out transform-gpu',
  rotate: 'transition-all duration-600 ease-in-out transform-gpu',
  none: ''
};

/**
 * Spacing classes
 */
export const spacingClasses = {
  none: '',
  tight: 'gap-2',
  normal: 'gap-4',
  relaxed: 'gap-6',
  loose: 'gap-8'
};

/**
 * Padding presets
 */
export const paddingPresets = {
  none: '',
  sm: 'py-8 px-4',
  md: 'py-12 px-6',
  lg: 'py-16 px-8',
  xl: 'py-20 px-12'
};

/**
 * Max width classes
 */
export const maxWidthClasses = {
  sm: 'max-w-3xl',
  md: 'max-w-4xl',
  lg: 'max-w-5xl',
  xl: 'max-w-6xl',
  '2xl': 'max-w-7xl',
  full: 'max-w-full'
};

/**
 * Card shadow classes
 */
export const cardShadowClasses = {
  none: '',
  sm: 'shadow-sm',
  md: 'shadow-md',
  lg: 'shadow-lg',
  xl: 'shadow-xl'
};

/**
 * Complete variants export
 */
export const testimonialsCarouselVariants: TestimonialsCarouselVariants = {
  layout: layoutVariants,
  style: styleVariants,
  navigation: navigationStyles,
  animation: animationConfigs
};