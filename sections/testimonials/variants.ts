/**
 * @fileoverview Testimonials component variants configuration
 * Professional styling variants for testimonial displays
 */

import { 
  TestimonialsVariants, 
  TestimonialsVariant, 
  TestimonialsStyle, 
  TestimonialsTheme,
  TestimonialsColumns,
  RatingDisplay
} from './types';

/**
 * Layout variants for different testimonial presentation styles
 */
export const layoutVariants: Record<TestimonialsVariant, any> = {
  grid: {
    container: 'py-16 px-4 sm:px-6 lg:px-8',
    header: 'text-center max-w-3xl mx-auto mb-12',
    grid: 'grid gap-6 max-w-7xl mx-auto',
    testimonial: 'bg-background border rounded-xl p-6 hover:shadow-lg transition-all duration-300 group relative',
    content: 'text-muted-foreground leading-relaxed mb-6',
    author: 'flex items-center space-x-3',
    rating: 'flex items-center space-x-1 mb-4',
    image: 'w-12 h-12 rounded-full object-cover border-2 border-border',
    navigation: 'hidden'
  },
  
  slider: {
    container: 'py-16 px-4 sm:px-6 lg:px-8 relative',
    header: 'text-center max-w-3xl mx-auto mb-12',
    grid: 'flex overflow-x-auto snap-x snap-mandatory scrollbar-hide space-x-6 max-w-7xl mx-auto pb-4',
    testimonial: 'flex-shrink-0 w-80 bg-background border rounded-xl p-6 snap-start',
    content: 'text-muted-foreground leading-relaxed mb-6',
    author: 'flex items-center space-x-3',
    rating: 'flex items-center space-x-1 mb-4',
    image: 'w-12 h-12 rounded-full object-cover',
    navigation: 'absolute top-1/2 transform -translate-y-1/2'
  },
  
  carousel: {
    container: 'py-16 px-4 sm:px-6 lg:px-8 relative overflow-hidden',
    header: 'text-center max-w-3xl mx-auto mb-12',
    grid: 'relative max-w-4xl mx-auto',
    testimonial: 'bg-background border rounded-xl p-8 text-center shadow-lg',
    content: 'text-lg text-muted-foreground leading-relaxed mb-8 italic',
    author: 'flex flex-col items-center space-y-2',
    rating: 'flex items-center justify-center space-x-1 mb-6',
    image: 'w-16 h-16 rounded-full object-cover mx-auto mb-4',
    navigation: 'absolute bottom-4 left-1/2 transform -translate-x-1/2 flex space-x-2'
  },
  
  masonry: {
    container: 'py-16 px-4 sm:px-6 lg:px-8',
    header: 'text-center max-w-3xl mx-auto mb-12',
    grid: 'columns-1 md:columns-2 lg:columns-3 gap-6 max-w-7xl mx-auto',
    testimonial: 'break-inside-avoid mb-6 bg-background border rounded-xl p-6 hover:shadow-lg transition-all duration-300 group',
    content: 'text-muted-foreground leading-relaxed mb-4',
    author: 'flex items-center space-x-3',
    rating: 'flex items-center space-x-1 mb-4',
    image: 'w-10 h-10 rounded-full object-cover',
    navigation: 'hidden'
  },
  
  single: {
    container: 'py-16 px-4 sm:px-6 lg:px-8',
    header: 'text-center max-w-3xl mx-auto mb-12',
    grid: 'max-w-4xl mx-auto',
    testimonial: 'bg-background border-2 rounded-2xl p-12 text-center shadow-xl relative',
    content: 'text-xl text-muted-foreground leading-relaxed mb-8 italic font-light',
    author: 'flex flex-col items-center space-y-4',
    rating: 'flex items-center justify-center space-x-1 mb-8',
    image: 'w-20 h-20 rounded-full object-cover mx-auto',
    navigation: 'flex justify-center space-x-4 mt-8'
  },
  
  featured: {
    container: 'py-16 px-4 sm:px-6 lg:px-8',
    header: 'text-center max-w-3xl mx-auto mb-12',
    grid: 'max-w-7xl mx-auto',
    testimonial: 'group',
    content: 'text-muted-foreground leading-relaxed',
    author: 'flex items-center space-x-3',
    rating: 'flex items-center space-x-1 mb-4',
    image: 'w-12 h-12 rounded-full object-cover',
    navigation: 'hidden'
  },
  
  wall: {
    container: 'py-16 px-4 sm:px-6 lg:px-8',
    header: 'text-center max-w-3xl mx-auto mb-12',
    grid: 'grid gap-4 max-w-7xl mx-auto auto-rows-max',
    testimonial: 'bg-background border rounded-lg p-4 hover:shadow-md transition-all duration-200 text-sm',
    content: 'text-muted-foreground leading-relaxed mb-3',
    author: 'flex items-center space-x-2',
    rating: 'flex items-center space-x-1 mb-2',
    image: 'w-8 h-8 rounded-full object-cover',
    navigation: 'hidden'
  },
  
  cards: {
    container: 'py-16 px-4 sm:px-6 lg:px-8',
    header: 'text-center max-w-3xl mx-auto mb-12',
    grid: 'grid gap-8 max-w-7xl mx-auto',
    testimonial: 'bg-background border-2 border-border rounded-2xl p-8 hover:border-primary/20 hover:shadow-xl transition-all duration-300 group relative overflow-hidden',
    content: 'text-muted-foreground leading-relaxed mb-6 relative z-10',
    author: 'flex items-center space-x-4 relative z-10',
    rating: 'flex items-center space-x-1 mb-4 relative z-10',
    image: 'w-14 h-14 rounded-full object-cover border-2 border-border',
    navigation: 'hidden'
  },
  
  minimal: {
    container: 'py-12 px-4 sm:px-6 lg:px-8',
    header: 'max-w-2xl mx-auto mb-10',
    grid: 'grid gap-8 max-w-5xl mx-auto',
    testimonial: 'group',
    content: 'text-muted-foreground leading-relaxed mb-4 text-sm',
    author: 'flex items-center space-x-3',
    rating: 'flex items-center space-x-1 mb-3',
    image: 'w-10 h-10 rounded-full object-cover',
    navigation: 'hidden'
  }
};

/**
 * Style variants for different visual presentations
 */
export const styleVariants: Record<TestimonialsStyle, any> = {
  modern: {
    container: 'bg-background',
    testimonial: 'relative overflow-hidden',
    content: 'text-foreground',
    author: 'text-foreground font-medium',
    rating: 'text-primary',
    quote: 'absolute top-4 left-4 text-6xl text-primary/10 font-serif leading-none',
    source: 'text-xs text-muted-foreground'
  },
  
  classic: {
    container: 'bg-slate-50',
    testimonial: 'bg-white shadow-md border-l-4 border-blue-500',
    content: 'text-gray-700 italic',
    author: 'text-gray-900 font-semibold',
    rating: 'text-yellow-500',
    quote: 'absolute top-2 left-2 text-4xl text-blue-500/20 font-serif',
    source: 'text-xs text-gray-500'
  },
  
  minimal: {
    container: 'bg-background',
    testimonial: 'border-l-2 border-border pl-4',
    content: 'text-muted-foreground',
    author: 'text-foreground font-medium',
    rating: 'text-muted-foreground',
    quote: 'hidden',
    source: 'text-xs text-muted-foreground'
  },
  
  corporate: {
    container: 'bg-slate-50',
    testimonial: 'bg-white border border-slate-200 shadow-sm',
    content: 'text-slate-700',
    author: 'text-slate-900 font-semibold',
    rating: 'text-slate-600',
    quote: 'absolute top-3 left-3 text-3xl text-slate-300 font-serif',
    source: 'text-xs text-slate-500'
  },
  
  creative: {
    container: 'bg-gradient-to-br from-purple-50 via-white to-blue-50',
    testimonial: 'bg-white/80 backdrop-blur-sm border-2 border-white/50 shadow-lg',
    content: 'text-gray-700',
    author: 'text-gray-900 font-bold',
    rating: 'text-transparent bg-gradient-to-r from-purple-500 to-blue-500 bg-clip-text',
    quote: 'absolute top-4 right-4 text-5xl text-gradient bg-gradient-to-r from-purple-400 to-blue-400 bg-clip-text text-transparent opacity-50',
    source: 'text-xs text-gray-600'
  },
  
  social: {
    container: 'bg-gray-100',
    testimonial: 'bg-white rounded-2xl shadow-sm border border-gray-200 relative',
    content: 'text-gray-800',
    author: 'text-gray-900 font-medium',
    rating: 'text-yellow-400',
    quote: 'absolute top-2 right-2 w-6 h-6 text-blue-500',
    source: 'text-xs text-blue-600 font-medium'
  }
};

/**
 * Theme variants for different color schemes
 */
export const themeVariants: Record<TestimonialsTheme, any> = {
  light: {
    container: 'bg-white text-gray-900',
    testimonial: 'bg-white hover:bg-gray-50/80 text-gray-900',
    content: 'text-gray-700',
    author: 'text-gray-900',
    rating: 'text-yellow-500',
    border: 'border-gray-200'
  },
  
  dark: {
    container: 'bg-gray-900 text-white',
    testimonial: 'bg-gray-800 hover:bg-gray-750 text-white border-gray-700',
    content: 'text-gray-300',
    author: 'text-white',
    rating: 'text-yellow-400',
    border: 'border-gray-600'
  },
  
  neutral: {
    container: 'bg-gray-50 text-gray-900',
    testimonial: 'bg-white hover:bg-gray-50 text-gray-900 border-gray-200',
    content: 'text-gray-600',
    author: 'text-gray-900',
    rating: 'text-gray-600',
    border: 'border-gray-300'
  },
  
  branded: {
    container: 'bg-primary/5 text-foreground',
    testimonial: 'bg-background hover:bg-primary/5 border-border',
    content: 'text-muted-foreground',
    author: 'text-foreground',
    rating: 'text-primary',
    border: 'border-primary/20'
  },
  
  gradient: {
    container: 'bg-gradient-to-br from-blue-50 via-white to-purple-50 text-gray-900',
    testimonial: 'bg-white/80 backdrop-blur-sm hover:bg-white border-white/50',
    content: 'text-gray-700',
    author: 'text-gray-900',
    rating: 'text-transparent bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text',
    border: 'border-white/30'
  }
};

/**
 * Column layout configurations
 */
export const columnVariants: Record<TestimonialsColumns, string> = {
  1: 'grid-cols-1',
  2: 'grid-cols-1 md:grid-cols-2',
  3: 'grid-cols-1 md:grid-cols-2 lg:grid-cols-3',
  4: 'grid-cols-1 md:grid-cols-2 lg:grid-cols-4'
};

/**
 * Spacing variants
 */
export const spacingVariants = {
  tight: {
    section: 'py-8',
    grid: 'gap-4',
    testimonial: 'p-4'
  },
  normal: {
    section: 'py-16',
    grid: 'gap-6',
    testimonial: 'p-6'
  },
  relaxed: {
    section: 'py-20',
    grid: 'gap-8',
    testimonial: 'p-8'
  },
  loose: {
    section: 'py-24',
    grid: 'gap-12',
    testimonial: 'p-10'
  }
};

/**
 * Rating display variants
 */
export const ratingDisplayVariants: Record<RatingDisplay, string> = {
  none: 'hidden',
  stars: 'flex items-center space-x-1',
  numbers: 'text-sm font-medium',
  both: 'flex items-center space-x-2'
};

/**
 * Masonry breakpoints for testimonial wall
 */
export const masonryBreakpoints = {
  sm: 'columns-1',
  md: 'md:columns-2',
  lg: 'lg:columns-3',
  xl: 'xl:columns-4'
};

/**
 * Slider navigation styles
 */
export const navigationStyles = {
  arrows: {
    button: 'absolute top-1/2 transform -translate-y-1/2 bg-white shadow-lg rounded-full p-2 hover:bg-gray-50 transition-colors z-10',
    prev: 'left-4',
    next: 'right-4',
    icon: 'w-5 h-5 text-gray-600'
  },
  dots: {
    container: 'flex justify-center space-x-2 mt-6',
    dot: 'w-2 h-2 rounded-full transition-colors',
    active: 'bg-primary',
    inactive: 'bg-gray-300 hover:bg-gray-400'
  }
};

/**
 * Auto-scroll configuration for carousel
 */
export const autoScrollConfig = {
  defaultDelay: 5000,
  minDelay: 2000,
  maxDelay: 10000,
  pauseOnHover: true,
  resumeOnLeave: true
};

/**
 * Complete variants configuration export
 */
export const testimonialsVariants: TestimonialsVariants = {
  layout: layoutVariants,
  style: styleVariants,
  theme: themeVariants,
  columns: columnVariants,
  spacing: spacingVariants,
  ratingDisplay: ratingDisplayVariants
};