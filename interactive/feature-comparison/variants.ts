/**
 * @fileoverview Feature Comparison variants configuration
 * Style presets for feature comparison tables and grids
 */

import { FeatureComparisonVariants, ComparisonLayout, ComparisonStyle, ComparisonSize } from './types';

/**
 * Layout variants for different comparison presentations
 */
export const layoutVariants: Record<ComparisonLayout, any> = {
  table: {
    container: 'overflow-x-auto',
    table: 'w-full border-collapse',
    thead: 'sticky top-0 z-10',
    tbody: '',
    row: 'border-b border-gray-200 dark:border-gray-700',
    headerRow: 'border-b-2 border-gray-300 dark:border-gray-600',
    cell: 'px-4 py-3 text-left',
    headerCell: 'px-4 py-4 text-left font-semibold',
    planCell: 'px-4 py-6 text-center',
    featureCell: 'px-4 py-3',
    valueCell: 'px-4 py-3 text-center'
  },
  
  cards: {
    container: 'space-y-8',
    grid: 'grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6',
    card: 'bg-white dark:bg-gray-800 rounded-xl shadow-lg p-6 border border-gray-200 dark:border-gray-700',
    header: 'text-center mb-6 pb-6 border-b border-gray-200 dark:border-gray-700',
    features: 'space-y-4',
    feature: 'flex items-center justify-between py-2',
    cta: 'mt-6 pt-6 border-t border-gray-200 dark:border-gray-700'
  },
  
  accordion: {
    container: 'space-y-4',
    section: 'border border-gray-200 dark:border-gray-700 rounded-lg overflow-hidden',
    header: 'bg-gray-50 dark:bg-gray-800 px-6 py-4 cursor-pointer flex items-center justify-between',
    content: 'px-6 py-4 space-y-4',
    collapsed: 'hidden',
    grid: 'grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6'
  },
  
  tabs: {
    container: 'space-y-6',
    tabList: 'flex border-b border-gray-200 dark:border-gray-700 overflow-x-auto',
    tab: 'px-6 py-3 text-sm font-medium border-b-2 border-transparent hover:border-gray-300 dark:hover:border-gray-600 whitespace-nowrap',
    tabActive: 'border-blue-500 text-blue-600 dark:text-blue-400',
    tabContent: 'hidden',
    tabContentActive: 'block',
    comparison: 'grid grid-cols-1 md:grid-cols-2 gap-8',
    planDetails: 'space-y-6'
  },
  
  sidebar: {
    container: 'grid grid-cols-1 lg:grid-cols-4 gap-8',
    sidebar: 'lg:col-span-1 space-y-4',
    content: 'lg:col-span-3',
    sidebarSection: 'bg-gray-50 dark:bg-gray-800 rounded-lg p-4',
    planList: 'space-y-2',
    planItem: 'p-3 rounded-lg cursor-pointer hover:bg-gray-100 dark:hover:bg-gray-700',
    planActive: 'bg-blue-100 dark:bg-blue-900/30 text-blue-600 dark:text-blue-400',
    features: 'space-y-4'
  },
  
  modal: {
    container: 'fixed inset-0 z-50 flex items-center justify-center bg-black/50',
    modal: 'bg-white dark:bg-gray-800 rounded-2xl max-w-6xl max-h-[90vh] w-full mx-4 overflow-hidden',
    header: 'px-6 py-4 border-b border-gray-200 dark:border-gray-700 flex items-center justify-between',
    content: 'p-6 overflow-y-auto max-h-[calc(90vh-120px)]',
    close: 'text-gray-400 hover:text-gray-600 dark:hover:text-gray-300'
  },
  
  split: {
    container: 'grid grid-cols-1 lg:grid-cols-2 gap-8 h-full',
    side: 'space-y-6',
    comparison: 'sticky top-8 bg-gray-50 dark:bg-gray-800 rounded-xl p-6',
    features: 'space-y-4',
    feature: 'flex items-center justify-between py-3 border-b border-gray-200 dark:border-gray-700 last:border-0'
  },
  
  grid: {
    container: 'space-y-8',
    header: 'text-center mb-8',
    grid: 'grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6',
    item: 'bg-white dark:bg-gray-800 rounded-xl shadow-md p-6 border border-gray-200 dark:border-gray-700',
    features: 'space-y-3 mt-4',
    feature: 'flex items-center gap-3'
  }
};

/**
 * Style variants for visual appearance
 */
export const styleVariants: Record<ComparisonStyle, any> = {
  modern: {
    container: '',
    table: 'bg-white dark:bg-gray-800 rounded-xl shadow-lg overflow-hidden',
    header: 'bg-gray-50 dark:bg-gray-900 text-gray-900 dark:text-white',
    cell: 'text-gray-700 dark:text-gray-300',
    planHeader: 'bg-blue-50 dark:bg-blue-900/30 text-blue-900 dark:text-blue-100',
    popularPlan: 'bg-gradient-to-r from-blue-600 to-purple-600 text-white',
    feature: 'text-gray-700 dark:text-gray-300',
    value: 'text-gray-900 dark:text-white font-medium',
    included: 'text-green-600 dark:text-green-400',
    notIncluded: 'text-gray-400 dark:text-gray-600',
    button: 'bg-blue-600 hover:bg-blue-700 text-white font-semibold px-6 py-3 rounded-lg transition-colors',
    secondaryButton: 'bg-gray-200 dark:bg-gray-700 hover:bg-gray-300 dark:hover:bg-gray-600 text-gray-800 dark:text-gray-200 font-medium px-6 py-3 rounded-lg transition-colors'
  },
  
  minimal: {
    container: '',
    table: 'bg-white dark:bg-gray-900',
    header: 'text-gray-900 dark:text-white border-b border-gray-200 dark:border-gray-800',
    cell: 'text-gray-600 dark:text-gray-400',
    planHeader: 'text-gray-900 dark:text-white font-medium',
    popularPlan: 'border-2 border-gray-900 dark:border-white',
    feature: 'text-gray-700 dark:text-gray-300 text-sm',
    value: 'text-gray-900 dark:text-white',
    included: 'text-gray-900 dark:text-white',
    notIncluded: 'text-gray-300 dark:text-gray-700',
    button: 'bg-gray-900 dark:bg-white text-white dark:text-gray-900 font-medium px-6 py-2 transition-colors',
    secondaryButton: 'border border-gray-300 dark:border-gray-600 text-gray-700 dark:text-gray-300 font-medium px-6 py-2 transition-colors'
  },
  
  bordered: {
    container: 'border-2 border-gray-200 dark:border-gray-700 rounded-xl',
    table: 'bg-white dark:bg-gray-800',
    header: 'bg-gray-50 dark:bg-gray-900 text-gray-900 dark:text-white border-b-2 border-gray-200 dark:border-gray-700',
    cell: 'text-gray-700 dark:text-gray-300 border-r border-gray-200 dark:border-gray-700 last:border-r-0',
    planHeader: 'border-2 border-blue-200 dark:border-blue-800 bg-blue-50 dark:bg-blue-900/30 text-blue-900 dark:text-blue-100',
    popularPlan: 'border-2 border-blue-600 bg-blue-600 text-white',
    feature: 'text-gray-700 dark:text-gray-300 border-r border-gray-200 dark:border-gray-700',
    value: 'text-gray-900 dark:text-white font-semibold border-r border-gray-200 dark:border-gray-700 last:border-r-0',
    included: 'text-green-600 dark:text-green-400',
    notIncluded: 'text-gray-400 dark:text-gray-600',
    button: 'border-2 border-blue-600 bg-blue-600 hover:bg-blue-700 text-white font-bold px-6 py-3 rounded-lg transition-all',
    secondaryButton: 'border-2 border-gray-300 dark:border-gray-600 bg-white dark:bg-gray-800 hover:bg-gray-50 dark:hover:bg-gray-700 text-gray-700 dark:text-gray-300 font-semibold px-6 py-3 rounded-lg transition-all'
  },
  
  shadowed: {
    container: '',
    table: 'bg-white dark:bg-gray-800 rounded-2xl shadow-2xl overflow-hidden',
    header: 'bg-gradient-to-r from-gray-50 to-gray-100 dark:from-gray-900 dark:to-gray-800 text-gray-900 dark:text-white',
    cell: 'text-gray-700 dark:text-gray-300',
    planHeader: 'bg-gradient-to-r from-blue-50 to-blue-100 dark:from-blue-900/50 dark:to-blue-900/30 text-blue-900 dark:text-blue-100 shadow-md',
    popularPlan: 'bg-gradient-to-r from-blue-600 to-purple-600 text-white shadow-lg',
    feature: 'text-gray-700 dark:text-gray-300',
    value: 'text-gray-900 dark:text-white font-medium',
    included: 'text-green-600 dark:text-green-400',
    notIncluded: 'text-gray-400 dark:text-gray-600',
    button: 'bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-700 hover:to-purple-700 text-white font-semibold px-6 py-3 rounded-lg shadow-lg hover:shadow-xl transition-all',
    secondaryButton: 'bg-white dark:bg-gray-700 hover:bg-gray-50 dark:hover:bg-gray-600 text-gray-700 dark:text-gray-300 font-medium px-6 py-3 rounded-lg shadow-md hover:shadow-lg transition-all border border-gray-300 dark:border-gray-600'
  },
  
  filled: {
    container: 'bg-gray-100 dark:bg-gray-900 rounded-2xl p-8',
    table: 'bg-white dark:bg-gray-800 rounded-xl shadow-sm',
    header: 'bg-gray-200 dark:bg-gray-700 text-gray-900 dark:text-white',
    cell: 'text-gray-700 dark:text-gray-300 bg-gray-50 dark:bg-gray-800',
    planHeader: 'bg-blue-100 dark:bg-blue-900/50 text-blue-900 dark:text-blue-100',
    popularPlan: 'bg-blue-600 text-white',
    feature: 'text-gray-700 dark:text-gray-300 bg-gray-100 dark:bg-gray-700',
    value: 'text-gray-900 dark:text-white font-medium bg-white dark:bg-gray-800',
    included: 'text-green-600 dark:text-green-400',
    notIncluded: 'text-gray-400 dark:text-gray-600',
    button: 'bg-blue-600 hover:bg-blue-700 text-white font-semibold px-6 py-3 rounded-lg transition-colors shadow-md',
    secondaryButton: 'bg-gray-300 dark:bg-gray-600 hover:bg-gray-400 dark:hover:bg-gray-500 text-gray-800 dark:text-gray-200 font-medium px-6 py-3 rounded-lg transition-colors'
  },
  
  striped: {
    container: '',
    table: 'bg-white dark:bg-gray-800 rounded-xl shadow-md overflow-hidden',
    header: 'bg-gray-50 dark:bg-gray-900 text-gray-900 dark:text-white',
    cell: 'text-gray-700 dark:text-gray-300',
    planHeader: 'bg-blue-50 dark:bg-blue-900/30 text-blue-900 dark:text-blue-100',
    popularPlan: 'bg-blue-600 text-white',
    feature: 'text-gray-700 dark:text-gray-300',
    value: 'text-gray-900 dark:text-white font-medium',
    included: 'text-green-600 dark:text-green-400',
    notIncluded: 'text-gray-400 dark:text-gray-600',
    button: 'bg-blue-600 hover:bg-blue-700 text-white font-semibold px-6 py-3 rounded-lg transition-colors',
    secondaryButton: 'bg-gray-200 dark:bg-gray-700 hover:bg-gray-300 dark:hover:bg-gray-600 text-gray-800 dark:text-gray-200 font-medium px-6 py-3 rounded-lg transition-colors',
    oddRow: 'bg-gray-50 dark:bg-gray-800',
    evenRow: 'bg-white dark:bg-gray-900'
  },
  
  gradient: {
    container: 'bg-gradient-to-br from-blue-50 to-purple-50 dark:from-blue-900/20 dark:to-purple-900/20 rounded-2xl p-8',
    table: 'bg-white/80 dark:bg-gray-800/80 backdrop-blur rounded-xl shadow-xl',
    header: 'bg-gradient-to-r from-blue-600 to-purple-600 text-white',
    cell: 'text-gray-700 dark:text-gray-300',
    planHeader: 'bg-gradient-to-r from-blue-500 to-purple-500 text-white',
    popularPlan: 'bg-gradient-to-r from-yellow-400 to-orange-500 text-white',
    feature: 'text-gray-700 dark:text-gray-300',
    value: 'text-gray-900 dark:text-white font-medium',
    included: 'text-green-600 dark:text-green-400',
    notIncluded: 'text-gray-400 dark:text-gray-600',
    button: 'bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-700 hover:to-purple-700 text-white font-semibold px-6 py-3 rounded-lg transition-all',
    secondaryButton: 'bg-gradient-to-r from-gray-200 to-gray-300 dark:from-gray-700 dark:to-gray-600 hover:from-gray-300 hover:to-gray-400 dark:hover:from-gray-600 dark:hover:to-gray-500 text-gray-800 dark:text-gray-200 font-medium px-6 py-3 rounded-lg transition-all'
  },
  
  glassmorphic: {
    container: 'backdrop-blur-xl bg-white/30 dark:bg-gray-800/30 rounded-2xl border border-white/20 dark:border-gray-700/20 p-8',
    table: 'backdrop-blur-lg bg-white/20 dark:bg-gray-800/20 rounded-xl border border-white/30 dark:border-gray-700/30',
    header: 'backdrop-blur bg-white/40 dark:bg-gray-800/40 text-gray-900 dark:text-white border-b border-white/30 dark:border-gray-700/30',
    cell: 'text-gray-700 dark:text-gray-300',
    planHeader: 'backdrop-blur bg-blue-500/20 text-blue-900 dark:text-blue-100 border border-blue-500/30',
    popularPlan: 'backdrop-blur bg-blue-600/80 text-white',
    feature: 'text-gray-700 dark:text-gray-300',
    value: 'text-gray-900 dark:text-white font-medium',
    included: 'text-green-600 dark:text-green-400',
    notIncluded: 'text-gray-400 dark:text-gray-600',
    button: 'backdrop-blur bg-blue-600/80 hover:bg-blue-700/80 text-white font-semibold px-6 py-3 rounded-lg transition-colors',
    secondaryButton: 'backdrop-blur bg-white/20 dark:bg-gray-800/20 hover:bg-white/30 dark:hover:bg-gray-800/30 text-gray-700 dark:text-gray-300 font-medium px-6 py-3 rounded-lg transition-colors border border-white/30 dark:border-gray-700/30'
  }
};

/**
 * Size variants
 */
export const sizeVariants: Record<ComparisonSize, any> = {
  sm: {
    container: 'text-sm',
    cell: 'px-3 py-2',
    headerCell: 'px-3 py-3',
    planCell: 'px-3 py-4',
    button: 'px-4 py-2 text-sm',
    title: 'text-lg',
    subtitle: 'text-sm',
    description: 'text-sm',
    spacing: 'space-y-3'
  },
  
  md: {
    container: 'text-base',
    cell: 'px-4 py-3',
    headerCell: 'px-4 py-4',
    planCell: 'px-4 py-6',
    button: 'px-6 py-3 text-base',
    title: 'text-xl',
    subtitle: 'text-base',
    description: 'text-base',
    spacing: 'space-y-4'
  },
  
  lg: {
    container: 'text-lg',
    cell: 'px-6 py-4',
    headerCell: 'px-6 py-5',
    planCell: 'px-6 py-8',
    button: 'px-8 py-4 text-lg',
    title: 'text-2xl',
    subtitle: 'text-lg',
    description: 'text-lg',
    spacing: 'space-y-6'
  },
  
  xl: {
    container: 'text-xl',
    cell: 'px-8 py-5',
    headerCell: 'px-8 py-6',
    planCell: 'px-8 py-10',
    button: 'px-10 py-5 text-xl',
    title: 'text-3xl',
    subtitle: 'text-xl',
    description: 'text-xl',
    spacing: 'space-y-8'
  }
};

/**
 * Feature value icons
 */
export const featureIcons = {
  included: `<svg class="w-5 h-5 text-green-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
    <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M5 13l4 4L19 7"/>
  </svg>`,
  notIncluded: `<svg class="w-5 h-5 text-red-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
    <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M6 18L18 6M6 6l12 12"/>
  </svg>`,
  partial: `<svg class="w-5 h-5 text-yellow-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
    <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M20 12H4"/>
  </svg>`,
  info: `<svg class="w-5 h-5 text-blue-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
    <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z"/>
  </svg>`,
  star: `<svg class="w-5 h-5 text-yellow-500" fill="currentColor" viewBox="0 0 20 20">
    <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z"/>
  </svg>`,
  unlimited: `<svg class="w-5 h-5 text-green-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
    <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M13.828 10.172a4 4 0 00-5.656 0l-4 4a4 4 0 105.656 5.656l1.102-1.101m-.758-4.899a4 4 0 005.656 0l4-4a4 4 0 00-5.656-5.656l-1.1 1.1"/>
  </svg>`
};

/**
 * Importance level colors
 */
export const importanceColors = {
  low: 'text-gray-500 dark:text-gray-400',
  medium: 'text-blue-600 dark:text-blue-400',
  high: 'text-orange-600 dark:text-orange-400',
  critical: 'text-red-600 dark:text-red-400'
};

/**
 * Plan color themes
 */
export const planColors = {
  blue: {
    header: 'bg-blue-500 text-white',
    badge: 'bg-blue-100 text-blue-800',
    button: 'bg-blue-600 hover:bg-blue-700 text-white',
    highlight: 'border-blue-500'
  },
  green: {
    header: 'bg-green-500 text-white',
    badge: 'bg-green-100 text-green-800',
    button: 'bg-green-600 hover:bg-green-700 text-white',
    highlight: 'border-green-500'
  },
  purple: {
    header: 'bg-purple-500 text-white',
    badge: 'bg-purple-100 text-purple-800',
    button: 'bg-purple-600 hover:bg-purple-700 text-white',
    highlight: 'border-purple-500'
  },
  orange: {
    header: 'bg-orange-500 text-white',
    badge: 'bg-orange-100 text-orange-800',
    button: 'bg-orange-600 hover:bg-orange-700 text-white',
    highlight: 'border-orange-500'
  },
  red: {
    header: 'bg-red-500 text-white',
    badge: 'bg-red-100 text-red-800',
    button: 'bg-red-600 hover:bg-red-700 text-white',
    highlight: 'border-red-500'
  },
  gray: {
    header: 'bg-gray-500 text-white',
    badge: 'bg-gray-100 text-gray-800',
    button: 'bg-gray-600 hover:bg-gray-700 text-white',
    highlight: 'border-gray-500'
  }
};

/**
 * Animation presets
 */
export const animationPresets = {
  fadeIn: 'animate-fade-in',
  slideUp: 'animate-slide-up',
  slideDown: 'animate-slide-down',
  bounceIn: 'animate-bounce-in',
  scaleIn: 'animate-scale-in'
};

/**
 * Spacing classes
 */
export const spacingClasses = {
  none: 'gap-0',
  sm: 'gap-2',
  md: 'gap-4',
  lg: 'gap-6',
  xl: 'gap-8'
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
 * Complete variants export
 */
export const featureComparisonVariants: FeatureComparisonVariants = {
  layout: layoutVariants,
  style: styleVariants,
  size: sizeVariants
};