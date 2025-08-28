/**
 * @fileoverview FAQ component variants configuration
 * Professional styling variants for FAQ sections and accordions
 */

import { 
  FAQVariants, 
  FAQVariant, 
  FAQStyle, 
  FAQTheme
} from './types';

/**
 * Layout variants for different FAQ presentation styles
 */
export const layoutVariants: Record<FAQVariant, any> = {
  accordion: {
    container: 'py-16 px-4 sm:px-6 lg:px-8',
    header: 'text-center max-w-3xl mx-auto mb-12',
    search: 'max-w-xl mx-auto mb-8',
    categories: 'flex flex-wrap justify-center gap-2 mb-8',
    faqs: 'max-w-4xl mx-auto space-y-4',
    faq: 'bg-background border rounded-xl overflow-hidden hover:shadow-lg transition-all duration-300',
    question: 'flex items-center justify-between w-full p-6 text-left',
    answer: 'px-6 pb-6 pt-0'
  },
  
  grid: {
    container: 'py-16 px-4 sm:px-6 lg:px-8',
    header: 'text-center max-w-3xl mx-auto mb-12',
    search: 'max-w-xl mx-auto mb-8',
    categories: 'flex flex-wrap justify-center gap-2 mb-8',
    faqs: 'grid gap-6 max-w-7xl mx-auto',
    faq: 'bg-background border rounded-2xl p-6 hover:shadow-xl transition-all duration-300',
    question: 'font-semibold text-foreground mb-4',
    answer: 'text-muted-foreground leading-relaxed'
  },
  
  list: {
    container: 'py-16 px-4 sm:px-6 lg:px-8',
    header: 'max-w-3xl mx-auto mb-12',
    search: 'max-w-xl mx-auto mb-8',
    categories: 'flex flex-wrap gap-2 mb-8',
    faqs: 'max-w-4xl mx-auto divide-y divide-border',
    faq: 'py-6 hover:bg-accent/5 transition-colors',
    question: 'font-semibold text-foreground mb-3',
    answer: 'text-muted-foreground leading-relaxed'
  },
  
  cards: {
    container: 'py-16 px-4 sm:px-6 lg:px-8',
    header: 'text-center max-w-3xl mx-auto mb-12',
    search: 'max-w-xl mx-auto mb-8',
    categories: 'flex flex-wrap justify-center gap-2 mb-8',
    faqs: 'grid gap-8 max-w-7xl mx-auto',
    faq: 'bg-background border-2 rounded-2xl p-8 hover:border-primary/20 hover:shadow-xl transition-all duration-300 group',
    question: 'font-bold text-foreground mb-4 group-hover:text-primary transition-colors',
    answer: 'text-muted-foreground leading-relaxed'
  },
  
  masonry: {
    container: 'py-16 px-4 sm:px-6 lg:px-8',
    header: 'text-center max-w-3xl mx-auto mb-12',
    search: 'max-w-xl mx-auto mb-8',
    categories: 'flex flex-wrap justify-center gap-2 mb-8',
    faqs: 'columns-1 md:columns-2 lg:columns-3 gap-6 max-w-7xl mx-auto',
    faq: 'break-inside-avoid mb-6 bg-background border rounded-xl p-6 hover:shadow-lg transition-all duration-300',
    question: 'font-semibold text-foreground mb-3',
    answer: 'text-muted-foreground leading-relaxed text-sm'
  },
  
  tabs: {
    container: 'py-16 px-4 sm:px-6 lg:px-8',
    header: 'text-center max-w-3xl mx-auto mb-12',
    search: 'max-w-xl mx-auto mb-8',
    categories: 'flex overflow-x-auto space-x-1 mb-8 scrollbar-hide',
    faqs: 'max-w-4xl mx-auto',
    faq: 'bg-background border rounded-xl p-6 mb-4 hover:shadow-lg transition-all duration-300',
    question: 'font-semibold text-foreground mb-3',
    answer: 'text-muted-foreground leading-relaxed'
  },
  
  search: {
    container: 'py-16 px-4 sm:px-6 lg:px-8',
    header: 'text-center max-w-3xl mx-auto mb-8',
    search: 'max-w-2xl mx-auto mb-12',
    categories: 'hidden',
    faqs: 'max-w-4xl mx-auto space-y-6',
    faq: 'bg-background border rounded-xl p-6 hover:shadow-lg transition-all duration-300',
    question: 'font-semibold text-foreground mb-3',
    answer: 'text-muted-foreground leading-relaxed'
  },
  
  minimal: {
    container: 'py-12 px-4 sm:px-6 lg:px-8',
    header: 'max-w-2xl mx-auto mb-10',
    search: 'max-w-lg mx-auto mb-8',
    categories: 'hidden',
    faqs: 'max-w-3xl mx-auto space-y-8',
    faq: 'border-b border-border pb-8',
    question: 'font-medium text-foreground mb-4',
    answer: 'text-muted-foreground leading-relaxed'
  },
  
  grouped: {
    container: 'py-16 px-4 sm:px-6 lg:px-8',
    header: 'text-center max-w-3xl mx-auto mb-12',
    search: 'max-w-xl mx-auto mb-8',
    categories: 'grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 mb-12',
    faqs: 'max-w-6xl mx-auto space-y-12',
    faq: 'bg-background border rounded-xl p-6 hover:shadow-lg transition-all duration-300',
    question: 'font-semibold text-foreground mb-3',
    answer: 'text-muted-foreground leading-relaxed'
  },
  
  sidebar: {
    container: 'py-16 px-4 sm:px-6 lg:px-8',
    header: 'max-w-7xl mx-auto mb-12',
    search: 'mb-8',
    categories: 'space-y-2 mb-8',
    faqs: 'space-y-4',
    faq: 'bg-background border rounded-xl p-6 hover:shadow-lg transition-all duration-300',
    question: 'font-semibold text-foreground mb-3',
    answer: 'text-muted-foreground leading-relaxed'
  }
};

/**
 * Style variants for different visual presentations
 */
export const styleVariants: Record<FAQStyle, any> = {
  modern: {
    container: 'bg-background',
    faq: 'relative overflow-hidden group',
    question: 'text-foreground font-semibold hover:text-primary transition-colors',
    answer: 'text-muted-foreground',
    icon: 'text-primary',
    badge: 'bg-primary/10 text-primary px-2 py-1 text-xs font-medium rounded-full',
    button: 'bg-primary text-primary-foreground hover:bg-primary/90 transition-colors'
  },
  
  classic: {
    container: 'bg-slate-50',
    faq: 'bg-white shadow-sm',
    question: 'text-slate-900 font-semibold',
    answer: 'text-slate-700',
    icon: 'text-blue-600',
    badge: 'bg-blue-100 text-blue-800 px-2 py-1 text-xs font-medium rounded',
    button: 'bg-blue-600 text-white hover:bg-blue-700 transition-colors'
  },
  
  minimal: {
    container: 'bg-background',
    faq: 'border-0 shadow-none',
    question: 'text-foreground font-medium',
    answer: 'text-muted-foreground',
    icon: 'text-muted-foreground',
    badge: 'text-muted-foreground text-xs',
    button: 'text-primary hover:text-primary/80 transition-colors'
  },
  
  corporate: {
    container: 'bg-slate-100',
    faq: 'bg-white border border-slate-200',
    question: 'text-slate-900 font-semibold',
    answer: 'text-slate-700',
    icon: 'text-slate-600',
    badge: 'bg-slate-100 text-slate-800 px-2 py-1 text-xs font-medium rounded',
    button: 'bg-slate-800 text-white hover:bg-slate-700 transition-colors'
  },
  
  creative: {
    container: 'bg-gradient-to-br from-purple-50 via-white to-blue-50',
    faq: 'bg-white/80 backdrop-blur-sm border-2 border-white/50',
    question: 'text-transparent bg-gradient-to-r from-purple-600 to-blue-600 bg-clip-text font-bold',
    answer: 'text-gray-700',
    icon: 'text-gradient bg-gradient-to-r from-purple-500 to-blue-500',
    badge: 'bg-gradient-to-r from-purple-100 to-blue-100 text-purple-800 px-2 py-1 text-xs font-medium rounded-full',
    button: 'bg-gradient-to-r from-purple-500 to-blue-500 text-white hover:from-purple-600 hover:to-blue-600 transition-all'
  },
  
  outline: {
    container: 'bg-background',
    faq: 'border-2 border-border bg-transparent',
    question: 'text-foreground font-semibold',
    answer: 'text-muted-foreground',
    icon: 'text-primary',
    badge: 'border border-primary text-primary px-2 py-1 text-xs font-medium rounded-full',
    button: 'border-2 border-primary text-primary hover:bg-primary hover:text-primary-foreground transition-colors'
  },
  
  filled: {
    container: 'bg-primary/5',
    faq: 'bg-background border-0 shadow-lg',
    question: 'text-foreground font-semibold',
    answer: 'text-muted-foreground',
    icon: 'text-primary',
    badge: 'bg-primary text-primary-foreground px-2 py-1 text-xs font-medium rounded-full',
    button: 'bg-primary text-primary-foreground hover:bg-primary/90 transition-colors'
  },
  
  flat: {
    container: 'bg-background',
    faq: 'bg-background border-2 border-border shadow-none',
    question: 'text-foreground font-bold',
    answer: 'text-muted-foreground',
    icon: 'text-foreground',
    badge: 'bg-primary text-primary-foreground px-2 py-1 text-xs font-bold rounded-none uppercase',
    button: 'bg-primary text-primary-foreground hover:bg-primary/90 transition-colors shadow-none'
  }
};

/**
 * Theme variants for different color schemes
 */
export const themeVariants: Record<FAQTheme, any> = {
  light: {
    container: 'bg-white text-gray-900',
    faq: 'bg-white hover:bg-gray-50/80 text-gray-900',
    question: 'text-gray-900',
    answer: 'text-gray-600',
    border: 'border-gray-200',
    background: 'bg-white',
    featured: 'ring-2 ring-blue-500 border-blue-500'
  },
  
  dark: {
    container: 'bg-gray-900 text-white',
    faq: 'bg-gray-800 hover:bg-gray-750 text-white',
    question: 'text-white',
    answer: 'text-gray-300',
    border: 'border-gray-700',
    background: 'bg-gray-800',
    featured: 'ring-2 ring-blue-400 border-blue-400'
  },
  
  neutral: {
    container: 'bg-gray-50 text-gray-900',
    faq: 'bg-white hover:bg-gray-50 text-gray-900',
    question: 'text-gray-900',
    answer: 'text-gray-600',
    border: 'border-gray-300',
    background: 'bg-white',
    featured: 'ring-2 ring-gray-900 border-gray-900'
  },
  
  primary: {
    container: 'bg-primary/5 text-foreground',
    faq: 'bg-background hover:bg-primary/5',
    question: 'text-foreground',
    answer: 'text-muted-foreground',
    border: 'border-primary/20',
    background: 'bg-background',
    featured: 'ring-2 ring-primary border-primary bg-primary/5'
  },
  
  colorful: {
    container: 'bg-background text-foreground',
    faq: 'bg-background hover:shadow-lg',
    question: 'text-foreground',
    answer: 'text-muted-foreground',
    border: 'border-border',
    background: 'bg-background',
    featured: 'ring-2 ring-purple-500 border-purple-500 bg-purple-50'
  },
  
  monochrome: {
    container: 'bg-white text-black',
    faq: 'bg-white hover:bg-gray-50 text-black',
    question: 'text-black',
    answer: 'text-gray-600',
    border: 'border-black/20',
    background: 'bg-white',
    featured: 'ring-2 ring-black border-black bg-black/5'
  },
  
  branded: {
    container: 'bg-background text-foreground',
    faq: 'bg-background hover:bg-accent/5',
    question: 'text-foreground',
    answer: 'text-muted-foreground',
    border: 'border-accent/20',
    background: 'bg-background',
    featured: 'ring-2 ring-accent border-accent bg-accent/5'
  }
};

/**
 * Spacing variants
 */
export const spacingVariants = {
  tight: {
    section: 'py-8',
    items: 'space-y-2',
    item: 'p-4',
    content: 'space-y-2'
  },
  normal: {
    section: 'py-16',
    items: 'space-y-4',
    item: 'p-6',
    content: 'space-y-4'
  },
  relaxed: {
    section: 'py-20',
    items: 'space-y-6',
    item: 'p-8',
    content: 'space-y-6'
  },
  loose: {
    section: 'py-24',
    items: 'space-y-8',
    item: 'p-10',
    content: 'space-y-8'
  }
};

/**
 * Grid layout configurations based on FAQ count and variant
 */
export const gridLayouts = {
  sm: 'grid-cols-1',
  md: 'grid-cols-1 md:grid-cols-2',
  lg: 'grid-cols-1 md:grid-cols-2 lg:grid-cols-3',
  xl: 'grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4'
};

/**
 * Search input styles
 */
export const searchVariants = {
  modern: {
    container: 'relative',
    input: 'w-full pl-12 pr-4 py-3 text-base border border-border rounded-xl bg-background focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent',
    icon: 'absolute left-4 top-1/2 transform -translate-y-1/2 text-muted-foreground',
    results: 'absolute top-full left-0 right-0 mt-2 bg-background border border-border rounded-xl shadow-lg z-50 max-h-64 overflow-y-auto'
  },
  
  classic: {
    container: 'relative',
    input: 'w-full pl-10 pr-4 py-2 text-base border border-gray-300 rounded-lg bg-white focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500',
    icon: 'absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400',
    results: 'absolute top-full left-0 right-0 mt-1 bg-white border border-gray-300 rounded-lg shadow-lg z-50 max-h-60 overflow-y-auto'
  },
  
  minimal: {
    container: 'relative',
    input: 'w-full pl-10 pr-4 py-3 text-base border-0 border-b-2 border-border bg-transparent focus:outline-none focus:border-primary',
    icon: 'absolute left-0 top-1/2 transform -translate-y-1/2 text-muted-foreground',
    results: 'absolute top-full left-0 right-0 mt-2 bg-background border-t border-border z-50 max-h-64 overflow-y-auto'
  }
};

/**
 * Category filter styles
 */
export const categoryVariants = {
  buttons: {
    container: 'flex flex-wrap gap-2',
    button: 'px-4 py-2 text-sm font-medium rounded-full border transition-colors',
    buttonActive: 'bg-primary text-primary-foreground border-primary',
    buttonInactive: 'bg-background text-muted-foreground border-border hover:bg-accent'
  },
  
  dropdown: {
    container: 'relative',
    trigger: 'flex items-center justify-between w-full px-4 py-2 text-sm font-medium bg-background border border-border rounded-lg hover:bg-accent transition-colors',
    menu: 'absolute top-full left-0 right-0 mt-1 bg-background border border-border rounded-lg shadow-lg z-50 max-h-60 overflow-y-auto',
    item: 'px-4 py-2 text-sm hover:bg-accent transition-colors cursor-pointer'
  },
  
  chips: {
    container: 'flex flex-wrap gap-2',
    chip: 'inline-flex items-center px-3 py-1 text-sm font-medium rounded-full transition-colors',
    chipActive: 'bg-primary text-primary-foreground',
    chipInactive: 'bg-muted text-muted-foreground hover:bg-accent'
  },
  
  sidebar: {
    container: 'space-y-2',
    item: 'block w-full px-4 py-2 text-sm text-left rounded-lg transition-colors',
    itemActive: 'bg-primary text-primary-foreground',
    itemInactive: 'text-muted-foreground hover:bg-accent hover:text-foreground'
  }
};

/**
 * FAQ accordion animation styles
 */
export const accordionVariants = {
  smooth: {
    question: 'transition-all duration-200 ease-in-out',
    answer: 'transition-all duration-300 ease-in-out',
    icon: 'transition-transform duration-200 ease-in-out'
  },
  
  fast: {
    question: 'transition-all duration-150 ease-in-out',
    answer: 'transition-all duration-200 ease-in-out',
    icon: 'transition-transform duration-150 ease-in-out'
  },
  
  slow: {
    question: 'transition-all duration-300 ease-in-out',
    answer: 'transition-all duration-500 ease-in-out',
    icon: 'transition-transform duration-300 ease-in-out'
  }
};

/**
 * Complete variants configuration export
 */
export const faqVariants: FAQVariants = {
  layout: layoutVariants,
  style: styleVariants,
  theme: themeVariants,
  spacing: spacingVariants
};