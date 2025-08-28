/**
 * @fileoverview Pricing Tables variants configuration
 * Style presets for pricing comparison tables
 */

import { PricingTablesVariants, PricingLayout, PricingStyle } from './types';

/**
 * Layout variants for different pricing presentations
 */
export const layoutVariants: Record<PricingLayout, any> = {
  cards: {
    container: 'grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4',
    card: 'flex flex-col h-full',
    header: 'p-6 text-center',
    price: 'text-4xl font-bold',
    features: 'p-6 flex-grow',
    footer: 'p-6 pt-0'
  },
  
  table: {
    container: 'overflow-x-auto',
    card: 'table-cell',
    header: 'p-4 text-center border-b',
    price: 'text-3xl font-bold',
    features: 'p-4',
    footer: 'p-4 border-t'
  },
  
  comparison: {
    container: 'overflow-x-auto',
    card: '',
    header: 'sticky top-0 bg-white dark:bg-gray-900 z-10',
    price: 'text-2xl font-bold',
    features: '',
    footer: ''
  },
  
  minimal: {
    container: 'grid grid-cols-1 md:grid-cols-3 gap-8',
    card: 'text-center',
    header: 'mb-6',
    price: 'text-5xl font-light',
    features: 'mb-8 space-y-3',
    footer: ''
  },
  
  featured: {
    container: 'grid grid-cols-1 lg:grid-cols-3 gap-6 items-center',
    card: 'relative',
    header: 'p-8 text-center',
    price: 'text-5xl font-bold',
    features: 'p-8 pt-0',
    footer: 'p-8 pt-0',
    featuredScale: 'lg:scale-110 lg:z-10'
  },
  
  horizontal: {
    container: 'space-y-6',
    card: 'flex flex-col md:flex-row items-center',
    header: 'md:w-1/3 p-6 text-center md:text-left',
    price: 'text-3xl font-bold',
    features: 'md:w-1/3 p-6',
    footer: 'md:w-1/3 p-6'
  },
  
  stacked: {
    container: 'max-w-md mx-auto space-y-4',
    card: '',
    header: 'p-6',
    price: 'text-3xl font-bold',
    features: 'px-6 pb-6',
    footer: 'p-6 pt-0'
  },
  
  gradient: {
    container: 'grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8',
    card: 'relative overflow-hidden',
    header: 'p-8 text-center relative z-10',
    price: 'text-5xl font-black',
    features: 'p-8 relative z-10',
    footer: 'p-8 pt-0 relative z-10'
  }
};

/**
 * Style variants for visual appearance
 */
export const styleVariants: Record<PricingStyle, any> = {
  modern: {
    container: '',
    card: 'bg-white dark:bg-gray-800 rounded-xl shadow-sm hover:shadow-lg transition-shadow',
    header: 'border-b border-gray-200 dark:border-gray-700',
    price: 'text-gray-900 dark:text-white',
    currency: 'text-gray-500 dark:text-gray-400 text-xl align-top',
    period: 'text-gray-500 dark:text-gray-400 text-base font-normal',
    badge: 'bg-blue-600 text-white px-3 py-1 rounded-full text-sm font-semibold',
    features: 'text-gray-600 dark:text-gray-400',
    button: 'w-full bg-blue-600 text-white hover:bg-blue-700 rounded-lg py-3 px-6 font-semibold transition-colors',
    popular: 'ring-2 ring-blue-600 shadow-xl'
  },
  
  minimal: {
    container: '',
    card: 'bg-transparent',
    header: '',
    price: 'text-gray-900 dark:text-white',
    currency: 'text-gray-400 text-lg',
    period: 'text-gray-400 text-sm',
    badge: 'text-blue-600 text-sm font-medium',
    features: 'text-gray-600 dark:text-gray-400',
    button: 'border-2 border-gray-900 dark:border-white text-gray-900 dark:text-white hover:bg-gray-900 hover:text-white dark:hover:bg-white dark:hover:text-gray-900 rounded-md py-2 px-6 font-medium transition-all',
    popular: ''
  },
  
  bordered: {
    container: '',
    card: 'border-2 border-gray-200 dark:border-gray-700 rounded-lg',
    header: 'bg-gray-50 dark:bg-gray-800',
    price: 'text-gray-900 dark:text-white',
    currency: 'text-gray-500 dark:text-gray-400',
    period: 'text-gray-500 dark:text-gray-400',
    badge: 'border-2 border-blue-600 text-blue-600 px-3 py-1 rounded-md text-sm font-semibold',
    features: 'text-gray-600 dark:text-gray-400',
    button: 'w-full border-2 border-blue-600 text-blue-600 hover:bg-blue-600 hover:text-white rounded-md py-3 px-6 font-semibold transition-all',
    popular: 'border-blue-600 border-4'
  },
  
  shadowed: {
    container: '',
    card: 'bg-white dark:bg-gray-900 rounded-2xl shadow-2xl',
    header: 'p-8',
    price: 'text-gray-900 dark:text-white',
    currency: 'text-gray-400',
    period: 'text-gray-400',
    badge: 'bg-gradient-to-r from-blue-600 to-purple-600 text-white px-4 py-2 rounded-full text-sm font-bold shadow-lg',
    features: 'text-gray-600 dark:text-gray-400',
    button: 'w-full bg-gradient-to-r from-blue-600 to-purple-600 text-white rounded-xl py-4 px-8 font-bold shadow-lg hover:shadow-xl transform hover:-translate-y-1 transition-all',
    popular: 'shadow-[0_20px_60px_-15px_rgba(0,0,0,0.3)] scale-105'
  },
  
  gradient: {
    container: '',
    card: 'bg-gradient-to-br from-white to-gray-100 dark:from-gray-800 dark:to-gray-900 rounded-2xl',
    header: '',
    price: 'bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent',
    currency: 'text-gray-500',
    period: 'text-gray-500',
    badge: 'bg-gradient-to-r from-orange-400 to-pink-400 text-white px-3 py-1 rounded-full text-xs font-bold',
    features: 'text-gray-700 dark:text-gray-300',
    button: 'w-full bg-gradient-to-r from-blue-600 to-purple-600 text-white rounded-xl py-3 px-6 font-bold hover:from-blue-700 hover:to-purple-700 transition-all',
    popular: 'bg-gradient-to-br from-blue-500/10 to-purple-500/10 ring-2 ring-purple-500'
  },
  
  glassmorphic: {
    container: 'p-4',
    card: 'backdrop-blur-xl bg-white/30 dark:bg-white/10 rounded-2xl border border-white/20',
    header: '',
    price: 'text-gray-900 dark:text-white',
    currency: 'text-gray-600 dark:text-gray-400',
    period: 'text-gray-600 dark:text-gray-400',
    badge: 'backdrop-blur-sm bg-white/30 px-3 py-1 rounded-full text-sm font-semibold',
    features: 'text-gray-700 dark:text-gray-300',
    button: 'w-full backdrop-blur-sm bg-white/30 hover:bg-white/40 border border-white/30 rounded-xl py-3 px-6 font-semibold transition-all',
    popular: 'bg-gradient-to-br from-blue-500/20 to-purple-500/20'
  },
  
  neon: {
    container: 'bg-gray-900',
    card: 'bg-gray-900 border border-cyan-500/30 rounded-lg hover:shadow-[0_0_30px_rgba(6,182,212,0.3)] transition-all',
    header: '',
    price: 'text-transparent bg-gradient-to-r from-cyan-400 to-blue-400 bg-clip-text',
    currency: 'text-cyan-400',
    period: 'text-gray-500',
    badge: 'bg-purple-500 text-white px-3 py-1 rounded text-xs font-bold animate-pulse',
    features: 'text-gray-400',
    button: 'w-full bg-gradient-to-r from-cyan-500 to-blue-500 text-white rounded-lg py-3 px-6 font-bold hover:shadow-[0_0_20px_rgba(6,182,212,0.5)] transition-all',
    popular: 'border-purple-500 shadow-[0_0_30px_rgba(168,85,247,0.5)]'
  },
  
  brutalist: {
    container: '',
    card: 'bg-white dark:bg-black border-4 border-black dark:border-white',
    header: 'bg-yellow-400 dark:bg-purple-600 border-b-4 border-black dark:border-white',
    price: 'text-black dark:text-white font-black',
    currency: 'text-black dark:text-white',
    period: 'text-black dark:text-white uppercase',
    badge: 'bg-red-500 text-white px-4 py-2 font-black uppercase',
    features: 'text-black dark:text-white font-bold',
    button: 'w-full bg-black dark:bg-white text-white dark:text-black py-4 px-8 font-black uppercase hover:bg-red-500 dark:hover:bg-yellow-400 transition-colors',
    popular: 'rotate-1 scale-110'
  }
};

/**
 * Hover effect configurations
 */
export const hoverEffects = {
  none: '',
  lift: 'hover:-translate-y-2 transition-transform duration-300',
  scale: 'hover:scale-105 transition-transform duration-300',
  glow: 'hover:shadow-[0_0_40px_rgba(59,130,246,0.5)] transition-shadow duration-300',
  tilt: 'hover:rotate-1 transition-transform duration-300'
};

/**
 * Gap classes
 */
export const gapClasses = {
  none: 'gap-0',
  tight: 'gap-4',
  normal: 'gap-6',
  relaxed: 'gap-8',
  loose: 'gap-12'
};

/**
 * Padding presets
 */
export const paddingPresets = {
  none: '',
  sm: 'py-12 px-4',
  md: 'py-16 px-6',
  lg: 'py-20 px-8',
  xl: 'py-24 px-12'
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
 * Complete variants export
 */
export const pricingTablesVariants: PricingTablesVariants = {
  layout: layoutVariants,
  style: styleVariants
};