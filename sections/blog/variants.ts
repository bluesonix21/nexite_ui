/**
 * @fileoverview Blog component variants configuration
 * Professional styling variants for blog posts, articles, and content listing sections
 */

import { 
  BlogVariants, 
  BlogVariant, 
  BlogStyle, 
  BlogTheme
} from './types';

/**
 * Layout variants for different blog presentation styles
 */
export const layoutVariants: Record<BlogVariant, any> = {
  grid: {
    container: 'py-16 px-4 sm:px-6 lg:px-8',
    layout: 'max-w-7xl mx-auto space-y-12',
    grid: 'grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8',
    post: 'group bg-card rounded-xl border border-border overflow-hidden hover:shadow-xl transition-all duration-500',
    sidebar: 'lg:col-span-1 space-y-8'
  },
  
  list: {
    container: 'py-16 px-4 sm:px-6 lg:px-8',
    layout: 'max-w-5xl mx-auto space-y-12',
    grid: 'space-y-8',
    post: 'group flex flex-col lg:flex-row items-start gap-8 bg-card rounded-xl border border-border p-8 hover:shadow-lg transition-all duration-300',
    sidebar: 'lg:w-80 space-y-8'
  },
  
  cards: {
    container: 'py-16 px-4 sm:px-6 lg:px-8',
    layout: 'max-w-7xl mx-auto space-y-12',
    grid: 'grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6',
    post: 'group bg-card rounded-2xl border border-border overflow-hidden shadow-sm hover:shadow-xl hover:-translate-y-2 transition-all duration-500',
    sidebar: 'xl:col-span-1 space-y-6'
  },
  
  masonry: {
    container: 'py-16 px-4 sm:px-6 lg:px-8',
    layout: 'max-w-7xl mx-auto space-y-12',
    grid: 'columns-1 sm:columns-2 lg:columns-3 xl:columns-4 gap-6',
    post: 'break-inside-avoid mb-6 group bg-card rounded-xl border border-border overflow-hidden hover:shadow-lg transition-all duration-300',
    sidebar: 'lg:w-80 space-y-6'
  },
  
  magazine: {
    container: 'py-16 px-4 sm:px-6 lg:px-8',
    layout: 'max-w-7xl mx-auto space-y-16',
    grid: 'grid grid-cols-1 lg:grid-cols-12 gap-8',
    post: 'group relative overflow-hidden',
    sidebar: 'lg:col-span-3 space-y-8'
  },
  
  minimal: {
    container: 'py-12 px-4 sm:px-6 lg:px-8',
    layout: 'max-w-4xl mx-auto space-y-8',
    grid: 'space-y-12',
    post: 'group space-y-4',
    sidebar: 'lg:w-64 space-y-6'
  },
  
  featured: {
    container: 'py-20 px-4 sm:px-6 lg:px-8',
    layout: 'max-w-7xl mx-auto space-y-16',
    grid: 'grid grid-cols-1 lg:grid-cols-12 gap-8',
    post: 'group bg-card rounded-2xl border border-border overflow-hidden hover:shadow-2xl transition-all duration-700',
    sidebar: 'lg:col-span-4 space-y-8'
  },
  
  timeline: {
    container: 'py-16 px-4 sm:px-6 lg:px-8',
    layout: 'max-w-4xl mx-auto space-y-12',
    grid: 'relative space-y-12',
    post: 'flex items-start space-x-8 group relative',
    sidebar: 'lg:w-72 space-y-6'
  },
  
  carousel: {
    container: 'py-16 px-4 sm:px-6 lg:px-8',
    layout: 'max-w-7xl mx-auto space-y-12',
    grid: 'flex overflow-x-auto gap-6 pb-4 scrollbar-hide',
    post: 'flex-shrink-0 w-80 lg:w-96 group bg-card rounded-xl border border-border overflow-hidden hover:shadow-xl transition-all duration-500',
    sidebar: 'hidden'
  },
  
  sidebar: {
    container: 'py-16 px-4 sm:px-6 lg:px-8',
    layout: 'max-w-7xl mx-auto',
    grid: 'grid grid-cols-1 lg:grid-cols-12 gap-8',
    post: 'group bg-card rounded-xl border border-border overflow-hidden hover:shadow-lg transition-all duration-300',
    sidebar: 'lg:col-span-4 space-y-8'
  }
};

/**
 * Style variants for different visual presentations
 */
export const styleVariants: Record<BlogStyle, any> = {
  modern: {
    container: 'bg-background',
    post: 'bg-card rounded-xl border border-border shadow-sm hover:shadow-lg transition-all duration-300',
    image: 'w-full h-48 lg:h-56 object-cover group-hover:scale-105 transition-transform duration-700',
    title: 'text-xl lg:text-2xl font-bold text-foreground group-hover:text-primary transition-colors line-clamp-2',
    excerpt: 'text-muted-foreground leading-relaxed line-clamp-3',
    meta: 'flex items-center gap-4 text-sm text-muted-foreground',
    author: 'flex items-center gap-3',
    category: 'inline-flex items-center px-3 py-1 rounded-full text-xs font-medium bg-primary/10 text-primary',
    tags: 'inline-flex items-center px-2 py-1 rounded text-xs bg-muted text-muted-foreground'
  },
  
  classic: {
    container: 'bg-slate-50',
    post: 'bg-white rounded-lg border border-slate-200 shadow-sm hover:shadow-md transition-all duration-300',
    image: 'w-full h-48 object-cover',
    title: 'text-xl font-bold text-slate-900 hover:text-blue-600 transition-colors',
    excerpt: 'text-slate-600 leading-relaxed',
    meta: 'flex items-center gap-4 text-sm text-slate-500',
    author: 'flex items-center gap-2',
    category: 'inline-flex items-center px-3 py-1 rounded text-xs font-semibold bg-blue-100 text-blue-800',
    tags: 'inline-flex items-center px-2 py-1 rounded text-xs bg-slate-100 text-slate-600'
  },
  
  minimal: {
    container: 'bg-background',
    post: 'group',
    image: 'w-full h-40 object-cover rounded-lg',
    title: 'text-lg font-semibold text-foreground group-hover:text-primary transition-colors',
    excerpt: 'text-muted-foreground text-sm leading-relaxed',
    meta: 'flex items-center gap-3 text-xs text-muted-foreground',
    author: 'flex items-center gap-2',
    category: 'text-xs text-primary font-medium uppercase tracking-wider',
    tags: 'text-xs text-muted-foreground'
  },
  
  magazine: {
    container: 'bg-white',
    post: 'group relative overflow-hidden',
    image: 'w-full h-64 lg:h-80 object-cover transition-transform duration-700 group-hover:scale-110',
    title: 'text-2xl lg:text-3xl font-bold text-gray-900 leading-tight hover:text-red-600 transition-colors',
    excerpt: 'text-gray-600 leading-relaxed text-lg',
    meta: 'flex items-center gap-4 text-sm text-gray-500 uppercase tracking-wide',
    author: 'flex items-center gap-3',
    category: 'text-xs font-bold uppercase tracking-widest text-red-600',
    tags: 'text-xs text-gray-500 uppercase tracking-wide'
  },
  
  newspaper: {
    container: 'bg-gray-50',
    post: 'group border-b border-gray-300 pb-6 mb-6 last:border-b-0',
    image: 'w-full h-48 object-cover',
    title: 'text-xl font-bold text-gray-900 leading-tight hover:underline',
    excerpt: 'text-gray-700 leading-relaxed text-justify',
    meta: 'flex items-center gap-2 text-xs text-gray-500 uppercase tracking-wide',
    author: 'font-semibold text-gray-700',
    category: 'text-xs font-bold uppercase tracking-widest text-gray-600 border-l-2 border-gray-400 pl-2',
    tags: 'text-xs text-gray-500'
  },
  
  creative: {
    container: 'bg-gradient-to-br from-purple-50 via-white to-pink-50',
    post: 'group bg-white/80 backdrop-blur-sm rounded-3xl border-2 border-white/50 shadow-xl hover:shadow-2xl hover:scale-105 transition-all duration-500',
    image: 'w-full h-52 object-cover rounded-2xl group-hover:brightness-110 transition-all duration-500',
    title: 'text-xl font-bold bg-gradient-to-r from-purple-600 to-pink-600 bg-clip-text text-transparent group-hover:from-purple-700 group-hover:to-pink-700 transition-all',
    excerpt: 'text-gray-700 leading-relaxed',
    meta: 'flex items-center gap-4 text-sm text-purple-600',
    author: 'flex items-center gap-3',
    category: 'inline-flex items-center px-3 py-1 rounded-full text-xs font-bold bg-gradient-to-r from-purple-100 to-pink-100 text-purple-800',
    tags: 'inline-flex items-center px-2 py-1 rounded-full text-xs bg-white/70 text-purple-600'
  },
  
  tech: {
    container: 'bg-slate-900',
    post: 'group bg-slate-800/50 backdrop-blur-sm rounded-xl border border-slate-700 hover:border-blue-500/50 hover:shadow-lg hover:shadow-blue-500/20 transition-all duration-300',
    image: 'w-full h-48 object-cover rounded-lg group-hover:brightness-110 transition-all duration-500',
    title: 'text-xl font-semibold text-white group-hover:text-blue-400 transition-colors',
    excerpt: 'text-slate-300 leading-relaxed',
    meta: 'flex items-center gap-4 text-sm text-slate-400',
    author: 'flex items-center gap-3 text-slate-300',
    category: 'inline-flex items-center px-3 py-1 rounded text-xs font-medium bg-blue-500/20 text-blue-400',
    tags: 'inline-flex items-center px-2 py-1 rounded text-xs bg-slate-700 text-slate-400'
  },
  
  business: {
    container: 'bg-gray-50',
    post: 'group bg-white rounded-lg border border-gray-200 shadow-sm hover:shadow-lg transition-all duration-300',
    image: 'w-full h-48 object-cover',
    title: 'text-xl font-semibold text-gray-900 group-hover:text-blue-600 transition-colors',
    excerpt: 'text-gray-600 leading-relaxed',
    meta: 'flex items-center gap-4 text-sm text-gray-500',
    author: 'flex items-center gap-3',
    category: 'inline-flex items-center px-3 py-1 rounded text-xs font-medium bg-blue-100 text-blue-700',
    tags: 'inline-flex items-center px-2 py-1 rounded text-xs bg-gray-100 text-gray-600'
  },
  
  personal: {
    container: 'bg-warm-50',
    post: 'group bg-white rounded-2xl border border-warm-200 shadow-sm hover:shadow-md transition-all duration-300',
    image: 'w-full h-48 object-cover rounded-xl',
    title: 'text-xl font-medium text-warm-900 group-hover:text-warm-700 transition-colors',
    excerpt: 'text-warm-700 leading-relaxed',
    meta: 'flex items-center gap-4 text-sm text-warm-600',
    author: 'flex items-center gap-3',
    category: 'inline-flex items-center px-3 py-1 rounded-full text-xs font-medium bg-warm-100 text-warm-700',
    tags: 'inline-flex items-center px-2 py-1 rounded-full text-xs bg-warm-50 text-warm-600'
  },
  
  news: {
    container: 'bg-white',
    post: 'group border-b-2 border-gray-200 pb-6 mb-6 hover:border-red-500 transition-colors duration-300',
    image: 'w-full h-52 object-cover',
    title: 'text-xl lg:text-2xl font-bold text-gray-900 leading-tight hover:text-red-600 transition-colors',
    excerpt: 'text-gray-700 leading-relaxed',
    meta: 'flex items-center gap-4 text-sm text-gray-500 uppercase tracking-wide',
    author: 'flex items-center gap-3',
    category: 'inline-flex items-center px-2 py-1 text-xs font-bold uppercase tracking-wider bg-red-600 text-white',
    tags: 'text-xs text-gray-500 uppercase tracking-wide'
  }
};

/**
 * Theme variants for different color schemes
 */
export const themeVariants: Record<BlogTheme, any> = {
  light: {
    container: 'bg-white text-gray-900',
    background: 'bg-white',
    text: 'text-gray-900',
    accent: 'text-blue-600',
    border: 'border-gray-200',
    meta: 'text-gray-500'
  },
  
  dark: {
    container: 'bg-gray-900 text-white',
    background: 'bg-gray-900',
    text: 'text-white',
    accent: 'text-blue-400',
    border: 'border-gray-700',
    meta: 'text-gray-400'
  },
  
  primary: {
    container: 'bg-primary/5 text-foreground',
    background: 'bg-primary/5',
    text: 'text-foreground',
    accent: 'text-primary',
    border: 'border-primary/20',
    meta: 'text-muted-foreground'
  },
  
  neutral: {
    container: 'bg-gray-100 text-gray-800',
    background: 'bg-gray-100',
    text: 'text-gray-800',
    accent: 'text-gray-600',
    border: 'border-gray-300',
    meta: 'text-gray-500'
  },
  
  warm: {
    container: 'bg-orange-50 text-orange-900',
    background: 'bg-orange-50',
    text: 'text-orange-900',
    accent: 'text-orange-600',
    border: 'border-orange-200',
    meta: 'text-orange-600'
  },
  
  cool: {
    container: 'bg-blue-50 text-blue-900',
    background: 'bg-blue-50',
    text: 'text-blue-900',
    accent: 'text-blue-600',
    border: 'border-blue-200',
    meta: 'text-blue-600'
  },
  
  monochrome: {
    container: 'bg-white text-black',
    background: 'bg-white',
    text: 'text-black',
    accent: 'text-gray-700',
    border: 'border-gray-400',
    meta: 'text-gray-600'
  },
  
  colorful: {
    container: 'bg-gradient-to-br from-pink-100 via-yellow-100 to-blue-100 text-gray-900',
    background: 'bg-gradient-to-br from-pink-100 via-yellow-100 to-blue-100',
    text: 'text-gray-900',
    accent: 'text-pink-600',
    border: 'border-pink-200',
    meta: 'text-gray-600'
  }
};

/**
 * Spacing variants
 */
export const spacingVariants = {
  tight: {
    section: 'py-8',
    posts: 'gap-4',
    content: 'space-y-2',
    padding: 'p-4'
  },
  normal: {
    section: 'py-16',
    posts: 'gap-6',
    content: 'space-y-4',
    padding: 'p-6'
  },
  relaxed: {
    section: 'py-20',
    posts: 'gap-8',
    content: 'space-y-6',
    padding: 'p-8'
  },
  loose: {
    section: 'py-24',
    posts: 'gap-12',
    content: 'space-y-8',
    padding: 'p-10'
  }
};

/**
 * Grid configurations for different screen sizes
 */
export const gridConfigurations = {
  2: 'grid-cols-1 md:grid-cols-2',
  3: 'grid-cols-1 md:grid-cols-2 lg:grid-cols-3',
  4: 'grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4',
  5: 'grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 2xl:grid-cols-5'
};

/**
 * Image aspect ratios
 */
export const imageAspectRatios = {
  square: 'aspect-square',
  landscape: 'aspect-[4/3]',
  widescreen: 'aspect-[16/9]',
  portrait: 'aspect-[3/4]',
  auto: 'aspect-auto'
};

/**
 * Post card sizes
 */
export const postCardSizes = {
  small: 'h-40',
  medium: 'h-48',
  large: 'h-56',
  xlarge: 'h-64'
};

/**
 * Author avatar sizes
 */
export const avatarSizes = {
  small: 'w-8 h-8',
  medium: 'w-10 h-10',
  large: 'w-12 h-12',
  xlarge: 'w-16 h-16'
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
  image: 'animate-pulse bg-gray-200 w-full h-48 rounded-lg',
  title: 'animate-pulse bg-gray-200 h-6 w-3/4 rounded',
  excerpt: 'animate-pulse bg-gray-200 h-4 w-full rounded',
  meta: 'animate-pulse bg-gray-200 h-4 w-1/2 rounded',
  author: 'animate-pulse bg-gray-200 h-8 w-8 rounded-full'
};

/**
 * Sidebar styles
 */
export const sidebarStyles = {
  container: 'space-y-8',
  widget: 'bg-card rounded-xl border border-border p-6',
  title: 'text-lg font-semibold text-foreground mb-4',
  list: 'space-y-3',
  item: 'flex items-center justify-between py-2 border-b border-border last:border-b-0'
};

/**
 * Pagination styles
 */
export const paginationStyles = {
  container: 'flex items-center justify-center gap-2 mt-12',
  button: 'px-4 py-2 text-sm font-medium rounded-lg border border-border hover:bg-muted transition-colors',
  active: 'px-4 py-2 text-sm font-medium rounded-lg bg-primary text-primary-foreground',
  disabled: 'px-4 py-2 text-sm font-medium rounded-lg border border-border text-muted-foreground cursor-not-allowed'
};

/**
 * Search styles
 */
export const searchStyles = {
  container: 'relative',
  input: 'w-full pl-10 pr-4 py-2 border border-border rounded-lg bg-background text-foreground placeholder-muted-foreground focus:outline-none focus:ring-2 focus:ring-primary',
  icon: 'absolute left-3 top-1/2 transform -translate-y-1/2 w-4 h-4 text-muted-foreground',
  results: 'absolute top-full left-0 right-0 mt-2 bg-card border border-border rounded-lg shadow-lg z-10'
};

/**
 * Complete variants configuration export
 */
export const blogVariants: BlogVariants = {
  layout: layoutVariants,
  style: styleVariants,
  theme: themeVariants,
  spacing: spacingVariants
};