/**
 * @fileoverview Blog Post Cards variants configuration
 * Style presets and layout configurations for blog post displays
 */

import { BlogPostCardsVariants, BlogLayout, BlogStyle, BlogSize } from './types';

/**
 * Layout variants for different blog post presentations
 */
export const layoutVariants: Record<BlogLayout, any> = {
  grid: {
    container: 'space-y-8',
    grid: 'grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6',
    card: 'bg-white dark:bg-gray-800 rounded-xl shadow-lg overflow-hidden border border-gray-200 dark:border-gray-700 hover:shadow-xl transition-shadow duration-300',
    imageContainer: 'relative overflow-hidden',
    image: 'w-full h-48 object-cover transition-transform duration-300 hover:scale-105',
    content: 'p-6',
    meta: 'flex items-center gap-4 text-sm text-gray-500 dark:text-gray-400 mb-3',
    title: 'text-xl font-bold text-gray-900 dark:text-white mb-3 line-clamp-2 hover:text-blue-600 dark:hover:text-blue-400 transition-colors',
    excerpt: 'text-gray-600 dark:text-gray-400 mb-4 line-clamp-3',
    footer: 'flex items-center justify-between pt-4 border-t border-gray-200 dark:border-gray-700'
  },
  
  list: {
    container: 'space-y-6',
    item: 'bg-white dark:bg-gray-800 rounded-xl shadow-md border border-gray-200 dark:border-gray-700 overflow-hidden hover:shadow-lg transition-shadow duration-300',
    content: 'flex flex-col md:flex-row',
    imageContainer: 'md:w-1/3 relative overflow-hidden',
    image: 'w-full h-48 md:h-full object-cover transition-transform duration-300 hover:scale-105',
    textContent: 'md:w-2/3 p-6',
    meta: 'flex items-center gap-4 text-sm text-gray-500 dark:text-gray-400 mb-3',
    title: 'text-2xl font-bold text-gray-900 dark:text-white mb-3 hover:text-blue-600 dark:hover:text-blue-400 transition-colors',
    excerpt: 'text-gray-600 dark:text-gray-400 mb-4',
    footer: 'flex items-center justify-between pt-4 border-t border-gray-200 dark:border-gray-700'
  },
  
  masonry: {
    container: 'columns-1 sm:columns-2 lg:columns-3 gap-6 space-y-6',
    card: 'bg-white dark:bg-gray-800 rounded-xl shadow-lg overflow-hidden border border-gray-200 dark:border-gray-700 break-inside-avoid mb-6 hover:shadow-xl transition-shadow duration-300',
    imageContainer: 'relative overflow-hidden',
    image: 'w-full object-cover transition-transform duration-300 hover:scale-105',
    content: 'p-6',
    meta: 'flex items-center gap-3 text-sm text-gray-500 dark:text-gray-400 mb-3',
    title: 'text-lg font-bold text-gray-900 dark:text-white mb-3 hover:text-blue-600 dark:hover:text-blue-400 transition-colors',
    excerpt: 'text-gray-600 dark:text-gray-400 mb-4',
    footer: 'flex items-center justify-between pt-4 border-t border-gray-200 dark:border-gray-700'
  },
  
  featured: {
    container: 'space-y-12',
    featuredPost: 'bg-white dark:bg-gray-800 rounded-2xl shadow-xl overflow-hidden border border-gray-200 dark:border-gray-700 mb-12',
    featuredContent: 'md:flex',
    featuredImageContainer: 'md:w-1/2 relative overflow-hidden',
    featuredImage: 'w-full h-64 md:h-80 lg:h-96 object-cover',
    featuredTextContent: 'md:w-1/2 p-8 lg:p-12',
    featuredTitle: 'text-3xl lg:text-4xl font-bold text-gray-900 dark:text-white mb-4 hover:text-blue-600 dark:hover:text-blue-400 transition-colors',
    regularGrid: 'grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6',
    regularCard: 'bg-white dark:bg-gray-800 rounded-xl shadow-md overflow-hidden border border-gray-200 dark:border-gray-700 hover:shadow-lg transition-shadow duration-300'
  },
  
  timeline: {
    container: 'relative space-y-8',
    timeline: 'absolute left-4 md:left-1/2 top-0 bottom-0 w-0.5 bg-gray-300 dark:bg-gray-600 transform md:-translate-x-1/2',
    item: 'relative flex items-start',
    marker: 'absolute left-0 md:left-1/2 w-8 h-8 bg-blue-600 rounded-full border-4 border-white dark:border-gray-900 transform md:-translate-x-1/2 z-10',
    content: 'ml-12 md:w-1/2 md:ml-0',
    contentLeft: 'md:pr-8 md:text-right',
    contentRight: 'md:pl-8 md:ml-auto',
    card: 'bg-white dark:bg-gray-800 rounded-xl shadow-lg p-6 border border-gray-200 dark:border-gray-700',
    date: 'text-sm font-semibold text-blue-600 dark:text-blue-400 mb-2',
    title: 'text-xl font-bold text-gray-900 dark:text-white mb-3 hover:text-blue-600 dark:hover:text-blue-400 transition-colors'
  },
  
  magazine: {
    container: 'space-y-12',
    header: 'grid grid-cols-1 lg:grid-cols-2 gap-8 mb-12',
    primaryPost: 'bg-white dark:bg-gray-800 rounded-xl shadow-xl overflow-hidden border border-gray-200 dark:border-gray-700',
    secondaryPosts: 'space-y-6',
    secondaryPost: 'bg-white dark:bg-gray-800 rounded-lg shadow-md overflow-hidden border border-gray-200 dark:border-gray-700 flex hover:shadow-lg transition-shadow duration-300',
    grid: 'grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6',
    gridItem: 'bg-white dark:bg-gray-800 rounded-lg shadow-md overflow-hidden border border-gray-200 dark:border-gray-700 hover:shadow-lg transition-shadow duration-300'
  },
  
  minimal: {
    container: 'space-y-8',
    item: 'group cursor-pointer',
    content: 'space-y-4',
    meta: 'flex items-center gap-4 text-sm text-gray-500 dark:text-gray-400',
    title: 'text-2xl font-bold text-gray-900 dark:text-white group-hover:text-blue-600 dark:group-hover:text-blue-400 transition-colors',
    excerpt: 'text-gray-600 dark:text-gray-400 leading-relaxed',
    divider: 'border-b border-gray-200 dark:border-gray-700 pb-8'
  },
  
  carousel: {
    container: 'relative',
    wrapper: 'overflow-hidden rounded-xl',
    track: 'flex transition-transform duration-300 ease-in-out',
    slide: 'min-w-full md:min-w-1/2 lg:min-w-1/3 px-3',
    card: 'bg-white dark:bg-gray-800 rounded-xl shadow-lg overflow-hidden border border-gray-200 dark:border-gray-700 h-full',
    navigation: 'absolute inset-y-0 flex items-center',
    navButton: 'w-10 h-10 bg-white dark:bg-gray-800 rounded-full shadow-lg flex items-center justify-center text-gray-600 dark:text-gray-400 hover:text-gray-900 dark:hover:text-white transition-colors',
    prevButton: 'left-4 z-10',
    nextButton: 'right-4 z-10',
    indicators: 'flex justify-center mt-6 space-x-2',
    indicator: 'w-3 h-3 bg-gray-300 dark:bg-gray-600 rounded-full cursor-pointer transition-colors',
    indicatorActive: 'bg-blue-600 dark:bg-blue-400'
  }
};

/**
 * Style variants for visual appearance
 */
export const styleVariants: Record<BlogStyle, any> = {
  modern: {
    card: 'bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-700 rounded-xl shadow-lg hover:shadow-xl transition-all duration-300',
    image: 'object-cover transition-transform duration-300 hover:scale-105',
    category: 'inline-block px-3 py-1 text-xs font-semibold bg-blue-100 dark:bg-blue-900 text-blue-800 dark:text-blue-200 rounded-full',
    title: 'font-bold text-gray-900 dark:text-white hover:text-blue-600 dark:hover:text-blue-400 transition-colors',
    excerpt: 'text-gray-600 dark:text-gray-400 leading-relaxed',
    meta: 'text-gray-500 dark:text-gray-400',
    author: 'font-medium text-gray-700 dark:text-gray-300',
    date: 'text-gray-500 dark:text-gray-400',
    readingTime: 'text-gray-500 dark:text-gray-400',
    tags: 'inline-block px-2 py-1 text-xs bg-gray-100 dark:bg-gray-700 text-gray-600 dark:text-gray-400 rounded-md mr-2 mb-2',
    readMore: 'text-blue-600 dark:text-blue-400 hover:text-blue-700 dark:hover:text-blue-300 font-medium transition-colors'
  },
  
  minimal: {
    card: 'bg-transparent border-0 shadow-none',
    image: 'object-cover grayscale hover:grayscale-0 transition-all duration-300',
    category: 'text-xs font-medium text-gray-500 dark:text-gray-400 uppercase tracking-wider',
    title: 'font-bold text-gray-900 dark:text-white hover:text-blue-600 dark:hover:text-blue-400 transition-colors',
    excerpt: 'text-gray-600 dark:text-gray-400 leading-relaxed',
    meta: 'text-gray-400 dark:text-gray-500',
    author: 'font-normal text-gray-600 dark:text-gray-400',
    date: 'text-gray-400 dark:text-gray-500',
    readingTime: 'text-gray-400 dark:text-gray-500',
    tags: 'text-gray-400 dark:text-gray-500 mr-3',
    readMore: 'text-gray-600 dark:text-gray-400 hover:text-gray-900 dark:hover:text-white font-normal transition-colors underline'
  },
  
  bordered: {
    card: 'bg-white dark:bg-gray-800 border-2 border-gray-300 dark:border-gray-600 rounded-lg hover:border-blue-500 dark:hover:border-blue-400 transition-colors duration-300',
    image: 'object-cover',
    category: 'inline-block px-3 py-1 text-xs font-bold border border-blue-500 text-blue-600 dark:text-blue-400 dark:border-blue-400 rounded',
    title: 'font-bold text-gray-900 dark:text-white hover:text-blue-600 dark:hover:text-blue-400 transition-colors',
    excerpt: 'text-gray-600 dark:text-gray-400',
    meta: 'text-gray-500 dark:text-gray-400',
    author: 'font-semibold text-gray-700 dark:text-gray-300',
    date: 'text-gray-500 dark:text-gray-400',
    readingTime: 'text-gray-500 dark:text-gray-400',
    tags: 'inline-block px-2 py-1 text-xs border border-gray-300 dark:border-gray-600 text-gray-600 dark:text-gray-400 rounded mr-2 mb-2',
    readMore: 'text-blue-600 dark:text-blue-400 hover:text-blue-700 dark:hover:text-blue-300 font-semibold transition-colors border-b border-blue-600 dark:border-blue-400'
  },
  
  shadowed: {
    card: 'bg-white dark:bg-gray-800 rounded-xl shadow-2xl hover:shadow-3xl transition-shadow duration-300 border-0',
    image: 'object-cover',
    category: 'inline-block px-3 py-1 text-xs font-semibold bg-gradient-to-r from-blue-500 to-purple-600 text-white rounded-full shadow-md',
    title: 'font-bold text-gray-900 dark:text-white hover:text-blue-600 dark:hover:text-blue-400 transition-colors',
    excerpt: 'text-gray-600 dark:text-gray-400 leading-relaxed',
    meta: 'text-gray-500 dark:text-gray-400',
    author: 'font-medium text-gray-700 dark:text-gray-300',
    date: 'text-gray-500 dark:text-gray-400',
    readingTime: 'text-gray-500 dark:text-gray-400',
    tags: 'inline-block px-3 py-1 text-xs bg-gray-100 dark:bg-gray-700 text-gray-600 dark:text-gray-400 rounded-full mr-2 mb-2 shadow-sm',
    readMore: 'text-blue-600 dark:text-blue-400 hover:text-blue-700 dark:hover:text-blue-300 font-medium transition-colors'
  },
  
  filled: {
    card: 'bg-gradient-to-br from-gray-50 to-gray-100 dark:from-gray-800 dark:to-gray-900 rounded-xl border border-gray-200 dark:border-gray-700 hover:from-blue-50 hover:to-blue-100 dark:hover:from-blue-900/20 dark:hover:to-blue-800/20 transition-all duration-300',
    image: 'object-cover',
    category: 'inline-block px-3 py-1 text-xs font-bold bg-white dark:bg-gray-800 text-blue-600 dark:text-blue-400 rounded shadow-sm',
    title: 'font-bold text-gray-900 dark:text-white hover:text-blue-600 dark:hover:text-blue-400 transition-colors',
    excerpt: 'text-gray-700 dark:text-gray-300',
    meta: 'text-gray-600 dark:text-gray-400',
    author: 'font-medium text-gray-800 dark:text-gray-200',
    date: 'text-gray-600 dark:text-gray-400',
    readingTime: 'text-gray-600 dark:text-gray-400',
    tags: 'inline-block px-2 py-1 text-xs bg-white dark:bg-gray-800 text-gray-600 dark:text-gray-400 rounded mr-2 mb-2 shadow-sm',
    readMore: 'text-blue-600 dark:text-blue-400 hover:text-blue-700 dark:hover:text-blue-300 font-medium transition-colors'
  },
  
  outlined: {
    card: 'bg-transparent border-2 border-gray-200 dark:border-gray-700 rounded-xl hover:border-blue-500 dark:hover:border-blue-400 hover:bg-white dark:hover:bg-gray-800/50 transition-all duration-300',
    image: 'object-cover',
    category: 'inline-block px-3 py-1 text-xs font-semibold border-2 border-blue-500 dark:border-blue-400 text-blue-600 dark:text-blue-400 rounded',
    title: 'font-bold text-gray-900 dark:text-white hover:text-blue-600 dark:hover:text-blue-400 transition-colors',
    excerpt: 'text-gray-600 dark:text-gray-400',
    meta: 'text-gray-500 dark:text-gray-400',
    author: 'font-medium text-gray-700 dark:text-gray-300',
    date: 'text-gray-500 dark:text-gray-400',
    readingTime: 'text-gray-500 dark:text-gray-400',
    tags: 'inline-block px-2 py-1 text-xs border border-gray-300 dark:border-gray-600 text-gray-600 dark:text-gray-400 rounded mr-2 mb-2',
    readMore: 'text-blue-600 dark:text-blue-400 hover:text-blue-700 dark:hover:text-blue-300 font-medium transition-colors'
  },
  
  magazine: {
    card: 'bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-700 hover:shadow-lg transition-shadow duration-300',
    image: 'object-cover sepia-0 hover:sepia transition-all duration-300',
    category: 'inline-block px-2 py-0.5 text-xs font-bold bg-red-600 text-white uppercase tracking-wider',
    title: 'font-black text-gray-900 dark:text-white hover:text-red-600 dark:hover:text-red-400 transition-colors uppercase tracking-tight leading-tight',
    excerpt: 'text-gray-700 dark:text-gray-300 font-serif leading-relaxed',
    meta: 'text-gray-500 dark:text-gray-400 font-sans text-xs uppercase tracking-wider',
    author: 'font-bold text-gray-900 dark:text-white uppercase',
    date: 'text-gray-500 dark:text-gray-400',
    readingTime: 'text-gray-500 dark:text-gray-400',
    tags: 'inline-block px-2 py-0.5 text-xs bg-gray-900 dark:bg-gray-100 text-white dark:text-gray-900 uppercase tracking-wider mr-1 mb-1',
    readMore: 'text-red-600 dark:text-red-400 hover:text-red-700 dark:hover:text-red-300 font-bold transition-colors uppercase tracking-wider'
  },
  
  newspaper: {
    card: 'bg-white dark:bg-gray-800 border-b-2 border-gray-900 dark:border-gray-100 hover:bg-gray-50 dark:hover:bg-gray-700/50 transition-colors duration-200',
    image: 'object-cover border-2 border-gray-900 dark:border-gray-100',
    category: 'inline-block text-xs font-bold text-gray-900 dark:text-white uppercase tracking-widest border-b border-gray-900 dark:border-gray-100 pb-0.5',
    title: 'font-black text-gray-900 dark:text-white hover:underline transition-all duration-200 font-serif leading-tight',
    excerpt: 'text-gray-800 dark:text-gray-200 font-serif leading-relaxed',
    meta: 'text-gray-600 dark:text-gray-400 font-mono text-xs',
    author: 'font-bold text-gray-900 dark:text-white uppercase font-sans tracking-wide',
    date: 'text-gray-600 dark:text-gray-400 font-mono',
    readingTime: 'text-gray-600 dark:text-gray-400 font-mono',
    tags: 'inline-block text-xs text-gray-600 dark:text-gray-400 mr-2 font-mono',
    readMore: 'text-gray-900 dark:text-white hover:underline font-bold transition-all duration-200 uppercase tracking-wide'
  }
};

/**
 * Size variants
 */
export const sizeVariants: Record<BlogSize, any> = {
  sm: {
    container: 'text-sm',
    title: 'text-lg',
    excerpt: 'text-sm',
    meta: 'text-xs',
    image: 'h-32',
    featuredImage: 'h-40 md:h-48',
    padding: 'p-4',
    spacing: 'space-y-3',
    gap: 'gap-4'
  },
  
  md: {
    container: 'text-base',
    title: 'text-xl',
    excerpt: 'text-base',
    meta: 'text-sm',
    image: 'h-48',
    featuredImage: 'h-64 md:h-80',
    padding: 'p-6',
    spacing: 'space-y-4',
    gap: 'gap-6'
  },
  
  lg: {
    container: 'text-lg',
    title: 'text-2xl',
    excerpt: 'text-lg',
    meta: 'text-base',
    image: 'h-64',
    featuredImage: 'h-80 md:h-96',
    padding: 'p-8',
    spacing: 'space-y-6',
    gap: 'gap-8'
  },
  
  xl: {
    container: 'text-xl',
    title: 'text-3xl',
    excerpt: 'text-xl',
    meta: 'text-lg',
    image: 'h-80',
    featuredImage: 'h-96 md:h-[28rem]',
    padding: 'p-10',
    spacing: 'space-y-8',
    gap: 'gap-10'
  }
};

/**
 * Image aspect ratio classes
 */
export const aspectRatioClasses = {
  '1:1': 'aspect-square',
  '4:3': 'aspect-4/3',
  '16:9': 'aspect-video',
  '3:2': 'aspect-3/2',
  'auto': ''
};

/**
 * Spacing presets
 */
export const spacingPresets = {
  none: 'gap-0 space-y-0',
  tight: 'gap-3 space-y-3',
  normal: 'gap-6 space-y-6',
  relaxed: 'gap-8 space-y-8',
  loose: 'gap-12 space-y-12'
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
  sm: 'max-w-4xl',
  md: 'max-w-5xl',
  lg: 'max-w-6xl',
  xl: 'max-w-7xl',
  '2xl': 'max-w-[1536px]',
  full: 'max-w-full'
};

/**
 * Animation presets
 */
export const animationPresets = {
  fade: 'transition-opacity duration-300',
  slide: 'transition-transform duration-300',
  zoom: 'transition-transform duration-300 hover:scale-105',
  bounce: 'transition-transform duration-300 hover:scale-110'
};

/**
 * Grid column configurations
 */
export const gridColumns = {
  mobile: {
    1: 'grid-cols-1',
    2: 'grid-cols-2'
  },
  tablet: {
    2: 'sm:grid-cols-2',
    3: 'sm:grid-cols-3'
  },
  desktop: {
    3: 'lg:grid-cols-3',
    4: 'lg:grid-cols-4',
    5: 'lg:grid-cols-5',
    6: 'lg:grid-cols-6'
  }
};

/**
 * Date format utilities
 */
export const dateFormats = {
  relative: (date: string) => {
    const now = new Date();
    const postDate = new Date(date);
    const diffTime = Math.abs(now.getTime() - postDate.getTime());
    const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));
    
    if (diffDays === 1) return '1 day ago';
    if (diffDays < 7) return `${diffDays} days ago`;
    if (diffDays < 30) return `${Math.ceil(diffDays / 7)} weeks ago`;
    if (diffDays < 365) return `${Math.ceil(diffDays / 30)} months ago`;
    return `${Math.ceil(diffDays / 365)} years ago`;
  },
  absolute: (date: string) => new Date(date).toLocaleDateString(),
  short: (date: string) => new Date(date).toLocaleDateString('en-US', { 
    month: 'short', 
    day: 'numeric', 
    year: 'numeric' 
  }),
  long: (date: string) => new Date(date).toLocaleDateString('en-US', { 
    weekday: 'long',
    year: 'numeric', 
    month: 'long', 
    day: 'numeric' 
  })
};

/**
 * Complete variants export
 */
export const blogPostCardsVariants: BlogPostCardsVariants = {
  layout: layoutVariants,
  style: styleVariants,
  size: sizeVariants
};