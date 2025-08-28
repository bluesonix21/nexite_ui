/**
 * @fileoverview Portfolio component variants configuration
 * Professional styling variants for portfolio and gallery sections
 */

import { 
  PortfolioVariants, 
  PortfolioVariant, 
  PortfolioStyle, 
  PortfolioTheme
} from './types';

/**
 * Layout variants for different portfolio presentation styles
 */
export const layoutVariants: Record<PortfolioVariant, any> = {
  grid: {
    container: 'py-16 px-4 sm:px-6 lg:px-8',
    layout: 'max-w-7xl mx-auto space-y-12',
    grid: 'grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6',
    item: 'group relative overflow-hidden rounded-xl bg-card border border-border hover:shadow-xl transition-all duration-500',
    filter: 'flex flex-wrap gap-4 justify-center mb-12'
  },
  
  masonry: {
    container: 'py-16 px-4 sm:px-6 lg:px-8',
    layout: 'max-w-7xl mx-auto space-y-12',
    grid: 'columns-1 sm:columns-2 lg:columns-3 xl:columns-4 gap-6',
    item: 'break-inside-avoid mb-6 group relative overflow-hidden rounded-xl bg-card border border-border hover:shadow-xl transition-all duration-500',
    filter: 'flex flex-wrap gap-4 justify-center mb-12'
  },
  
  carousel: {
    container: 'py-16 px-4 sm:px-6 lg:px-8',
    layout: 'max-w-7xl mx-auto space-y-12',
    grid: 'flex overflow-x-auto gap-6 pb-4 scrollbar-hide',
    item: 'flex-shrink-0 w-80 lg:w-96 group relative overflow-hidden rounded-xl bg-card border border-border hover:shadow-xl transition-all duration-500',
    filter: 'flex flex-wrap gap-4 justify-center mb-12'
  },
  
  list: {
    container: 'py-16 px-4 sm:px-6 lg:px-8',
    layout: 'max-w-5xl mx-auto space-y-12',
    grid: 'space-y-8',
    item: 'flex flex-col lg:flex-row items-start gap-8 group bg-card rounded-xl border border-border p-8 hover:shadow-lg transition-all duration-300',
    filter: 'flex flex-wrap gap-4 justify-center mb-12'
  },
  
  featured: {
    container: 'py-20 px-4 sm:px-6 lg:px-8',
    layout: 'max-w-7xl mx-auto space-y-16',
    grid: 'grid grid-cols-1 lg:grid-cols-12 gap-8',
    item: 'group relative overflow-hidden rounded-2xl bg-card border border-border hover:shadow-2xl transition-all duration-700',
    filter: 'flex flex-wrap gap-4 justify-center mb-16'
  },
  
  gallery: {
    container: 'py-16 px-4 sm:px-6 lg:px-8',
    layout: 'max-w-7xl mx-auto space-y-12',
    grid: 'grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-4',
    item: 'group relative aspect-square overflow-hidden rounded-lg bg-card hover:shadow-lg transition-all duration-300 cursor-pointer',
    filter: 'flex flex-wrap gap-3 justify-center mb-12'
  },
  
  showcase: {
    container: 'py-20 px-4 sm:px-6 lg:px-8',
    layout: 'max-w-6xl mx-auto space-y-20',
    grid: 'space-y-24',
    item: 'group text-center space-y-8',
    filter: 'flex flex-wrap gap-4 justify-center mb-20'
  },
  
  timeline: {
    container: 'py-16 px-4 sm:px-6 lg:px-8',
    layout: 'max-w-4xl mx-auto space-y-12',
    grid: 'relative space-y-12',
    item: 'flex items-start space-x-8 group relative',
    filter: 'flex flex-wrap gap-4 justify-center mb-12'
  },
  
  cards: {
    container: 'py-16 px-4 sm:px-6 lg:px-8',
    layout: 'max-w-7xl mx-auto space-y-12',
    grid: 'grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8',
    item: 'group bg-card rounded-2xl border border-border overflow-hidden hover:shadow-xl hover:-translate-y-2 transition-all duration-500',
    filter: 'flex flex-wrap gap-4 justify-center mb-12'
  },
  
  minimal: {
    container: 'py-12 px-4 sm:px-6 lg:px-8',
    layout: 'max-w-6xl mx-auto space-y-8',
    grid: 'grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6',
    item: 'group space-y-4',
    filter: 'flex flex-wrap gap-3 justify-center mb-8'
  }
};

/**
 * Style variants for different visual presentations
 */
export const styleVariants: Record<PortfolioStyle, any> = {
  modern: {
    container: 'bg-background',
    item: 'bg-card rounded-xl border border-border shadow-sm hover:shadow-lg transition-all duration-300',
    image: 'w-full h-64 object-cover group-hover:scale-105 transition-transform duration-700',
    title: 'text-xl font-semibold text-foreground group-hover:text-primary transition-colors',
    description: 'text-muted-foreground text-sm leading-relaxed line-clamp-2',
    category: 'inline-flex items-center px-3 py-1 rounded-full text-xs font-medium bg-primary/10 text-primary',
    tags: 'inline-flex items-center px-2 py-1 rounded text-xs bg-muted text-muted-foreground',
    overlay: 'absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300',
    button: 'inline-flex items-center px-4 py-2 bg-primary text-primary-foreground rounded-lg hover:bg-primary/90 transition-colors'
  },
  
  classic: {
    container: 'bg-slate-50',
    item: 'bg-white rounded-lg border border-slate-200 shadow-sm hover:shadow-md transition-all duration-300',
    image: 'w-full h-64 object-cover',
    title: 'text-xl font-bold text-slate-900',
    description: 'text-slate-600 text-sm leading-relaxed',
    category: 'inline-flex items-center px-3 py-1 rounded-full text-xs font-semibold bg-blue-100 text-blue-800',
    tags: 'inline-flex items-center px-2 py-1 rounded text-xs bg-slate-100 text-slate-600',
    overlay: 'absolute inset-0 bg-black/50 opacity-0 group-hover:opacity-100 transition-opacity duration-300',
    button: 'inline-flex items-center px-4 py-2 bg-blue-600 text-white rounded hover:bg-blue-700 transition-colors'
  },
  
  minimal: {
    container: 'bg-background',
    item: 'group',
    image: 'w-full h-64 object-cover rounded-lg',
    title: 'text-lg font-medium text-foreground',
    description: 'text-muted-foreground text-sm',
    category: 'text-xs text-primary font-medium uppercase tracking-wider',
    tags: 'text-xs text-muted-foreground',
    overlay: 'absolute inset-0 bg-black/30 opacity-0 group-hover:opacity-100 transition-opacity duration-300',
    button: 'text-primary hover:text-primary/80 text-sm font-medium transition-colors'
  },
  
  creative: {
    container: 'bg-gradient-to-br from-purple-50 via-white to-pink-50',
    item: 'bg-white/80 backdrop-blur-sm rounded-2xl border-2 border-white/50 shadow-xl hover:shadow-2xl hover:scale-105 transition-all duration-500',
    image: 'w-full h-64 object-cover rounded-xl group-hover:brightness-110 transition-all duration-500',
    title: 'text-xl font-bold bg-gradient-to-r from-purple-600 to-pink-600 bg-clip-text text-transparent',
    description: 'text-gray-700 text-sm leading-relaxed',
    category: 'inline-flex items-center px-3 py-1 rounded-full text-xs font-bold bg-gradient-to-r from-purple-100 to-pink-100 text-purple-800',
    tags: 'inline-flex items-center px-2 py-1 rounded-full text-xs bg-white/70 text-purple-600',
    overlay: 'absolute inset-0 bg-gradient-to-t from-purple-900/80 via-purple-900/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500',
    button: 'inline-flex items-center px-4 py-2 bg-gradient-to-r from-purple-500 to-pink-500 text-white rounded-xl hover:from-purple-600 hover:to-pink-600 transition-all transform hover:scale-105'
  },
  
  professional: {
    container: 'bg-gray-50',
    item: 'bg-white rounded-lg border border-gray-200 shadow-sm hover:shadow-lg transition-all duration-300',
    image: 'w-full h-64 object-cover',
    title: 'text-xl font-semibold text-gray-900',
    description: 'text-gray-600 text-sm leading-relaxed',
    category: 'inline-flex items-center px-3 py-1 rounded text-xs font-medium bg-gray-100 text-gray-700',
    tags: 'inline-flex items-center px-2 py-1 rounded text-xs bg-gray-50 text-gray-500',
    overlay: 'absolute inset-0 bg-gray-900/60 opacity-0 group-hover:opacity-100 transition-opacity duration-300',
    button: 'inline-flex items-center px-4 py-2 bg-gray-900 text-white rounded hover:bg-gray-800 transition-colors'
  },
  
  magazine: {
    container: 'bg-white',
    item: 'group relative overflow-hidden',
    image: 'w-full h-96 object-cover transition-transform duration-700 group-hover:scale-110',
    title: 'text-2xl font-bold text-gray-900 leading-tight',
    description: 'text-gray-600 leading-relaxed',
    category: 'text-xs font-bold uppercase tracking-widest text-red-600',
    tags: 'text-xs text-gray-500 uppercase tracking-wide',
    overlay: 'absolute inset-0 bg-gradient-to-t from-black via-transparent to-transparent',
    button: 'inline-flex items-center text-red-600 hover:text-red-700 font-semibold text-sm transition-colors'
  },
  
  photography: {
    container: 'bg-black',
    item: 'group relative overflow-hidden',
    image: 'w-full h-80 object-cover transition-all duration-700 group-hover:brightness-110',
    title: 'text-xl font-light text-white',
    description: 'text-gray-300 text-sm font-light',
    category: 'text-xs font-medium uppercase tracking-wider text-gray-400',
    tags: 'text-xs text-gray-500',
    overlay: 'absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity duration-500',
    button: 'text-white hover:text-gray-300 text-sm font-light transition-colors'
  },
  
  dark: {
    container: 'bg-gray-900',
    item: 'bg-gray-800 rounded-xl border border-gray-700 shadow-lg hover:shadow-xl transition-all duration-300',
    image: 'w-full h-64 object-cover group-hover:brightness-110 transition-all duration-500',
    title: 'text-xl font-semibold text-white group-hover:text-blue-400 transition-colors',
    description: 'text-gray-300 text-sm leading-relaxed',
    category: 'inline-flex items-center px-3 py-1 rounded-full text-xs font-medium bg-blue-500/20 text-blue-400',
    tags: 'inline-flex items-center px-2 py-1 rounded text-xs bg-gray-700 text-gray-400',
    overlay: 'absolute inset-0 bg-black/60 opacity-0 group-hover:opacity-100 transition-opacity duration-300',
    button: 'inline-flex items-center px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors'
  }
};

/**
 * Theme variants for different color schemes
 */
export const themeVariants: Record<PortfolioTheme, any> = {
  light: {
    container: 'bg-white text-gray-900',
    background: 'bg-white',
    text: 'text-gray-900',
    accent: 'text-blue-600',
    border: 'border-gray-200',
    overlay: 'bg-black/50'
  },
  
  dark: {
    container: 'bg-gray-900 text-white',
    background: 'bg-gray-900',
    text: 'text-white',
    accent: 'text-blue-400',
    border: 'border-gray-700',
    overlay: 'bg-black/70'
  },
  
  primary: {
    container: 'bg-primary/5 text-foreground',
    background: 'bg-primary/5',
    text: 'text-foreground',
    accent: 'text-primary',
    border: 'border-primary/20',
    overlay: 'bg-primary/80'
  },
  
  neutral: {
    container: 'bg-gray-100 text-gray-800',
    background: 'bg-gray-100',
    text: 'text-gray-800',
    accent: 'text-gray-600',
    border: 'border-gray-300',
    overlay: 'bg-gray-900/60'
  },
  
  gradient: {
    container: 'bg-gradient-to-br from-blue-50 via-white to-purple-50 text-gray-900',
    background: 'bg-gradient-to-br from-blue-50 via-white to-purple-50',
    text: 'text-gray-900',
    accent: 'text-purple-600',
    border: 'border-purple-200',
    overlay: 'bg-gradient-to-t from-purple-900/80 to-blue-900/40'
  },
  
  branded: {
    container: 'bg-background text-foreground',
    background: 'bg-background',
    text: 'text-foreground',
    accent: 'text-primary',
    border: 'border-border',
    overlay: 'bg-primary/80'
  },
  
  monochrome: {
    container: 'bg-white text-black',
    background: 'bg-white',
    text: 'text-black',
    accent: 'text-gray-700',
    border: 'border-gray-400',
    overlay: 'bg-black/70'
  },
  
  colorful: {
    container: 'bg-gradient-to-br from-pink-100 via-yellow-100 to-blue-100 text-gray-900',
    background: 'bg-gradient-to-br from-pink-100 via-yellow-100 to-blue-100',
    text: 'text-gray-900',
    accent: 'text-pink-600',
    border: 'border-pink-200',
    overlay: 'bg-gradient-to-t from-pink-900/80 to-blue-900/40'
  }
};

/**
 * Spacing variants
 */
export const spacingVariants = {
  tight: {
    section: 'py-8',
    items: 'gap-4',
    content: 'space-y-2',
    padding: 'p-4'
  },
  normal: {
    section: 'py-16',
    items: 'gap-6',
    content: 'space-y-4',
    padding: 'p-6'
  },
  relaxed: {
    section: 'py-20',
    items: 'gap-8',
    content: 'space-y-6',
    padding: 'p-8'
  },
  loose: {
    section: 'py-24',
    items: 'gap-12',
    content: 'space-y-8',
    padding: 'p-10'
  }
};

/**
 * Grid configurations for different screen sizes
 */
export const gridConfigurations = {
  1: 'grid-cols-1',
  2: 'grid-cols-1 sm:grid-cols-2',
  3: 'grid-cols-1 sm:grid-cols-2 lg:grid-cols-3',
  4: 'grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4',
  5: 'grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 2xl:grid-cols-5',
  6: 'grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 2xl:grid-cols-6'
};

/**
 * Aspect ratio configurations
 */
export const aspectRatios = {
  square: 'aspect-square',
  portrait: 'aspect-[3/4]',
  landscape: 'aspect-[4/3]',
  auto: 'aspect-auto'
};

/**
 * Filter button styles
 */
export const filterStyles = {
  tabs: 'inline-flex items-center px-4 py-2 text-sm font-medium rounded-lg transition-colors',
  pills: 'inline-flex items-center px-4 py-2 text-sm font-medium rounded-full transition-colors',
  underline: 'inline-flex items-center px-2 py-1 text-sm font-medium border-b-2 border-transparent transition-colors',
  buttons: 'inline-flex items-center px-6 py-3 text-sm font-semibold rounded-lg transition-colors'
};

/**
 * Modal/lightbox configurations
 */
export const modalStyles = {
  backdrop: 'fixed inset-0 bg-black/90 z-50 flex items-center justify-center p-4',
  container: 'relative max-w-7xl max-h-full w-full',
  image: 'w-full h-auto max-h-[90vh] object-contain rounded-lg',
  navigation: 'absolute top-1/2 -translate-y-1/2 w-12 h-12 bg-white/20 hover:bg-white/30 rounded-full flex items-center justify-center text-white transition-colors',
  close: 'absolute top-4 right-4 w-10 h-10 bg-white/20 hover:bg-white/30 rounded-full flex items-center justify-center text-white transition-colors',
  info: 'absolute bottom-4 left-4 right-4 bg-black/60 backdrop-blur-sm rounded-lg p-4 text-white',
  thumbnails: 'flex space-x-2 mt-4 overflow-x-auto'
};

/**
 * Carousel configurations
 */
export const carouselStyles = {
  container: 'relative overflow-hidden',
  track: 'flex transition-transform duration-500 ease-in-out',
  slide: 'flex-shrink-0 w-full',
  navigation: 'absolute top-1/2 -translate-y-1/2 w-10 h-10 bg-white/80 hover:bg-white rounded-full flex items-center justify-center shadow-lg transition-colors',
  dots: 'flex space-x-2 justify-center mt-6',
  dot: 'w-3 h-3 rounded-full bg-gray-300 hover:bg-gray-400 transition-colors cursor-pointer'
};

/**
 * Animation configurations
 */
export const animationStyles = {
  fadeIn: 'animate-in fade-in duration-500',
  slideUp: 'animate-in slide-in-from-bottom-4 duration-500',
  slideLeft: 'animate-in slide-in-from-right-4 duration-500',
  scale: 'animate-in zoom-in-95 duration-500',
  stagger: 'animate-in fade-in slide-in-from-bottom-4 duration-500'
};

/**
 * Hover effect configurations
 */
export const hoverEffects = {
  lift: 'hover:-translate-y-2 hover:shadow-xl transition-all duration-300',
  scale: 'hover:scale-105 transition-transform duration-300',
  tilt: 'hover:rotate-1 hover:scale-105 transition-transform duration-300',
  glow: 'hover:shadow-2xl hover:shadow-primary/20 transition-shadow duration-300',
  fade: 'hover:opacity-80 transition-opacity duration-300'
};

/**
 * Loading skeleton styles
 */
export const skeletonStyles = {
  image: 'animate-pulse bg-gray-200 w-full h-64 rounded-lg',
  title: 'animate-pulse bg-gray-200 h-6 w-3/4 rounded mt-4',
  description: 'animate-pulse bg-gray-200 h-4 w-full rounded mt-2',
  category: 'animate-pulse bg-gray-200 h-4 w-1/4 rounded mt-2'
};

/**
 * Complete variants configuration export
 */
export const portfolioVariants: PortfolioVariants = {
  layout: layoutVariants,
  style: styleVariants,
  theme: themeVariants,
  spacing: spacingVariants
};