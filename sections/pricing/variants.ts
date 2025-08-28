/**
 * @fileoverview Pricing component variants configuration
 * Professional styling variants for pricing sections and tables
 */

import { 
  PricingVariants, 
  PricingVariant, 
  PricingStyle, 
  PricingTheme
} from './types';

/**
 * Layout variants for different pricing presentation styles
 */
export const layoutVariants: Record<PricingVariant, any> = {
  table: {
    container: 'py-16 px-4 sm:px-6 lg:px-8',
    header: 'text-center max-w-3xl mx-auto mb-12',
    plans: 'overflow-x-auto',
    plan: 'min-w-[280px] bg-background border rounded-xl p-6 hover:shadow-lg transition-all duration-300',
    features: 'space-y-4 mt-6',
    cta: 'mt-8'
  },
  
  cards: {
    container: 'py-16 px-4 sm:px-6 lg:px-8',
    header: 'text-center max-w-3xl mx-auto mb-12',
    plans: 'grid gap-8 max-w-7xl mx-auto',
    plan: 'bg-background border rounded-2xl p-8 hover:shadow-xl hover:scale-105 transition-all duration-300 relative',
    features: 'space-y-4 mt-8',
    cta: 'mt-10'
  },
  
  comparison: {
    container: 'py-16 px-4 sm:px-6 lg:px-8',
    header: 'text-center max-w-4xl mx-auto mb-12',
    plans: 'overflow-x-auto max-w-7xl mx-auto',
    plan: 'min-w-[300px] bg-background border rounded-xl',
    features: 'divide-y divide-border',
    cta: 'p-6 border-t border-border'
  },
  
  minimal: {
    container: 'py-12 px-4 sm:px-6 lg:px-8',
    header: 'max-w-2xl mx-auto mb-10',
    plans: 'grid gap-6 max-w-5xl mx-auto',
    plan: 'border-l-4 border-primary/20 pl-6 py-6 hover:border-primary/50 transition-colors',
    features: 'space-y-2 mt-4 text-sm',
    cta: 'mt-6'
  },
  
  list: {
    container: 'py-16 px-4 sm:px-6 lg:px-8',
    header: 'max-w-3xl mx-auto mb-12',
    plans: 'max-w-4xl mx-auto space-y-8',
    plan: 'flex flex-col md:flex-row md:items-center bg-background border rounded-xl p-6 hover:shadow-lg transition-all duration-300',
    features: 'flex flex-wrap gap-4 mt-4 md:mt-0 md:ml-8',
    cta: 'mt-6 md:mt-0 md:ml-auto md:shrink-0'
  },
  
  toggle: {
    container: 'py-16 px-4 sm:px-6 lg:px-8',
    header: 'text-center max-w-3xl mx-auto mb-12',
    plans: 'grid gap-8 max-w-6xl mx-auto mt-12',
    plan: 'bg-background border rounded-2xl p-8 hover:shadow-xl transition-all duration-300 relative',
    features: 'space-y-4 mt-8',
    cta: 'mt-10'
  },
  
  slider: {
    container: 'py-16 px-4 sm:px-6 lg:px-8 relative',
    header: 'text-center max-w-3xl mx-auto mb-12',
    plans: 'flex overflow-x-auto snap-x snap-mandatory space-x-6 max-w-7xl mx-auto pb-4 scrollbar-hide',
    plan: 'flex-shrink-0 w-80 bg-background border rounded-2xl p-8 snap-start',
    features: 'space-y-4 mt-8',
    cta: 'mt-10'
  },
  
  masonry: {
    container: 'py-16 px-4 sm:px-6 lg:px-8',
    header: 'text-center max-w-3xl mx-auto mb-12',
    plans: 'columns-1 md:columns-2 lg:columns-3 gap-8 max-w-7xl mx-auto',
    plan: 'break-inside-avoid mb-8 bg-background border rounded-xl p-6 hover:shadow-lg transition-all duration-300',
    features: 'space-y-3 mt-6',
    cta: 'mt-8'
  },
  
  accordion: {
    container: 'py-16 px-4 sm:px-6 lg:px-8',
    header: 'text-center max-w-3xl mx-auto mb-12',
    plans: 'max-w-4xl mx-auto space-y-4',
    plan: 'bg-background border rounded-xl overflow-hidden hover:shadow-lg transition-all duration-300',
    features: 'px-6 pb-6 space-y-3',
    cta: 'px-6 pb-6'
  },
  
  tier: {
    container: 'py-16 px-4 sm:px-6 lg:px-8',
    header: 'text-center max-w-3xl mx-auto mb-12',
    plans: 'max-w-6xl mx-auto',
    plan: 'relative',
    features: 'space-y-4 mt-8',
    cta: 'mt-10'
  }
};

/**
 * Style variants for different visual presentations
 */
export const styleVariants: Record<PricingStyle, any> = {
  modern: {
    container: 'bg-background',
    plan: 'relative overflow-hidden group',
    header: 'relative z-10',
    price: 'text-foreground font-bold',
    features: 'relative z-10',
    cta: 'relative z-10',
    badge: 'absolute top-4 right-4 bg-primary text-primary-foreground px-3 py-1 text-xs font-medium rounded-full'
  },
  
  classic: {
    container: 'bg-slate-50',
    plan: 'bg-white shadow-md',
    header: 'border-b border-slate-200 pb-4',
    price: 'text-slate-900 font-bold',
    features: 'text-slate-700',
    cta: 'border-t border-slate-200 pt-4',
    badge: 'bg-blue-600 text-white px-3 py-1 text-xs font-semibold rounded uppercase tracking-wide'
  },
  
  minimal: {
    container: 'bg-background',
    plan: 'border-0 shadow-none',
    header: 'border-b border-border pb-4 mb-4',
    price: 'text-foreground font-semibold',
    features: 'text-muted-foreground',
    cta: '',
    badge: 'text-primary font-medium text-sm'
  },
  
  corporate: {
    container: 'bg-slate-100',
    plan: 'bg-white border border-slate-300 shadow-sm',
    header: 'bg-slate-50 -m-6 mb-6 p-6',
    price: 'text-slate-900 font-bold',
    features: 'text-slate-700',
    cta: 'bg-slate-50 -m-6 mt-6 p-6',
    badge: 'bg-slate-800 text-white px-3 py-1 text-xs font-semibold rounded'
  },
  
  creative: {
    container: 'bg-gradient-to-br from-purple-50 via-white to-blue-50',
    plan: 'bg-white/80 backdrop-blur-sm border-2 border-white/50 shadow-xl',
    header: 'relative',
    price: 'text-transparent bg-gradient-to-r from-purple-600 to-blue-600 bg-clip-text font-bold',
    features: 'text-gray-700',
    cta: 'relative',
    badge: 'bg-gradient-to-r from-purple-500 to-blue-500 text-white px-3 py-1 text-xs font-semibold rounded-full'
  },
  
  gradient: {
    container: 'bg-gradient-to-br from-primary/10 to-secondary/10',
    plan: 'bg-gradient-to-br from-white to-gray-50 border-2 border-white/20 shadow-xl',
    header: 'relative',
    price: 'text-foreground font-bold',
    features: 'text-muted-foreground',
    cta: 'relative',
    badge: 'bg-gradient-to-r from-primary to-secondary text-white px-3 py-1 text-xs font-semibold rounded-full'
  },
  
  glass: {
    container: 'bg-background',
    plan: 'bg-white/10 backdrop-blur-md border border-white/20 shadow-xl',
    header: 'relative',
    price: 'text-foreground font-bold',
    features: 'text-muted-foreground',
    cta: 'relative',
    badge: 'bg-white/20 backdrop-blur-sm border border-white/30 text-foreground px-3 py-1 text-xs font-semibold rounded-full'
  },
  
  flat: {
    container: 'bg-background',
    plan: 'bg-background border-2 border-border shadow-none',
    header: 'border-b-2 border-border pb-4',
    price: 'text-foreground font-bold',
    features: 'text-muted-foreground',
    cta: 'border-t-2 border-border pt-4',
    badge: 'bg-primary text-primary-foreground px-3 py-1 text-xs font-bold rounded-none uppercase'
  }
};

/**
 * Theme variants for different color schemes
 */
export const themeVariants: Record<PricingTheme, any> = {
  light: {
    container: 'bg-white text-gray-900',
    plan: 'bg-white hover:bg-gray-50/80 text-gray-900 border-gray-200',
    popular: 'ring-2 ring-blue-500 border-blue-500',
    header: 'text-gray-900',
    price: 'text-gray-900',
    features: 'text-gray-600',
    cta: 'bg-blue-600 hover:bg-blue-700 text-white',
    border: 'border-gray-200'
  },
  
  dark: {
    container: 'bg-gray-900 text-white',
    plan: 'bg-gray-800 hover:bg-gray-750 text-white border-gray-700',
    popular: 'ring-2 ring-blue-400 border-blue-400',
    header: 'text-white',
    price: 'text-white',
    features: 'text-gray-300',
    cta: 'bg-blue-500 hover:bg-blue-600 text-white',
    border: 'border-gray-600'
  },
  
  neutral: {
    container: 'bg-gray-50 text-gray-900',
    plan: 'bg-white hover:bg-gray-50 text-gray-900 border-gray-300',
    popular: 'ring-2 ring-gray-900 border-gray-900',
    header: 'text-gray-900',
    price: 'text-gray-900',
    features: 'text-gray-600',
    cta: 'bg-gray-800 hover:bg-gray-900 text-white',
    border: 'border-gray-300'
  },
  
  primary: {
    container: 'bg-primary/5 text-foreground',
    plan: 'bg-background hover:bg-primary/5 border-border',
    popular: 'ring-2 ring-primary border-primary bg-primary/5',
    header: 'text-foreground',
    price: 'text-foreground',
    features: 'text-muted-foreground',
    cta: 'bg-primary hover:bg-primary/90 text-primary-foreground',
    border: 'border-primary/20'
  },
  
  colorful: {
    container: 'bg-background text-foreground',
    plan: 'bg-background hover:shadow-lg border-border',
    popular: 'ring-2 ring-purple-500 border-purple-500 bg-purple-50',
    header: 'text-foreground',
    price: 'text-foreground',
    features: 'text-muted-foreground',
    cta: 'bg-gradient-to-r from-purple-500 to-pink-500 hover:from-purple-600 hover:to-pink-600 text-white',
    border: 'border-border'
  },
  
  monochrome: {
    container: 'bg-white text-black',
    plan: 'bg-white hover:bg-gray-50 text-black border-black/20',
    popular: 'ring-2 ring-black border-black bg-black/5',
    header: 'text-black',
    price: 'text-black',
    features: 'text-gray-600',
    cta: 'bg-black hover:bg-gray-800 text-white',
    border: 'border-black/20'
  },
  
  branded: {
    container: 'bg-background text-foreground',
    plan: 'bg-background hover:bg-accent/5 border-border',
    popular: 'ring-2 ring-accent border-accent bg-accent/5',
    header: 'text-foreground',
    price: 'text-foreground',
    features: 'text-muted-foreground',
    cta: 'bg-accent hover:bg-accent/90 text-accent-foreground',
    border: 'border-accent/20'
  }
};

/**
 * Spacing variants
 */
export const spacingVariants = {
  tight: {
    section: 'py-8',
    plans: 'gap-4',
    plan: 'p-4',
    features: 'space-y-2 mt-4'
  },
  normal: {
    section: 'py-16',
    plans: 'gap-8',
    plan: 'p-6',
    features: 'space-y-4 mt-6'
  },
  relaxed: {
    section: 'py-20',
    plans: 'gap-10',
    plan: 'p-8',
    features: 'space-y-6 mt-8'
  },
  loose: {
    section: 'py-24',
    plans: 'gap-12',
    plan: 'p-10',
    features: 'space-y-8 mt-10'
  }
};

/**
 * Grid layout configurations based on number of plans
 */
export const gridLayouts = {
  1: 'grid-cols-1 max-w-sm mx-auto',
  2: 'grid-cols-1 md:grid-cols-2 max-w-4xl mx-auto',
  3: 'grid-cols-1 md:grid-cols-2 lg:grid-cols-3 max-w-6xl mx-auto',
  4: 'grid-cols-1 md:grid-cols-2 lg:grid-cols-4 max-w-7xl mx-auto',
  5: 'grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5 max-w-7xl mx-auto',
  6: 'grid-cols-1 md:grid-cols-2 lg:grid-cols-3 max-w-7xl mx-auto'
};

/**
 * Feature display variants
 */
export const featureVariants = {
  list: {
    container: 'space-y-3',
    item: 'flex items-center space-x-3',
    icon: 'w-5 h-5 text-green-500 shrink-0',
    text: 'text-sm text-muted-foreground'
  },
  
  grid: {
    container: 'grid grid-cols-1 gap-3',
    item: 'flex items-center space-x-3',
    icon: 'w-4 h-4 text-green-500 shrink-0',
    text: 'text-sm text-muted-foreground'
  },
  
  compact: {
    container: 'space-y-2',
    item: 'flex items-center space-x-2',
    icon: 'w-4 h-4 text-green-500 shrink-0',
    text: 'text-xs text-muted-foreground'
  },
  
  detailed: {
    container: 'space-y-4',
    item: 'space-y-1',
    icon: 'w-5 h-5 text-green-500',
    text: 'text-sm text-muted-foreground',
    description: 'text-xs text-muted-foreground/80'
  }
};

/**
 * Badge positioning and styles
 */
export const badgeVariants = {
  popular: {
    position: 'absolute -top-3 left-1/2 transform -translate-x-1/2',
    style: 'bg-primary text-primary-foreground px-4 py-1 text-sm font-semibold rounded-full shadow-md',
    text: 'Most Popular'
  },
  
  featured: {
    position: 'absolute top-4 right-4',
    style: 'bg-secondary text-secondary-foreground px-3 py-1 text-xs font-medium rounded-full',
    text: 'Featured'
  },
  
  recommended: {
    position: 'absolute -top-3 left-1/2 transform -translate-x-1/2',
    style: 'bg-green-500 text-white px-4 py-1 text-sm font-semibold rounded-full shadow-md',
    text: 'Recommended'
  },
  
  bestseller: {
    position: 'absolute top-0 right-0 transform rotate-12 translate-x-4 -translate-y-2',
    style: 'bg-orange-500 text-white px-3 py-1 text-xs font-bold rounded shadow-md',
    text: 'Best Seller'
  }
};

/**
 * Billing toggle styles
 */
export const billingToggleVariants = {
  modern: {
    container: 'flex items-center justify-center space-x-4 mb-8',
    switch: 'relative inline-flex h-6 w-11 items-center rounded-full bg-gray-200 transition-colors focus:outline-none focus:ring-2 focus:ring-primary focus:ring-offset-2',
    switchActive: 'bg-primary',
    handle: 'inline-block h-4 w-4 transform rounded-full bg-white transition-transform',
    handleActive: 'translate-x-6',
    label: 'text-sm font-medium text-muted-foreground',
    labelActive: 'text-foreground'
  },
  
  tabs: {
    container: 'flex items-center justify-center mb-8',
    wrapper: 'bg-muted p-1 rounded-lg',
    button: 'px-6 py-2 text-sm font-medium rounded-md transition-colors',
    buttonActive: 'bg-background text-foreground shadow-sm',
    buttonInactive: 'text-muted-foreground hover:text-foreground'
  }
};

/**
 * Animation variants
 */
export const animationVariants = {
  fadeIn: 'animate-fade-in',
  slideUp: 'animate-slide-up',
  scaleIn: 'animate-scale-in',
  stagger: 'animate-stagger',
  none: ''
};

/**
 * Complete variants configuration export
 */
export const pricingVariants: PricingVariants = {
  layout: layoutVariants,
  style: styleVariants,
  theme: themeVariants,
  spacing: spacingVariants
};