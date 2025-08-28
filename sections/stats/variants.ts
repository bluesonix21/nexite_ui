/**
 * @fileoverview Stats component variants configuration
 * Professional styling variants for statistics, counters, and metrics sections
 */

import { 
  StatsVariants, 
  StatsVariant, 
  StatsStyle, 
  StatsTheme
} from './types';

/**
 * Layout variants for different stats presentation styles
 */
export const layoutVariants: Record<StatsVariant, any> = {
  grid: {
    container: 'py-16 px-4 sm:px-6 lg:px-8',
    layout: 'max-w-7xl mx-auto space-y-12',
    grid: 'grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8',
    item: 'text-center p-6 rounded-xl bg-card border border-border hover:shadow-lg transition-all duration-300',
    header: 'space-y-4 text-center mb-12'
  },
  
  row: {
    container: 'py-16 px-4 sm:px-6 lg:px-8',
    layout: 'max-w-7xl mx-auto space-y-12',
    grid: 'flex flex-wrap justify-center gap-12 lg:gap-16',
    item: 'text-center min-w-0 flex-1 p-6',
    header: 'space-y-4 text-center mb-12'
  },
  
  column: {
    container: 'py-16 px-4 sm:px-6 lg:px-8',
    layout: 'max-w-3xl mx-auto space-y-12',
    grid: 'space-y-8',
    item: 'flex items-center justify-between p-6 rounded-xl bg-card border border-border hover:shadow-md transition-all duration-300',
    header: 'space-y-4 text-center mb-12'
  },
  
  cards: {
    container: 'py-16 px-4 sm:px-6 lg:px-8',
    layout: 'max-w-7xl mx-auto space-y-12',
    grid: 'grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6',
    item: 'bg-card rounded-2xl border border-border p-8 hover:shadow-xl hover:-translate-y-1 transition-all duration-500',
    header: 'space-y-4 text-center mb-12'
  },
  
  minimal: {
    container: 'py-12 px-4 sm:px-6 lg:px-8',
    layout: 'max-w-6xl mx-auto space-y-8',
    grid: 'grid grid-cols-2 md:grid-cols-4 gap-8',
    item: 'text-center space-y-2',
    header: 'space-y-2 text-center mb-8'
  },
  
  dashboard: {
    container: 'py-16 px-4 sm:px-6 lg:px-8',
    layout: 'max-w-7xl mx-auto space-y-8',
    grid: 'grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6',
    item: 'bg-card rounded-lg border border-border p-6 shadow-sm hover:shadow-md transition-shadow duration-300',
    header: 'space-y-4 mb-8'
  },
  
  infographic: {
    container: 'py-20 px-4 sm:px-6 lg:px-8',
    layout: 'max-w-6xl mx-auto space-y-16',
    grid: 'flex flex-wrap justify-center items-end gap-8 lg:gap-12',
    item: 'text-center p-8 relative',
    header: 'space-y-6 text-center mb-16'
  },
  
  timeline: {
    container: 'py-16 px-4 sm:px-6 lg:px-8',
    layout: 'max-w-5xl mx-auto space-y-12',
    grid: 'relative space-y-8',
    item: 'flex items-center space-x-8 group relative p-6',
    header: 'space-y-4 text-center mb-12'
  },
  
  comparison: {
    container: 'py-16 px-4 sm:px-6 lg:px-8',
    layout: 'max-w-7xl mx-auto space-y-12',
    grid: 'grid grid-cols-1 lg:grid-cols-2 gap-8',
    item: 'bg-card rounded-xl border border-border p-8 space-y-6',
    header: 'space-y-4 text-center mb-12'
  },
  
  featured: {
    container: 'py-20 px-4 sm:px-6 lg:px-8',
    layout: 'max-w-7xl mx-auto space-y-16',
    grid: 'grid grid-cols-1 lg:grid-cols-12 gap-8',
    item: 'bg-card rounded-2xl border border-border p-10 hover:shadow-2xl transition-all duration-700',
    header: 'space-y-6 text-center mb-16'
  }
};

/**
 * Style variants for different visual presentations
 */
export const styleVariants: Record<StatsStyle, any> = {
  modern: {
    container: 'bg-background',
    item: 'bg-card rounded-xl border border-border shadow-sm hover:shadow-lg transition-all duration-300',
    value: 'text-4xl lg:text-5xl font-bold text-foreground mb-2',
    label: 'text-lg font-semibold text-foreground mb-1',
    description: 'text-sm text-muted-foreground',
    icon: 'w-12 h-12 text-primary mb-4 mx-auto',
    trend: 'inline-flex items-center text-sm font-medium',
    progress: 'w-full bg-muted rounded-full h-2 overflow-hidden'
  },
  
  classic: {
    container: 'bg-slate-50',
    item: 'bg-white rounded-lg border border-slate-200 shadow-sm hover:shadow-md transition-all duration-300',
    value: 'text-4xl font-bold text-slate-900 mb-2',
    label: 'text-lg font-semibold text-slate-800 mb-1',
    description: 'text-sm text-slate-600',
    icon: 'w-10 h-10 text-blue-600 mb-4 mx-auto',
    trend: 'inline-flex items-center text-sm font-medium',
    progress: 'w-full bg-slate-200 rounded-full h-2'
  },
  
  minimal: {
    container: 'bg-background',
    item: 'group',
    value: 'text-3xl font-medium text-foreground mb-1',
    label: 'text-base font-medium text-foreground',
    description: 'text-xs text-muted-foreground',
    icon: 'w-8 h-8 text-muted-foreground mb-3 mx-auto',
    trend: 'text-xs font-medium',
    progress: 'w-full bg-muted rounded h-1'
  },
  
  bold: {
    container: 'bg-gradient-to-br from-slate-900 to-slate-800',
    item: 'bg-white/10 backdrop-blur-sm rounded-2xl border border-white/20 hover:bg-white/20 transition-all duration-500',
    value: 'text-5xl lg:text-6xl font-black text-white mb-3',
    label: 'text-xl font-bold text-white mb-2',
    description: 'text-sm text-white/80',
    icon: 'w-16 h-16 text-white mb-6 mx-auto',
    trend: 'inline-flex items-center text-sm font-bold text-white',
    progress: 'w-full bg-white/20 rounded-full h-3'
  },
  
  corporate: {
    container: 'bg-gray-50',
    item: 'bg-white rounded-lg border border-gray-200 shadow-sm hover:shadow-lg transition-all duration-300',
    value: 'text-4xl font-semibold text-gray-900 mb-2',
    label: 'text-lg font-medium text-gray-800 mb-1',
    description: 'text-sm text-gray-600',
    icon: 'w-12 h-12 text-blue-600 mb-4 mx-auto',
    trend: 'inline-flex items-center text-sm font-medium',
    progress: 'w-full bg-gray-200 rounded-full h-2'
  },
  
  creative: {
    container: 'bg-gradient-to-br from-purple-100 via-pink-50 to-orange-100',
    item: 'bg-white/80 backdrop-blur-sm rounded-3xl border-2 border-white/50 shadow-xl hover:shadow-2xl hover:scale-105 transition-all duration-500',
    value: 'text-4xl lg:text-5xl font-bold bg-gradient-to-r from-purple-600 via-pink-600 to-orange-600 bg-clip-text text-transparent mb-3',
    label: 'text-lg font-bold text-gray-800 mb-2',
    description: 'text-sm text-gray-600',
    icon: 'w-14 h-14 text-purple-600 mb-6 mx-auto',
    trend: 'inline-flex items-center text-sm font-bold',
    progress: 'w-full bg-gradient-to-r from-purple-200 to-pink-200 rounded-full h-3'
  },
  
  tech: {
    container: 'bg-slate-900',
    item: 'bg-slate-800/50 backdrop-blur-sm rounded-xl border border-slate-700 hover:border-blue-500/50 hover:shadow-lg hover:shadow-blue-500/20 transition-all duration-300',
    value: 'text-4xl font-mono font-bold text-blue-400 mb-2',
    label: 'text-lg font-semibold text-slate-200 mb-1',
    description: 'text-sm text-slate-400',
    icon: 'w-12 h-12 text-blue-500 mb-4 mx-auto',
    trend: 'inline-flex items-center text-sm font-mono',
    progress: 'w-full bg-slate-700 rounded-full h-2'
  },
  
  financial: {
    container: 'bg-green-50',
    item: 'bg-white rounded-lg border border-green-200 shadow-sm hover:shadow-md transition-all duration-300',
    value: 'text-4xl font-bold text-green-800 mb-2',
    label: 'text-lg font-semibold text-gray-800 mb-1',
    description: 'text-sm text-gray-600',
    icon: 'w-12 h-12 text-green-600 mb-4 mx-auto',
    trend: 'inline-flex items-center text-sm font-medium',
    progress: 'w-full bg-green-200 rounded-full h-2'
  },
  
  dashboard: {
    container: 'bg-slate-100',
    item: 'bg-white rounded-lg border border-slate-300 shadow-sm',
    value: 'text-3xl font-semibold text-slate-900 mb-1',
    label: 'text-base font-medium text-slate-700',
    description: 'text-xs text-slate-500',
    icon: 'w-10 h-10 text-slate-600 mb-3',
    trend: 'inline-flex items-center text-xs font-medium',
    progress: 'w-full bg-slate-200 rounded h-1.5'
  },
  
  report: {
    container: 'bg-white',
    item: 'border-l-4 border-blue-500 bg-blue-50/50 p-6',
    value: 'text-3xl font-bold text-gray-900 mb-1',
    label: 'text-base font-semibold text-gray-800',
    description: 'text-sm text-gray-600',
    icon: 'w-8 h-8 text-blue-600 mb-2',
    trend: 'inline-flex items-center text-sm font-medium',
    progress: 'w-full bg-blue-200 rounded h-1.5'
  }
};

/**
 * Theme variants for different color schemes
 */
export const themeVariants: Record<StatsTheme, any> = {
  light: {
    container: 'bg-white text-gray-900',
    background: 'bg-white',
    text: 'text-gray-900',
    accent: 'text-blue-600',
    border: 'border-gray-200',
    value: 'text-gray-900'
  },
  
  dark: {
    container: 'bg-gray-900 text-white',
    background: 'bg-gray-900',
    text: 'text-white',
    accent: 'text-blue-400',
    border: 'border-gray-700',
    value: 'text-white'
  },
  
  primary: {
    container: 'bg-primary/5 text-foreground',
    background: 'bg-primary/5',
    text: 'text-foreground',
    accent: 'text-primary',
    border: 'border-primary/20',
    value: 'text-primary'
  },
  
  success: {
    container: 'bg-green-50 text-green-900',
    background: 'bg-green-50',
    text: 'text-green-900',
    accent: 'text-green-600',
    border: 'border-green-200',
    value: 'text-green-700'
  },
  
  neutral: {
    container: 'bg-gray-100 text-gray-800',
    background: 'bg-gray-100',
    text: 'text-gray-800',
    accent: 'text-gray-600',
    border: 'border-gray-300',
    value: 'text-gray-900'
  },
  
  gradient: {
    container: 'bg-gradient-to-br from-blue-50 via-white to-purple-50 text-gray-900',
    background: 'bg-gradient-to-br from-blue-50 via-white to-purple-50',
    text: 'text-gray-900',
    accent: 'text-purple-600',
    border: 'border-purple-200',
    value: 'text-blue-700'
  },
  
  colorful: {
    container: 'bg-gradient-to-br from-pink-100 via-yellow-100 to-blue-100 text-gray-900',
    background: 'bg-gradient-to-br from-pink-100 via-yellow-100 to-blue-100',
    text: 'text-gray-900',
    accent: 'text-pink-600',
    border: 'border-pink-200',
    value: 'text-gray-900'
  },
  
  monochrome: {
    container: 'bg-white text-black',
    background: 'bg-white',
    text: 'text-black',
    accent: 'text-gray-700',
    border: 'border-gray-400',
    value: 'text-black'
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
  2: 'grid-cols-1 sm:grid-cols-2',
  3: 'grid-cols-1 sm:grid-cols-2 lg:grid-cols-3',
  4: 'grid-cols-1 sm:grid-cols-2 lg:grid-cols-4',
  5: 'grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5',
  6: 'grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-6'
};

/**
 * Icon configurations
 */
export const iconStyles = {
  small: 'w-8 h-8',
  medium: 'w-12 h-12',
  large: 'w-16 h-16',
  xlarge: 'w-20 h-20'
};

/**
 * Progress bar styles
 */
export const progressStyles = {
  thin: 'h-1',
  normal: 'h-2',
  thick: 'h-3',
  chunky: 'h-4'
};

/**
 * Trend indicator styles
 */
export const trendStyles = {
  up: 'text-green-600 bg-green-100',
  down: 'text-red-600 bg-red-100',
  stable: 'text-gray-600 bg-gray-100'
};

/**
 * Animation configurations
 */
export const animationStyles = {
  fadeIn: 'animate-in fade-in duration-500',
  slideUp: 'animate-in slide-in-from-bottom-4 duration-500',
  scaleIn: 'animate-in zoom-in-95 duration-500',
  counterUp: 'transition-all duration-1000 ease-out',
  pulse: 'animate-pulse',
  bounce: 'animate-bounce'
};

/**
 * Hover effect configurations
 */
export const hoverEffects = {
  lift: 'hover:-translate-y-2 hover:shadow-xl transition-all duration-300',
  scale: 'hover:scale-105 transition-transform duration-300',
  glow: 'hover:shadow-2xl hover:shadow-primary/20 transition-shadow duration-300',
  border: 'hover:border-primary transition-colors duration-300',
  background: 'hover:bg-muted/50 transition-colors duration-300'
};

/**
 * Loading skeleton styles
 */
export const skeletonStyles = {
  value: 'animate-pulse bg-gray-200 h-12 w-24 rounded mb-2',
  label: 'animate-pulse bg-gray-200 h-6 w-32 rounded mb-1',
  description: 'animate-pulse bg-gray-200 h-4 w-40 rounded',
  icon: 'animate-pulse bg-gray-200 w-12 h-12 rounded-full mb-4'
};

/**
 * Chart container styles
 */
export const chartStyles = {
  container: 'relative w-full h-64 md:h-80',
  canvas: 'w-full h-full',
  legend: 'flex flex-wrap justify-center gap-4 mt-4',
  tooltip: 'absolute z-10 bg-black/80 text-white text-sm rounded px-2 py-1'
};

/**
 * Achievement badge styles
 */
export const achievementStyles = {
  container: 'grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6',
  item: 'text-center p-6 bg-card rounded-xl border border-border hover:shadow-lg transition-all duration-300',
  badge: 'w-16 h-16 mx-auto mb-4 rounded-full flex items-center justify-center',
  title: 'text-lg font-semibold text-foreground mb-2',
  description: 'text-sm text-muted-foreground'
};

/**
 * Complete variants configuration export
 */
export const statsVariants: StatsVariants = {
  layout: layoutVariants,
  style: styleVariants,
  theme: themeVariants,
  spacing: spacingVariants
};