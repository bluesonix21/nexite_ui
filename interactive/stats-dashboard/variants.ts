/**
 * @fileoverview Stats Dashboard variants configuration
 * Style presets for statistics dashboards
 */

import { StatsDashboardVariants, DashboardLayout, DashboardStyle, ValueDisplay } from './types';

/**
 * Layout variants for different dashboard presentations
 */
export const layoutVariants: Record<DashboardLayout, any> = {
  grid: {
    container: 'grid',
    item: '',
    header: 'mb-2',
    value: 'text-2xl font-bold',
    change: 'text-sm mt-1',
    chart: 'mt-4 h-12'
  },
  
  cards: {
    container: 'grid',
    item: 'bg-white dark:bg-gray-800 rounded-xl p-6 shadow-sm',
    header: 'flex items-center justify-between mb-4',
    value: 'text-3xl font-bold',
    change: 'text-sm mt-2',
    chart: 'mt-6 h-16'
  },
  
  rows: {
    container: 'space-y-4',
    item: 'bg-white dark:bg-gray-800 rounded-lg p-4 flex items-center justify-between',
    header: 'flex items-center gap-3',
    value: 'text-xl font-bold',
    change: 'text-sm ml-2',
    chart: 'ml-4 w-24 h-12'
  },
  
  columns: {
    container: 'flex flex-col space-y-6',
    item: 'bg-white dark:bg-gray-800 rounded-lg p-6',
    header: 'text-center mb-4',
    value: 'text-4xl font-bold text-center',
    change: 'text-center mt-2',
    chart: 'mt-6 h-20'
  },
  
  masonry: {
    container: 'columns-1 md:columns-2 lg:columns-3 xl:columns-4 gap-6',
    item: 'break-inside-avoid mb-6 bg-white dark:bg-gray-800 rounded-xl p-6',
    header: 'mb-3',
    value: 'text-2xl font-bold',
    change: 'text-sm mt-2',
    chart: 'mt-4 h-16'
  },
  
  featured: {
    container: 'grid',
    item: 'bg-white dark:bg-gray-800 rounded-xl p-6',
    featuredItem: 'lg:col-span-2 lg:row-span-2 bg-gradient-to-br from-blue-600 to-purple-600 text-white rounded-2xl p-8',
    header: 'mb-4',
    value: 'text-3xl lg:text-5xl font-bold',
    change: 'text-sm mt-3',
    chart: 'mt-6 h-24'
  },
  
  compact: {
    container: 'grid',
    item: 'bg-white dark:bg-gray-800 rounded-lg p-4',
    header: 'flex items-center justify-between mb-2',
    value: 'text-xl font-bold',
    change: 'text-xs',
    chart: 'mt-2 h-8'
  },
  
  detailed: {
    container: 'grid',
    item: 'bg-white dark:bg-gray-800 rounded-2xl p-8 shadow-lg',
    header: 'mb-6',
    value: 'text-4xl font-black',
    change: 'text-base mt-4',
    chart: 'mt-8 h-32'
  }
};

/**
 * Style variants for visual appearance
 */
export const styleVariants: Record<DashboardStyle, any> = {
  modern: {
    container: '',
    card: 'bg-white dark:bg-gray-800 rounded-xl border border-gray-200 dark:border-gray-700',
    value: 'text-gray-900 dark:text-white',
    label: 'text-gray-600 dark:text-gray-400 font-medium',
    change: 'font-semibold',
    changePositive: 'text-green-600 dark:text-green-400',
    changeNegative: 'text-red-600 dark:text-red-400',
    changeNeutral: 'text-gray-500 dark:text-gray-500',
    icon: 'text-blue-600 dark:text-blue-400',
    progress: 'bg-gray-200 dark:bg-gray-700',
    progressBar: 'bg-blue-600',
    chart: 'text-blue-600'
  },
  
  minimal: {
    container: '',
    card: 'bg-transparent',
    value: 'text-gray-900 dark:text-white',
    label: 'text-gray-500 dark:text-gray-500 text-sm uppercase tracking-wide',
    change: 'font-medium text-sm',
    changePositive: 'text-green-600',
    changeNegative: 'text-red-600',
    changeNeutral: 'text-gray-400',
    icon: 'text-gray-600 dark:text-gray-400',
    progress: 'bg-gray-100 dark:bg-gray-800',
    progressBar: 'bg-gray-900 dark:bg-white',
    chart: 'text-gray-600'
  },
  
  bordered: {
    container: '',
    card: 'bg-white dark:bg-gray-800 border-2 border-gray-200 dark:border-gray-700 rounded-lg',
    value: 'text-gray-900 dark:text-white',
    label: 'text-gray-700 dark:text-gray-300 font-semibold',
    change: 'font-bold',
    changePositive: 'text-green-700 dark:text-green-400',
    changeNegative: 'text-red-700 dark:text-red-400',
    changeNeutral: 'text-gray-600 dark:text-gray-400',
    icon: 'text-blue-700 dark:text-blue-400',
    progress: 'bg-gray-300 dark:bg-gray-600 border',
    progressBar: 'bg-blue-700',
    chart: 'text-blue-700'
  },
  
  shadowed: {
    container: '',
    card: 'bg-white dark:bg-gray-900 rounded-2xl shadow-2xl',
    value: 'text-gray-900 dark:text-white',
    label: 'text-gray-600 dark:text-gray-400 font-medium',
    change: 'font-bold',
    changePositive: 'text-green-600 dark:text-green-400',
    changeNegative: 'text-red-600 dark:text-red-400',
    changeNeutral: 'text-gray-500 dark:text-gray-500',
    icon: 'text-blue-600 dark:text-blue-400',
    progress: 'bg-gray-200 dark:bg-gray-700 shadow-inner',
    progressBar: 'bg-gradient-to-r from-blue-600 to-purple-600 shadow-sm',
    chart: 'text-blue-600'
  },
  
  gradient: {
    container: '',
    card: 'bg-gradient-to-br from-white to-gray-100 dark:from-gray-800 dark:to-gray-900 rounded-2xl',
    value: 'bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent font-black',
    label: 'text-gray-600 dark:text-gray-400 font-medium',
    change: 'font-bold',
    changePositive: 'text-green-600 dark:text-green-400',
    changeNegative: 'text-red-600 dark:text-red-400',
    changeNeutral: 'text-gray-500 dark:text-gray-500',
    icon: 'bg-gradient-to-r from-blue-600 to-purple-600 text-white rounded-full p-2',
    progress: 'bg-gradient-to-r from-gray-200 to-gray-300 dark:from-gray-700 dark:to-gray-600',
    progressBar: 'bg-gradient-to-r from-blue-500 to-purple-600',
    chart: 'text-purple-600'
  },
  
  glassmorphic: {
    container: 'p-4',
    card: 'backdrop-blur-xl bg-white/30 dark:bg-gray-800/30 rounded-2xl border border-white/20 dark:border-gray-700/20',
    value: 'text-gray-900 dark:text-white font-bold',
    label: 'text-gray-700 dark:text-gray-300 font-medium',
    change: 'font-semibold',
    changePositive: 'text-green-700 dark:text-green-300',
    changeNegative: 'text-red-700 dark:text-red-300',
    changeNeutral: 'text-gray-600 dark:text-gray-400',
    icon: 'text-gray-700 dark:text-gray-300',
    progress: 'bg-white/20 dark:bg-gray-800/20 backdrop-blur',
    progressBar: 'bg-blue-600/80 backdrop-blur',
    chart: 'text-blue-600'
  },
  
  neon: {
    container: 'bg-gray-900',
    card: 'bg-gray-900 border border-cyan-500/30 rounded-lg hover:shadow-[0_0_30px_rgba(6,182,212,0.3)] transition-all',
    value: 'text-transparent bg-gradient-to-r from-cyan-400 to-blue-400 bg-clip-text font-black',
    label: 'text-gray-400 uppercase tracking-wider font-bold',
    change: 'font-bold',
    changePositive: 'text-green-400 drop-shadow-[0_0_10px_rgba(34,197,94,0.5)]',
    changeNegative: 'text-red-400 drop-shadow-[0_0_10px_rgba(239,68,68,0.5)]',
    changeNeutral: 'text-gray-500',
    icon: 'text-cyan-400 drop-shadow-[0_0_10px_rgba(6,182,212,0.5)]',
    progress: 'bg-gray-800 border border-cyan-500/20',
    progressBar: 'bg-gradient-to-r from-cyan-500 to-blue-500 shadow-[0_0_10px_rgba(6,182,212,0.5)]',
    chart: 'text-cyan-400'
  },
  
  flat: {
    container: '',
    card: 'bg-gray-100 dark:bg-gray-800 rounded-none',
    value: 'text-gray-900 dark:text-white font-bold',
    label: 'text-gray-600 dark:text-gray-400 font-medium uppercase',
    change: 'font-medium',
    changePositive: 'text-green-600',
    changeNegative: 'text-red-600',
    changeNeutral: 'text-gray-500',
    icon: 'text-blue-600',
    progress: 'bg-gray-300 dark:bg-gray-700 rounded-none',
    progressBar: 'bg-blue-600 rounded-none',
    chart: 'text-blue-600'
  }
};

/**
 * Value display configurations
 */
export const valueDisplayVariants: Record<ValueDisplay, any> = {
  simple: {
    wrapper: '',
    value: '',
    comparison: 'hidden',
    progress: 'hidden',
    chart: 'hidden',
    gauge: 'hidden'
  },
  
  comparison: {
    wrapper: 'space-y-2',
    value: '',
    comparison: 'flex items-center gap-2 text-sm',
    progress: 'hidden',
    chart: 'hidden',
    gauge: 'hidden'
  },
  
  progress: {
    wrapper: 'space-y-3',
    value: '',
    comparison: 'text-sm',
    progress: 'w-full bg-gray-200 dark:bg-gray-700 rounded-full h-2',
    progressBar: 'h-2 rounded-full transition-all duration-300',
    chart: 'hidden',
    gauge: 'hidden'
  },
  
  chart: {
    wrapper: 'space-y-4',
    value: '',
    comparison: 'text-sm',
    progress: 'hidden',
    chart: 'block',
    gauge: 'hidden'
  },
  
  gauge: {
    wrapper: 'text-center space-y-4',
    value: 'relative',
    comparison: 'text-sm',
    progress: 'hidden',
    chart: 'hidden',
    gauge: 'mx-auto'
  },
  
  counter: {
    wrapper: 'space-y-2',
    value: 'tabular-nums',
    comparison: 'flex items-center gap-2 text-sm',
    progress: 'hidden',
    chart: 'hidden',
    gauge: 'hidden'
  }
};

/**
 * Color themes
 */
export const colorThemes = {
  blue: {
    bg: 'bg-blue-600',
    text: 'text-blue-600',
    light: 'bg-blue-100 text-blue-700',
    gradient: 'from-blue-500 to-blue-600'
  },
  green: {
    bg: 'bg-green-600',
    text: 'text-green-600',
    light: 'bg-green-100 text-green-700',
    gradient: 'from-green-500 to-green-600'
  },
  red: {
    bg: 'bg-red-600',
    text: 'text-red-600',
    light: 'bg-red-100 text-red-700',
    gradient: 'from-red-500 to-red-600'
  },
  yellow: {
    bg: 'bg-yellow-600',
    text: 'text-yellow-600',
    light: 'bg-yellow-100 text-yellow-700',
    gradient: 'from-yellow-500 to-yellow-600'
  },
  purple: {
    bg: 'bg-purple-600',
    text: 'text-purple-600',
    light: 'bg-purple-100 text-purple-700',
    gradient: 'from-purple-500 to-purple-600'
  },
  gray: {
    bg: 'bg-gray-600',
    text: 'text-gray-600',
    light: 'bg-gray-100 text-gray-700',
    gradient: 'from-gray-500 to-gray-600'
  },
  indigo: {
    bg: 'bg-indigo-600',
    text: 'text-indigo-600',
    light: 'bg-indigo-100 text-indigo-700',
    gradient: 'from-indigo-500 to-indigo-600'
  },
  pink: {
    bg: 'bg-pink-600',
    text: 'text-pink-600',
    light: 'bg-pink-100 text-pink-700',
    gradient: 'from-pink-500 to-pink-600'
  }
};

/**
 * Trend icons
 */
export const trendIcons = {
  up: `<svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
    <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M7 17l9.2-9.2M17 17V7h-10"/>
  </svg>`,
  down: `<svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
    <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M17 7l-9.2 9.2M7 7v10h10"/>
  </svg>`,
  neutral: `<svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
    <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M20 12H4"/>
  </svg>`
};

/**
 * Spacing classes
 */
export const spacingClasses = {
  none: 'gap-0',
  tight: 'gap-3',
  normal: 'gap-6',
  relaxed: 'gap-8',
  loose: 'gap-12'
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
 * Card shadow classes
 */
export const cardShadowClasses = {
  none: '',
  sm: 'shadow-sm',
  md: 'shadow-md',
  lg: 'shadow-lg',
  xl: 'shadow-xl'
};

/**
 * Complete variants export
 */
export const statsDashboardVariants: StatsDashboardVariants = {
  layout: layoutVariants,
  style: styleVariants,
  valueDisplay: valueDisplayVariants
};