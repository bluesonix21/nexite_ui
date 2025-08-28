/**
 * @fileoverview Features component variants configuration
 * Professional styling variants inspired by shadcn/ui and modern design systems
 */

import { 
  FeaturesVariants, 
  FeaturesVariant, 
  FeaturesStyle, 
  FeaturesTheme,
  FeaturesColumns,
  IconDisplay
} from './types';

/**
 * Layout variants for different feature presentation styles
 */
export const layoutVariants: Record<FeaturesVariant, any> = {
  grid: {
    container: 'py-16 px-4 sm:px-6 lg:px-8',
    header: 'text-center max-w-3xl mx-auto mb-12',
    grid: 'grid gap-8 max-w-7xl mx-auto',
    feature: 'text-center group',
    icon: 'w-12 h-12 mx-auto mb-4 text-primary',
    title: 'text-xl font-semibold mb-3 group-hover:text-primary transition-colors',
    description: 'text-muted-foreground leading-relaxed',
    link: 'inline-flex items-center mt-4 text-sm font-medium text-primary hover:text-primary/80'
  },
  
  list: {
    container: 'py-16 px-4 sm:px-6 lg:px-8',
    header: 'max-w-3xl mx-auto mb-12',
    grid: 'max-w-4xl mx-auto space-y-8',
    feature: 'flex items-start space-x-4 group',
    icon: 'w-8 h-8 text-primary flex-shrink-0 mt-1',
    title: 'text-lg font-semibold mb-2 group-hover:text-primary transition-colors',
    description: 'text-muted-foreground leading-relaxed',
    link: 'inline-flex items-center mt-3 text-sm font-medium text-primary hover:text-primary/80'
  },
  
  cards: {
    container: 'py-16 px-4 sm:px-6 lg:px-8',
    header: 'text-center max-w-3xl mx-auto mb-12',
    grid: 'grid gap-6 max-w-7xl mx-auto',
    feature: 'bg-background border rounded-xl p-6 hover:shadow-lg transition-all duration-300 group',
    icon: 'w-10 h-10 text-primary mb-4',
    title: 'text-lg font-semibold mb-3 group-hover:text-primary transition-colors',
    description: 'text-muted-foreground text-sm leading-relaxed',
    link: 'inline-flex items-center mt-4 text-sm font-medium text-primary hover:text-primary/80'
  },
  
  highlight: {
    container: 'py-16 px-4 sm:px-6 lg:px-8',
    header: 'text-center max-w-3xl mx-auto mb-12',
    grid: 'max-w-7xl mx-auto',
    feature: 'group',
    icon: 'w-12 h-12 text-primary mb-6',
    title: 'text-2xl font-bold mb-4 group-hover:text-primary transition-colors',
    description: 'text-lg text-muted-foreground leading-relaxed',
    link: 'inline-flex items-center mt-6 text-base font-medium text-primary hover:text-primary/80'
  },
  
  minimal: {
    container: 'py-12 px-4 sm:px-6 lg:px-8',
    header: 'max-w-2xl mx-auto mb-10',
    grid: 'grid gap-6 max-w-6xl mx-auto',
    feature: 'group',
    icon: 'w-6 h-6 text-primary mb-3',
    title: 'text-base font-medium mb-2 group-hover:text-primary transition-colors',
    description: 'text-sm text-muted-foreground leading-relaxed',
    link: 'inline-flex items-center mt-3 text-xs font-medium text-primary hover:text-primary/80'
  },
  
  'icons-left': {
    container: 'py-16 px-4 sm:px-6 lg:px-8',
    header: 'max-w-3xl mx-auto mb-12',
    grid: 'max-w-5xl mx-auto space-y-6',
    feature: 'flex items-start space-x-6 group',
    icon: 'w-12 h-12 text-primary flex-shrink-0 bg-primary/10 rounded-lg p-3',
    title: 'text-xl font-semibold mb-3 group-hover:text-primary transition-colors',
    description: 'text-muted-foreground leading-relaxed',
    link: 'inline-flex items-center mt-4 text-sm font-medium text-primary hover:text-primary/80'
  },
  
  'icons-top': {
    container: 'py-16 px-4 sm:px-6 lg:px-8',
    header: 'text-center max-w-3xl mx-auto mb-12',
    grid: 'grid gap-8 max-w-7xl mx-auto',
    feature: 'text-center group',
    icon: 'w-16 h-16 mx-auto mb-6 text-primary bg-primary/10 rounded-2xl p-4',
    title: 'text-xl font-semibold mb-4 group-hover:text-primary transition-colors',
    description: 'text-muted-foreground leading-relaxed',
    link: 'inline-flex items-center mt-4 text-sm font-medium text-primary hover:text-primary/80'
  },
  
  bento: {
    container: 'py-16 px-4 sm:px-6 lg:px-8',
    header: 'text-center max-w-3xl mx-auto mb-12',
    grid: 'grid gap-4 max-w-7xl mx-auto auto-rows-fr',
    feature: 'bg-background border rounded-2xl p-8 hover:shadow-xl transition-all duration-500 group relative overflow-hidden',
    icon: 'w-12 h-12 text-primary mb-6 relative z-10',
    title: 'text-xl font-bold mb-4 group-hover:text-primary transition-colors relative z-10',
    description: 'text-muted-foreground leading-relaxed relative z-10',
    link: 'inline-flex items-center mt-6 text-sm font-medium text-primary hover:text-primary/80 relative z-10'
  }
};

/**
 * Style variants for different visual presentations
 */
export const styleVariants: Record<FeaturesStyle, any> = {
  modern: {
    container: 'bg-background',
    feature: 'relative',
    icon: 'text-primary',
    title: 'text-foreground font-semibold',
    description: 'text-muted-foreground',
    badge: 'bg-primary/10 text-primary border-primary/20'
  },
  
  minimal: {
    container: 'bg-background',
    feature: 'relative',
    icon: 'text-primary',
    title: 'text-foreground font-medium',
    description: 'text-muted-foreground',
    badge: 'bg-muted text-muted-foreground border-border'
  },
  
  corporate: {
    container: 'bg-slate-50',
    feature: 'relative',
    icon: 'text-blue-600',
    title: 'text-slate-900 font-semibold',
    description: 'text-slate-600',
    badge: 'bg-blue-50 text-blue-700 border-blue-200'
  },
  
  creative: {
    container: 'bg-gradient-to-br from-purple-50 via-white to-blue-50',
    feature: 'relative',
    icon: 'text-transparent bg-gradient-to-r from-purple-500 to-blue-500 bg-clip-text',
    title: 'text-gray-900 font-bold',
    description: 'text-gray-600',
    badge: 'bg-gradient-to-r from-purple-500 to-blue-500 text-white border-transparent'
  },
  
  tech: {
    container: 'bg-slate-900',
    feature: 'bg-slate-800/50 border-slate-700',
    icon: 'text-cyan-400',
    title: 'text-white font-semibold',
    description: 'text-slate-300',
    badge: 'bg-cyan-400/10 text-cyan-400 border-cyan-400/20'
  },
  
  elegant: {
    container: 'bg-neutral-50',
    feature: 'relative',
    icon: 'text-amber-600',
    title: 'text-neutral-900 font-semibold',
    description: 'text-neutral-600',
    badge: 'bg-amber-50 text-amber-800 border-amber-200'
  }
};

/**
 * Theme variants for different color schemes
 */
export const themeVariants: Record<FeaturesTheme, any> = {
  light: {
    container: 'bg-white text-gray-900',
    feature: 'hover:bg-gray-50/80',
    title: 'text-gray-900',
    description: 'text-gray-600',
    icon: 'text-blue-600',
    link: 'text-blue-600 hover:text-blue-700'
  },
  
  dark: {
    container: 'bg-gray-900 text-white',
    feature: 'hover:bg-gray-800/80',
    title: 'text-white',
    description: 'text-gray-300',
    icon: 'text-blue-400',
    link: 'text-blue-400 hover:text-blue-300'
  },
  
  neutral: {
    container: 'bg-gray-50 text-gray-900',
    feature: 'hover:bg-white/80',
    title: 'text-gray-900',
    description: 'text-gray-600',
    icon: 'text-gray-700',
    link: 'text-gray-700 hover:text-gray-900'
  },
  
  branded: {
    container: 'bg-primary/5 text-foreground',
    feature: 'hover:bg-primary/10',
    title: 'text-foreground',
    description: 'text-muted-foreground',
    icon: 'text-primary',
    link: 'text-primary hover:text-primary/80'
  },
  
  gradient: {
    container: 'bg-gradient-to-br from-blue-50 via-white to-purple-50 text-gray-900',
    feature: 'hover:bg-white/60 backdrop-blur-sm',
    title: 'text-gray-900',
    description: 'text-gray-600',
    icon: 'text-transparent bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text',
    link: 'text-blue-600 hover:text-purple-600'
  }
};

/**
 * Column layout configurations
 */
export const columnVariants: Record<FeaturesColumns, string> = {
  1: 'grid-cols-1',
  2: 'grid-cols-1 md:grid-cols-2',
  3: 'grid-cols-1 md:grid-cols-2 lg:grid-cols-3',
  4: 'grid-cols-1 md:grid-cols-2 lg:grid-cols-4',
  6: 'grid-cols-2 md:grid-cols-3 lg:grid-cols-6'
};

/**
 * Spacing variants
 */
export const spacingVariants = {
  tight: {
    section: 'py-8',
    grid: 'gap-4',
    feature: 'space-y-2'
  },
  normal: {
    section: 'py-16',
    grid: 'gap-6',
    feature: 'space-y-3'
  },
  relaxed: {
    section: 'py-20',
    grid: 'gap-8',
    feature: 'space-y-4'
  },
  loose: {
    section: 'py-24',
    grid: 'gap-12',
    feature: 'space-y-6'
  }
};

/**
 * Icon display variants
 */
export const iconDisplayVariants: Record<IconDisplay, string> = {
  none: 'hidden',
  small: 'w-4 h-4',
  default: 'w-6 h-6',
  large: 'w-8 h-8'
};

/**
 * Bento grid layout patterns
 */
export const bentoPatterns = {
  pattern1: {
    // Featured item spans 2 columns
    grid: 'grid-cols-1 md:grid-cols-3 lg:grid-cols-4',
    featured: 'md:col-span-2 lg:col-span-2 md:row-span-2',
    regular: ''
  },
  pattern2: {
    // Featured item spans full width at top
    grid: 'grid-cols-1 md:grid-cols-2 lg:grid-cols-3',
    featured: 'md:col-span-2 lg:col-span-3',
    regular: ''
  },
  pattern3: {
    // Mixed sizes
    grid: 'grid-cols-1 md:grid-cols-4',
    featured: 'md:col-span-2',
    regular: ''
  }
};

/**
 * Complete variants configuration export
 */
export const featuresVariants: FeaturesVariants = {
  layout: layoutVariants,
  style: styleVariants,
  theme: themeVariants,
  columns: columnVariants,
  spacing: spacingVariants,
  iconDisplay: iconDisplayVariants
};