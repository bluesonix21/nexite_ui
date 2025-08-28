/**
 * @fileoverview Timeline component variants configuration
 * Professional styling variants for timeline, company history, and process step sections
 */

import { 
  TimelineVariants, 
  TimelineVariant, 
  TimelineStyle, 
  TimelineTheme 
} from './types';

/**
 * Layout variants for different timeline presentations
 */
export const layoutVariants: Record<TimelineVariant, any> = {
  vertical: {
    container: 'py-16 px-4 sm:px-6 lg:px-8',
    layout: 'max-w-4xl mx-auto',
    timeline: 'relative space-y-8',
    item: 'relative flex items-start space-x-6 group',
    connector: 'absolute left-4 top-12 bottom-0 w-0.5 bg-border'
  },
  
  horizontal: {
    container: 'py-16 px-4 sm:px-6 lg:px-8',
    layout: 'max-w-7xl mx-auto overflow-x-auto',
    timeline: 'flex space-x-8 pb-4 min-w-max',
    item: 'flex-shrink-0 w-80 group',
    connector: 'absolute top-4 left-20 right-0 h-0.5 bg-border'
  },
  
  alternating: {
    container: 'py-16 px-4 sm:px-6 lg:px-8',
    layout: 'max-w-6xl mx-auto',
    timeline: 'relative space-y-12',
    item: 'relative flex items-center group',
    connector: 'absolute left-1/2 top-0 bottom-0 w-0.5 bg-border transform -translate-x-1/2'
  },
  
  centered: {
    container: 'py-16 px-4 sm:px-6 lg:px-8',
    layout: 'max-w-4xl mx-auto',
    timeline: 'relative space-y-16',
    item: 'text-center group',
    connector: 'absolute left-1/2 top-0 bottom-0 w-0.5 bg-border transform -translate-x-1/2'
  },
  
  process: {
    container: 'py-16 px-4 sm:px-6 lg:px-8',
    layout: 'max-w-7xl mx-auto',
    timeline: 'grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-8',
    item: 'relative bg-card rounded-xl border border-border p-6 hover:shadow-lg transition-all duration-300 group',
    connector: 'hidden md:block absolute top-1/2 -right-4 w-8 h-0.5 bg-border transform -translate-y-1/2'
  },
  
  roadmap: {
    container: 'py-20 px-4 sm:px-6 lg:px-8',
    layout: 'max-w-7xl mx-auto',
    timeline: 'relative grid grid-cols-1 lg:grid-cols-12 gap-8',
    item: 'lg:col-span-3 relative bg-gradient-to-br from-card to-card/50 rounded-2xl border border-border p-8 hover:shadow-xl hover:scale-105 transition-all duration-500 group',
    connector: 'hidden lg:block absolute top-1/2 -right-4 w-8 h-0.5 bg-gradient-to-r from-primary to-transparent'
  },
  
  history: {
    container: 'py-16 px-4 sm:px-6 lg:px-8',
    layout: 'max-w-5xl mx-auto',
    timeline: 'relative space-y-20',
    item: 'relative flex flex-col lg:flex-row items-start gap-8 group',
    connector: 'absolute left-8 lg:left-1/2 top-0 bottom-0 w-0.5 bg-gradient-to-b from-primary via-border to-primary transform lg:-translate-x-1/2'
  },
  
  milestones: {
    container: 'py-20 px-4 sm:px-6 lg:px-8',
    layout: 'max-w-6xl mx-auto',
    timeline: 'relative grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-12',
    item: 'relative text-center group',
    connector: 'hidden md:block absolute top-8 left-1/2 w-full h-0.5 bg-border transform -translate-x-1/2'
  },
  
  journey: {
    container: 'py-16 px-4 sm:px-6 lg:px-8',
    layout: 'max-w-7xl mx-auto',
    timeline: 'relative overflow-hidden',
    item: 'relative mb-16 group',
    connector: 'absolute top-0 left-1/2 w-full h-full bg-gradient-to-b from-primary/10 to-transparent rounded-3xl transform -translate-x-1/2'
  },
  
  spiral: {
    container: 'py-20 px-4 sm:px-6 lg:px-8',
    layout: 'max-w-6xl mx-auto relative',
    timeline: 'relative h-96 lg:h-[600px]',
    item: 'absolute bg-card rounded-xl border border-border p-4 shadow-lg hover:shadow-xl transition-all duration-300 group',
    connector: 'absolute inset-0 opacity-20'
  }
};

/**
 * Style variants for different visual presentations
 */
export const styleVariants: Record<TimelineStyle, any> = {
  modern: {
    container: 'bg-background',
    item: 'bg-card rounded-xl border border-border shadow-sm hover:shadow-lg transition-all duration-300',
    content: 'space-y-4',
    marker: 'w-8 h-8 bg-primary rounded-full border-4 border-background shadow-lg flex items-center justify-center',
    line: 'bg-border',
    title: 'text-xl font-semibold text-foreground group-hover:text-primary transition-colors',
    description: 'text-muted-foreground leading-relaxed',
    date: 'text-sm font-medium text-primary'
  },
  
  classic: {
    container: 'bg-slate-50',
    item: 'bg-white rounded-lg border border-slate-200 shadow-sm',
    content: 'space-y-3',
    marker: 'w-6 h-6 bg-blue-600 rounded-full border-2 border-white shadow',
    line: 'bg-slate-300',
    title: 'text-lg font-semibold text-slate-900',
    description: 'text-slate-600 leading-relaxed',
    date: 'text-sm text-slate-500 font-medium'
  },
  
  minimal: {
    container: 'bg-background',
    item: 'group',
    content: 'space-y-2',
    marker: 'w-4 h-4 bg-foreground rounded-full',
    line: 'bg-border',
    title: 'text-lg font-medium text-foreground',
    description: 'text-muted-foreground text-sm',
    date: 'text-xs text-muted-foreground uppercase tracking-wider'
  },
  
  corporate: {
    container: 'bg-gray-50',
    item: 'bg-white rounded-lg border border-gray-200 shadow-sm p-6',
    content: 'space-y-4',
    marker: 'w-10 h-10 bg-blue-600 rounded-full border-4 border-white shadow-lg flex items-center justify-center',
    line: 'bg-gray-300',
    title: 'text-xl font-bold text-gray-900',
    description: 'text-gray-700 leading-relaxed',
    date: 'text-sm text-blue-600 font-semibold uppercase tracking-wide'
  },
  
  creative: {
    container: 'bg-gradient-to-br from-purple-50 via-pink-50 to-orange-50',
    item: 'bg-white/80 backdrop-blur-sm rounded-3xl border-2 border-white/50 shadow-xl hover:shadow-2xl hover:scale-105 transition-all duration-500',
    content: 'space-y-4',
    marker: 'w-12 h-12 bg-gradient-to-br from-purple-500 to-pink-500 rounded-full border-4 border-white shadow-lg flex items-center justify-center',
    line: 'bg-gradient-to-b from-purple-300 to-pink-300',
    title: 'text-xl font-bold bg-gradient-to-r from-purple-600 to-pink-600 bg-clip-text text-transparent',
    description: 'text-gray-700 leading-relaxed',
    date: 'text-sm font-semibold text-purple-600'
  },
  
  tech: {
    container: 'bg-slate-900',
    item: 'bg-slate-800/50 backdrop-blur-sm rounded-xl border border-slate-700 hover:border-cyan-500/50 hover:shadow-lg hover:shadow-cyan-500/20 transition-all duration-300',
    content: 'space-y-4',
    marker: 'w-8 h-8 bg-cyan-500 rounded-full border-2 border-slate-800 shadow-lg flex items-center justify-center',
    line: 'bg-slate-700',
    title: 'text-lg font-semibold text-white group-hover:text-cyan-400 transition-colors',
    description: 'text-slate-300 leading-relaxed',
    date: 'text-sm text-cyan-400 font-mono'
  },
  
  elegant: {
    container: 'bg-stone-50',
    item: 'bg-white rounded-2xl border border-stone-200 shadow-sm hover:shadow-md transition-all duration-300',
    content: 'space-y-5',
    marker: 'w-10 h-10 bg-stone-600 rounded-full border-4 border-white shadow-lg flex items-center justify-center',
    line: 'bg-stone-300',
    title: 'text-xl font-semibold text-stone-900',
    description: 'text-stone-600 leading-relaxed font-light',
    date: 'text-sm text-stone-500 font-medium italic'
  },
  
  playful: {
    container: 'bg-gradient-to-br from-yellow-50 via-red-50 to-blue-50',
    item: 'bg-white rounded-3xl border-2 border-colorful shadow-lg hover:shadow-xl hover:rotate-1 hover:scale-105 transition-all duration-300',
    content: 'space-y-4',
    marker: 'w-10 h-10 bg-gradient-to-br from-yellow-400 via-red-400 to-blue-400 rounded-full border-4 border-white shadow-lg flex items-center justify-center',
    line: 'bg-gradient-to-b from-yellow-300 via-red-300 to-blue-300',
    title: 'text-xl font-bold text-gray-800',
    description: 'text-gray-600 leading-relaxed',
    date: 'text-sm font-bold text-colorful'
  },
  
  industrial: {
    container: 'bg-zinc-900',
    item: 'bg-zinc-800 rounded border border-zinc-700 shadow-inner',
    content: 'space-y-3',
    marker: 'w-6 h-6 bg-orange-500 rounded border-2 border-zinc-700 shadow',
    line: 'bg-zinc-600',
    title: 'text-lg font-bold text-zinc-100 uppercase tracking-wide',
    description: 'text-zinc-400 font-mono text-sm',
    date: 'text-xs text-orange-500 font-mono uppercase tracking-wider'
  },
  
  academic: {
    container: 'bg-blue-50',
    item: 'bg-white rounded-lg border border-blue-200 shadow-sm',
    content: 'space-y-4',
    marker: 'w-8 h-8 bg-blue-700 rounded-full border-3 border-blue-100 shadow flex items-center justify-center',
    line: 'bg-blue-200',
    title: 'text-xl font-semibold text-blue-900',
    description: 'text-blue-800 leading-relaxed',
    date: 'text-sm text-blue-600 font-medium'
  }
};

/**
 * Theme variants for different color schemes
 */
export const themeVariants: Record<TimelineTheme, any> = {
  light: {
    container: 'bg-white text-gray-900',
    background: 'bg-white',
    text: 'text-gray-900',
    accent: 'text-blue-600',
    border: 'border-gray-200',
    marker: 'bg-blue-600'
  },
  
  dark: {
    container: 'bg-gray-900 text-white',
    background: 'bg-gray-900',
    text: 'text-white',
    accent: 'text-blue-400',
    border: 'border-gray-700',
    marker: 'bg-blue-400'
  },
  
  primary: {
    container: 'bg-primary/5 text-foreground',
    background: 'bg-primary/5',
    text: 'text-foreground',
    accent: 'text-primary',
    border: 'border-primary/20',
    marker: 'bg-primary'
  },
  
  neutral: {
    container: 'bg-gray-100 text-gray-800',
    background: 'bg-gray-100',
    text: 'text-gray-800',
    accent: 'text-gray-600',
    border: 'border-gray-300',
    marker: 'bg-gray-600'
  },
  
  warm: {
    container: 'bg-orange-50 text-orange-900',
    background: 'bg-orange-50',
    text: 'text-orange-900',
    accent: 'text-orange-600',
    border: 'border-orange-200',
    marker: 'bg-orange-600'
  },
  
  cool: {
    container: 'bg-blue-50 text-blue-900',
    background: 'bg-blue-50',
    text: 'text-blue-900',
    accent: 'text-blue-600',
    border: 'border-blue-200',
    marker: 'bg-blue-600'
  },
  
  monochrome: {
    container: 'bg-white text-black',
    background: 'bg-white',
    text: 'text-black',
    accent: 'text-gray-700',
    border: 'border-gray-400',
    marker: 'bg-gray-700'
  },
  
  gradient: {
    container: 'bg-gradient-to-br from-indigo-100 via-purple-100 to-pink-100 text-gray-900',
    background: 'bg-gradient-to-br from-indigo-100 via-purple-100 to-pink-100',
    text: 'text-gray-900',
    accent: 'text-indigo-600',
    border: 'border-indigo-200',
    marker: 'bg-gradient-to-r from-indigo-500 to-purple-500'
  }
};

/**
 * Spacing variants
 */
export const spacingVariants = {
  tight: {
    section: 'py-8',
    items: 'space-y-4',
    content: 'space-y-2',
    padding: 'p-4'
  },
  normal: {
    section: 'py-16',
    items: 'space-y-8',
    content: 'space-y-4',
    padding: 'p-6'
  },
  relaxed: {
    section: 'py-20',
    items: 'space-y-12',
    content: 'space-y-6',
    padding: 'p-8'
  },
  loose: {
    section: 'py-24',
    items: 'space-y-16',
    content: 'space-y-8',
    padding: 'p-10'
  }
};

/**
 * Animation configurations
 */
export const animationStyles = {
  fadeIn: 'animate-in fade-in duration-700',
  slideUp: 'animate-in slide-in-from-bottom-8 duration-700',
  slideLeft: 'animate-in slide-in-from-right-8 duration-700',
  slideRight: 'animate-in slide-in-from-left-8 duration-700',
  scale: 'animate-in zoom-in-95 duration-700',
  stagger: 'animate-in fade-in slide-in-from-bottom-4 duration-700'
};

/**
 * Icon configurations for different event types
 */
export const eventIcons = {
  milestone: '<path d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z"/>',
  achievement: '<path d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z"/>',
  launch: '<path d="M13 10V3L4 14h7v7l9-11h-7z"/>',
  expansion: '<path d="M13 2L3 14h9l-1 8 10-12h-9l1-8z"/>',
  partnership: '<path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2"/>',
  award: '<path d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z"/>',
  funding: '<path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z"/>',
  custom: '<circle cx="12" cy="12" r="10"/>'
};

/**
 * Process step icons
 */
export const processIcons = {
  process: '<path d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z"/>',
  review: '<path d="M15 12a3 3 0 11-6 0 3 3 0 016 0z"/>',
  approval: '<path d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z"/>',
  delivery: '<path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2"/>',
  custom: '<circle cx="12" cy="12" r="10"/>'
};

/**
 * Marker size configurations
 */
export const markerSizes = {
  small: 'w-6 h-6',
  medium: 'w-8 h-8',
  large: 'w-10 h-10',
  xlarge: 'w-12 h-12'
};

/**
 * Line thickness configurations
 */
export const lineThickness = {
  thin: 'w-0.5',
  normal: 'w-1',
  thick: 'w-2',
  heavy: 'w-4'
};

/**
 * Responsive breakpoint configurations
 */
export const responsiveConfigs = {
  mobile: {
    hideImages: true,
    compactView: true,
    singleColumn: true,
    stackedLayout: true
  },
  tablet: {
    hideDescriptions: false,
    twoColumns: true,
    showSummary: true
  },
  desktop: {
    fullLayout: true,
    multiColumn: true,
    showAll: true
  }
};

/**
 * Loading skeleton styles
 */
export const skeletonStyles = {
  marker: 'animate-pulse bg-gray-200 w-8 h-8 rounded-full',
  title: 'animate-pulse bg-gray-200 h-6 w-3/4 rounded',
  description: 'animate-pulse bg-gray-200 h-4 w-full rounded',
  date: 'animate-pulse bg-gray-200 h-4 w-1/3 rounded',
  content: 'animate-pulse bg-gray-200 h-24 w-full rounded-lg'
};

/**
 * Complete variants configuration export
 */
export const timelineVariants: TimelineVariants = {
  layout: layoutVariants,
  style: styleVariants,
  theme: themeVariants,
  spacing: spacingVariants
};