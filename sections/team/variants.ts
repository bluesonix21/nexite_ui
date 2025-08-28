/**
 * @fileoverview Team component variants configuration
 * Professional styling variants for team and company sections
 */

import { 
  TeamVariants, 
  TeamVariant, 
  TeamStyle, 
  TeamTheme
} from './types';

/**
 * Layout variants for different team presentation styles
 */
export const layoutVariants: Record<TeamVariant, any> = {
  grid: {
    container: 'py-16 px-4 sm:px-6 lg:px-8',
    layout: 'max-w-7xl mx-auto space-y-12',
    grid: 'grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-8',
    member: 'bg-card rounded-xl border border-border p-6 text-center hover:shadow-lg transition-all duration-300 group',
    company: 'max-w-4xl mx-auto text-center space-y-8 mb-16'
  },
  
  list: {
    container: 'py-16 px-4 sm:px-6 lg:px-8',
    layout: 'max-w-4xl mx-auto space-y-12',
    grid: 'space-y-8',
    member: 'flex items-start space-x-6 bg-card rounded-xl border border-border p-6 hover:shadow-md transition-all duration-300',
    company: 'text-center space-y-8 mb-16'
  },
  
  carousel: {
    container: 'py-16 px-4 sm:px-6 lg:px-8',
    layout: 'max-w-7xl mx-auto space-y-12',
    grid: 'flex overflow-x-auto gap-6 pb-4',
    member: 'flex-shrink-0 w-80 bg-card rounded-xl border border-border p-6 text-center hover:shadow-lg transition-all duration-300',
    company: 'max-w-4xl mx-auto text-center space-y-8 mb-16'
  },
  
  masonry: {
    container: 'py-16 px-4 sm:px-6 lg:px-8',
    layout: 'max-w-7xl mx-auto space-y-12',
    grid: 'columns-1 sm:columns-2 lg:columns-3 xl:columns-4 gap-8',
    member: 'break-inside-avoid mb-8 bg-card rounded-xl border border-border p-6 text-center hover:shadow-lg transition-all duration-300',
    company: 'max-w-4xl mx-auto text-center space-y-8 mb-16'
  },
  
  leadership: {
    container: 'py-20 px-4 sm:px-6 lg:px-8',
    layout: 'max-w-6xl mx-auto space-y-16',
    grid: 'grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-12',
    member: 'bg-card rounded-2xl border border-border p-8 text-center hover:shadow-xl transition-all duration-300 group',
    company: 'max-w-4xl mx-auto text-center space-y-12 mb-20'
  },
  
  company: {
    container: 'py-20 px-4 sm:px-6 lg:px-8',
    layout: 'max-w-7xl mx-auto space-y-20',
    grid: 'grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8 mt-16',
    member: 'bg-card rounded-xl border border-border p-6 text-center hover:shadow-lg transition-all duration-300',
    company: 'space-y-16'
  },
  
  culture: {
    container: 'py-16 px-4 sm:px-6 lg:px-8',
    layout: 'max-w-7xl mx-auto space-y-16',
    grid: 'grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6',
    member: 'bg-card rounded-lg border border-border p-4 text-center hover:shadow-md transition-all duration-300',
    company: 'space-y-16'
  },
  
  minimal: {
    container: 'py-12 px-4 sm:px-6 lg:px-8',
    layout: 'max-w-5xl mx-auto space-y-8',
    grid: 'grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6',
    member: 'text-center space-y-4 p-4 hover:bg-muted/20 rounded-lg transition-colors duration-300',
    company: 'max-w-3xl mx-auto text-center space-y-6 mb-12'
  },
  
  detailed: {
    container: 'py-20 px-4 sm:px-6 lg:px-8',
    layout: 'max-w-7xl mx-auto space-y-16',
    grid: 'grid grid-cols-1 lg:grid-cols-2 gap-12',
    member: 'bg-card rounded-2xl border border-border p-10 hover:shadow-xl transition-all duration-300 group',
    company: 'max-w-5xl mx-auto space-y-16 mb-20'
  },
  
  compact: {
    container: 'py-8 px-4 sm:px-6 lg:px-8',
    layout: 'max-w-6xl mx-auto space-y-8',
    grid: 'grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 xl:grid-cols-6 gap-4',
    member: 'text-center space-y-2 p-3 hover:bg-muted/20 rounded-lg transition-colors duration-300',
    company: 'max-w-3xl mx-auto text-center space-y-4 mb-8'
  }
};

/**
 * Style variants for different visual presentations
 */
export const styleVariants: Record<TeamStyle, any> = {
  modern: {
    container: 'bg-background',
    member: 'bg-card rounded-xl border border-border shadow-sm hover:shadow-md transition-all duration-300',
    photo: 'w-24 h-24 rounded-full object-cover mx-auto border-4 border-background shadow-lg',
    name: 'text-xl font-semibold text-foreground group-hover:text-primary transition-colors',
    title: 'text-muted-foreground font-medium',
    bio: 'text-sm text-muted-foreground leading-relaxed',
    expertise: 'inline-flex items-center px-3 py-1 rounded-full text-xs font-medium bg-primary/10 text-primary',
    contact: 'inline-flex items-center justify-center w-8 h-8 rounded-lg bg-muted hover:bg-primary hover:text-primary-foreground transition-colors',
    company: 'bg-card rounded-2xl border border-border p-8 shadow-sm'
  },
  
  classic: {
    container: 'bg-slate-50',
    member: 'bg-white rounded-lg border border-slate-200 shadow-sm hover:shadow-md transition-all duration-300',
    photo: 'w-24 h-24 rounded-full object-cover mx-auto border-4 border-white shadow-md',
    name: 'text-xl font-bold text-slate-900',
    title: 'text-slate-600 font-semibold',
    bio: 'text-sm text-slate-700 leading-relaxed',
    expertise: 'inline-flex items-center px-3 py-1 rounded-full text-xs font-semibold bg-blue-100 text-blue-800',
    contact: 'inline-flex items-center justify-center w-8 h-8 rounded-full bg-slate-100 hover:bg-blue-600 hover:text-white transition-colors',
    company: 'bg-white rounded-lg border border-slate-200 p-8 shadow-sm'
  },
  
  creative: {
    container: 'bg-gradient-to-br from-purple-50 via-white to-pink-50',
    member: 'bg-white/80 backdrop-blur-sm rounded-2xl border-2 border-white/50 shadow-xl hover:shadow-2xl hover:scale-105 transition-all duration-300',
    photo: 'w-28 h-28 rounded-2xl object-cover mx-auto border-4 border-white shadow-lg transform group-hover:rotate-3 transition-transform',
    name: 'text-xl font-bold bg-gradient-to-r from-purple-600 to-pink-600 bg-clip-text text-transparent',
    title: 'text-purple-600 font-medium',
    bio: 'text-gray-700 leading-relaxed',
    expertise: 'inline-flex items-center px-3 py-1 rounded-full text-xs font-bold bg-gradient-to-r from-purple-100 to-pink-100 text-purple-800',
    contact: 'inline-flex items-center justify-center w-10 h-10 rounded-full bg-gradient-to-r from-purple-500 to-pink-500 text-white hover:from-purple-600 hover:to-pink-600 transition-all transform hover:scale-110',
    company: 'bg-white/80 backdrop-blur-sm rounded-2xl border-2 border-white/50 p-10 shadow-xl'
  },
  
  corporate: {
    container: 'bg-slate-100',
    member: 'bg-white rounded-lg border-2 border-slate-300 shadow-lg hover:shadow-xl transition-all duration-300',
    photo: 'w-24 h-24 rounded-sm object-cover mx-auto border-2 border-slate-300',
    name: 'text-xl font-bold text-slate-900 uppercase tracking-wide',
    title: 'text-slate-700 font-bold uppercase text-sm tracking-wider',
    bio: 'text-slate-600 leading-relaxed font-medium',
    expertise: 'inline-flex items-center px-4 py-1 rounded text-xs font-bold bg-slate-800 text-white uppercase tracking-wider',
    contact: 'inline-flex items-center justify-center w-8 h-8 rounded bg-slate-800 text-white hover:bg-slate-700 transition-colors',
    company: 'bg-white rounded-lg border-2 border-slate-300 p-10 shadow-lg'
  },
  
  startup: {
    container: 'bg-background',
    member: 'bg-card rounded-xl border border-border hover:border-primary/50 shadow-sm hover:shadow-lg transition-all duration-300 group',
    photo: 'w-20 h-20 rounded-lg object-cover mx-auto ring-2 ring-primary/20 group-hover:ring-primary/40 transition-all',
    name: 'text-lg font-bold text-foreground group-hover:text-primary transition-colors',
    title: 'text-primary font-semibold text-sm',
    bio: 'text-muted-foreground text-sm leading-relaxed',
    expertise: 'inline-flex items-center px-2 py-1 rounded-md text-xs font-semibold bg-primary/10 text-primary border border-primary/20',
    contact: 'inline-flex items-center justify-center w-7 h-7 rounded-md bg-primary/10 hover:bg-primary hover:text-primary-foreground transition-colors text-primary',
    company: 'bg-card rounded-xl border border-border p-8 shadow-sm'
  },
  
  friendly: {
    container: 'bg-orange-50',
    member: 'bg-white rounded-2xl border-2 border-orange-200 shadow-lg hover:shadow-xl hover:border-orange-300 transition-all duration-300',
    photo: 'w-24 h-24 rounded-full object-cover mx-auto border-4 border-orange-200 shadow-md',
    name: 'text-xl font-bold text-orange-900',
    title: 'text-orange-700 font-semibold',
    bio: 'text-orange-800 leading-relaxed',
    expertise: 'inline-flex items-center px-3 py-1 rounded-full text-xs font-semibold bg-orange-100 text-orange-800',
    contact: 'inline-flex items-center justify-center w-8 h-8 rounded-full bg-orange-100 hover:bg-orange-500 hover:text-white transition-colors text-orange-600',
    company: 'bg-white rounded-2xl border-2 border-orange-200 p-8 shadow-lg'
  },
  
  minimal: {
    container: 'bg-background',
    member: 'hover:bg-muted/20 rounded-lg transition-colors duration-300',
    photo: 'w-16 h-16 rounded-full object-cover mx-auto grayscale hover:grayscale-0 transition-all',
    name: 'text-lg font-medium text-foreground',
    title: 'text-muted-foreground text-sm',
    bio: 'text-muted-foreground text-sm leading-relaxed',
    expertise: 'text-xs text-muted-foreground border-b border-border',
    contact: 'text-muted-foreground hover:text-foreground transition-colors',
    company: 'border-b border-border pb-8'
  },
  
  professional: {
    container: 'bg-gray-50',
    member: 'bg-white rounded-lg border border-gray-200 shadow-sm hover:shadow-md transition-all duration-300',
    photo: 'w-24 h-24 rounded-full object-cover mx-auto border-2 border-gray-200',
    name: 'text-xl font-semibold text-gray-900',
    title: 'text-gray-600 font-medium',
    bio: 'text-gray-700 text-sm leading-relaxed',
    expertise: 'inline-flex items-center px-3 py-1 rounded-full text-xs font-medium bg-gray-100 text-gray-700',
    contact: 'inline-flex items-center justify-center w-8 h-8 rounded-full bg-gray-100 hover:bg-gray-600 hover:text-white transition-colors text-gray-600',
    company: 'bg-white rounded-lg border border-gray-200 p-8 shadow-sm'
  }
};

/**
 * Theme variants for different color schemes
 */
export const themeVariants: Record<TeamTheme, any> = {
  light: {
    container: 'bg-white text-gray-900',
    background: 'bg-white',
    text: 'text-gray-900',
    accent: 'text-blue-600',
    border: 'border-gray-200',
    card: 'bg-white'
  },
  
  dark: {
    container: 'bg-gray-900 text-white',
    background: 'bg-gray-900',
    text: 'text-white',
    accent: 'text-blue-400',
    border: 'border-gray-700',
    card: 'bg-gray-800'
  },
  
  primary: {
    container: 'bg-primary/5 text-foreground',
    background: 'bg-primary/5',
    text: 'text-foreground',
    accent: 'text-primary',
    border: 'border-primary/20',
    card: 'bg-background'
  },
  
  neutral: {
    container: 'bg-gray-100 text-gray-800',
    background: 'bg-gray-100',
    text: 'text-gray-800',
    accent: 'text-gray-600',
    border: 'border-gray-300',
    card: 'bg-white'
  },
  
  gradient: {
    container: 'bg-gradient-to-br from-blue-50 via-white to-purple-50 text-gray-900',
    background: 'bg-gradient-to-br from-blue-50 via-white to-purple-50',
    text: 'text-gray-900',
    accent: 'text-purple-600',
    border: 'border-purple-200',
    card: 'bg-white/80 backdrop-blur-sm'
  },
  
  branded: {
    container: 'bg-background text-foreground',
    background: 'bg-background',
    text: 'text-foreground',
    accent: 'text-primary',
    border: 'border-border',
    card: 'bg-card'
  },
  
  warm: {
    container: 'bg-amber-50 text-amber-900',
    background: 'bg-amber-50',
    text: 'text-amber-900',
    accent: 'text-amber-700',
    border: 'border-amber-200',
    card: 'bg-white'
  },
  
  cool: {
    container: 'bg-slate-50 text-slate-900',
    background: 'bg-slate-50',
    text: 'text-slate-900',
    accent: 'text-slate-700',
    border: 'border-slate-200',
    card: 'bg-white'
  }
};

/**
 * Spacing variants
 */
export const spacingVariants = {
  tight: {
    section: 'py-8',
    cards: 'gap-4',
    member: 'p-4',
    company: 'space-y-4'
  },
  normal: {
    section: 'py-16',
    cards: 'gap-8',
    member: 'p-6',
    company: 'space-y-8'
  },
  relaxed: {
    section: 'py-20',
    cards: 'gap-10',
    member: 'p-8',
    company: 'space-y-12'
  },
  loose: {
    section: 'py-24',
    cards: 'gap-12',
    member: 'p-10',
    company: 'space-y-16'
  }
};

/**
 * Member card sizes
 */
export const memberCardSizes = {
  small: {
    photo: 'w-16 h-16',
    name: 'text-base',
    title: 'text-sm',
    bio: 'text-xs',
    padding: 'p-4'
  },
  medium: {
    photo: 'w-20 h-20',
    name: 'text-lg',
    title: 'text-sm',
    bio: 'text-sm',
    padding: 'p-6'
  },
  large: {
    photo: 'w-24 h-24',
    name: 'text-xl',
    title: 'text-base',
    bio: 'text-sm',
    padding: 'p-8'
  },
  xlarge: {
    photo: 'w-32 h-32',
    name: 'text-2xl',
    title: 'text-lg',
    bio: 'text-base',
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
 * Photo aspect ratios
 */
export const photoAspectRatios = {
  square: 'aspect-square',
  portrait: 'aspect-[3/4]',
  landscape: 'aspect-[4/3]',
  auto: 'aspect-auto'
};

/**
 * Company section layouts
 */
export const companySectionLayouts = {
  centered: 'text-center max-w-4xl mx-auto',
  left: 'text-left max-w-6xl',
  right: 'text-right max-w-6xl',
  split: 'grid grid-cols-1 lg:grid-cols-2 gap-12 items-center',
  stacked: 'space-y-16'
};

/**
 * Value card styles
 */
export const valueCardStyles = {
  icon: 'flex flex-col items-center text-center space-y-4 p-6 bg-card rounded-xl border border-border',
  minimal: 'space-y-3 p-4',
  highlighted: 'bg-primary/5 border-primary/20 rounded-xl p-6 space-y-4',
  badge: 'inline-flex items-center space-x-3 bg-card rounded-full px-6 py-3 border border-border'
};

/**
 * Award display styles
 */
export const awardStyles = {
  card: 'bg-card rounded-xl border border-border p-6 text-center space-y-4',
  badge: 'inline-flex items-center space-x-2 bg-yellow-50 text-yellow-800 rounded-full px-4 py-2 border border-yellow-200',
  minimal: 'text-center space-y-2',
  detailed: 'flex items-start space-x-4 p-6 bg-card rounded-xl border border-border'
};

/**
 * Statistic display styles
 */
export const statStyles = {
  large: 'text-center space-y-2 p-6',
  compact: 'text-center space-y-1 p-3',
  horizontal: 'flex items-center justify-between p-4 bg-card rounded-lg border border-border',
  card: 'bg-card rounded-xl border border-border p-6 text-center space-y-3'
};

/**
 * Social link styles
 */
export const socialLinkStyles = {
  icon: 'inline-flex items-center justify-center w-10 h-10 rounded-full bg-muted hover:bg-primary hover:text-primary-foreground transition-colors',
  button: 'inline-flex items-center space-x-2 px-4 py-2 rounded-lg bg-muted hover:bg-primary hover:text-primary-foreground transition-colors',
  minimal: 'text-muted-foreground hover:text-primary transition-colors',
  badge: 'inline-flex items-center space-x-2 bg-card rounded-full px-4 py-2 border border-border hover:border-primary transition-colors'
};

/**
 * Filter and search styles
 */
export const filterStyles = {
  tabs: 'inline-flex items-center space-x-1 bg-muted rounded-lg p-1',
  dropdown: 'inline-flex items-center space-x-2 px-4 py-2 bg-card rounded-lg border border-border',
  chips: 'flex flex-wrap gap-2',
  sidebar: 'space-y-4 p-4 bg-card rounded-xl border border-border'
};

/**
 * Complete variants configuration export
 */
export const teamVariants: TeamVariants = {
  layout: layoutVariants,
  style: styleVariants,
  theme: themeVariants,
  spacing: spacingVariants
};