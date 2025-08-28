/**
 * @fileoverview Interactive FAQ variants configuration
 * Style presets for FAQ accordion sections
 */

import { InteractiveFAQVariants, FAQLayout, FAQStyle, AnimationType } from './types';

/**
 * Layout variants for different FAQ presentations
 */
export const layoutVariants: Record<FAQLayout, any> = {
  single: {
    container: 'max-w-3xl mx-auto',
    item: 'mb-4',
    question: 'w-full text-left',
    answer: 'mt-4',
    icon: 'ml-auto',
    category: 'hidden'
  },
  
  'two-column': {
    container: 'grid grid-cols-1 lg:grid-cols-2 gap-6',
    item: 'mb-4',
    question: 'w-full text-left',
    answer: 'mt-4',
    icon: 'ml-auto',
    category: 'hidden'
  },
  
  grid: {
    container: 'grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6',
    item: '',
    question: 'w-full text-left',
    answer: 'mt-4',
    icon: 'ml-auto',
    category: 'mb-2'
  },
  
  sidebar: {
    container: 'grid grid-cols-1 lg:grid-cols-4 gap-8',
    item: 'mb-4',
    question: 'w-full text-left',
    answer: 'mt-4',
    icon: 'ml-auto',
    category: 'lg:col-span-1'
  },
  
  tabbed: {
    container: '',
    item: 'mb-4',
    question: 'w-full text-left',
    answer: 'mt-4',
    icon: 'ml-auto',
    category: 'border-b'
  },
  
  minimal: {
    container: 'max-w-2xl mx-auto',
    item: 'py-4 border-b',
    question: 'w-full text-left',
    answer: 'mt-3',
    icon: 'ml-auto',
    category: 'hidden'
  },
  
  cards: {
    container: 'grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6',
    item: 'bg-white dark:bg-gray-800 rounded-lg shadow-md p-6',
    question: 'w-full text-left',
    answer: 'mt-4',
    icon: 'ml-auto',
    category: 'mb-3'
  },
  
  timeline: {
    container: 'relative',
    item: 'pl-8 pb-8 relative before:absolute before:left-0 before:top-0 before:h-full before:w-px before:bg-gray-300 dark:before:bg-gray-700',
    question: 'w-full text-left',
    answer: 'mt-4',
    icon: 'absolute left-0 top-0 w-2 h-2 bg-blue-600 rounded-full -translate-x-1/2',
    category: 'mb-2'
  }
};

/**
 * Style variants for visual appearance
 */
export const styleVariants: Record<FAQStyle, any> = {
  modern: {
    container: '',
    heading: 'text-gray-900 dark:text-white',
    item: 'bg-white dark:bg-gray-800 rounded-lg shadow-sm hover:shadow-md transition-shadow',
    question: 'flex items-center justify-between p-5 font-medium text-gray-900 dark:text-white hover:bg-gray-50 dark:hover:bg-gray-700/50 transition-colors rounded-lg',
    answer: 'px-5 pb-5 text-gray-600 dark:text-gray-400',
    icon: 'text-gray-500 dark:text-gray-400 transition-transform',
    iconExpanded: 'rotate-180',
    category: 'text-xs font-semibold uppercase tracking-wider text-blue-600 dark:text-blue-400',
    badge: 'px-2 py-1 text-xs font-semibold rounded-full',
    divider: 'border-gray-200 dark:border-gray-700',
    search: 'bg-gray-100 dark:bg-gray-800 rounded-lg px-4 py-3 text-gray-900 dark:text-white placeholder-gray-500'
  },
  
  minimal: {
    container: '',
    heading: 'text-gray-900 dark:text-white',
    item: '',
    question: 'flex items-center justify-between py-4 font-medium text-gray-900 dark:text-white hover:text-blue-600 dark:hover:text-blue-400 transition-colors',
    answer: 'pb-4 text-gray-600 dark:text-gray-400',
    icon: 'text-gray-400 transition-transform',
    iconExpanded: 'rotate-45',
    category: 'text-xs text-gray-500 dark:text-gray-500',
    badge: 'text-xs text-gray-500',
    divider: 'border-gray-200 dark:border-gray-800',
    search: 'border-b border-gray-200 dark:border-gray-800 py-3 text-gray-900 dark:text-white placeholder-gray-500 focus:border-blue-500'
  },
  
  bordered: {
    container: '',
    heading: 'text-gray-900 dark:text-white',
    item: 'border-2 border-gray-200 dark:border-gray-700 rounded-lg mb-4',
    question: 'flex items-center justify-between p-5 font-medium text-gray-900 dark:text-white hover:bg-gray-50 dark:hover:bg-gray-800 transition-colors',
    answer: 'px-5 pb-5 text-gray-600 dark:text-gray-400 border-t border-gray-200 dark:border-gray-700 pt-5',
    icon: 'text-gray-500 dark:text-gray-400 transition-transform',
    iconExpanded: 'rotate-180',
    category: 'text-sm font-medium text-gray-500 dark:text-gray-400',
    badge: 'px-2 py-1 text-xs font-semibold border rounded',
    divider: '',
    search: 'border-2 border-gray-200 dark:border-gray-700 rounded-lg px-4 py-3 text-gray-900 dark:text-white focus:border-blue-500'
  },
  
  shadowed: {
    container: '',
    heading: 'text-gray-900 dark:text-white',
    item: 'bg-white dark:bg-gray-800 rounded-xl shadow-lg hover:shadow-xl transition-all mb-6',
    question: 'flex items-center justify-between p-6 font-semibold text-gray-900 dark:text-white',
    answer: 'px-6 pb-6 text-gray-600 dark:text-gray-400',
    icon: 'text-gray-500 dark:text-gray-400 transition-transform',
    iconExpanded: 'rotate-180',
    category: 'text-sm font-semibold text-blue-600 dark:text-blue-400',
    badge: 'px-3 py-1 text-xs font-bold rounded-full shadow-sm',
    divider: '',
    search: 'bg-white dark:bg-gray-800 rounded-xl shadow-lg px-5 py-4 text-gray-900 dark:text-white'
  },
  
  gradient: {
    container: '',
    heading: 'text-gray-900 dark:text-white',
    item: 'bg-gradient-to-r from-blue-50 to-purple-50 dark:from-gray-800 dark:to-gray-800 rounded-lg mb-4',
    question: 'flex items-center justify-between p-5 font-semibold text-gray-900 dark:text-white',
    answer: 'px-5 pb-5 text-gray-700 dark:text-gray-300',
    icon: 'text-purple-600 dark:text-purple-400 transition-transform',
    iconExpanded: 'rotate-180',
    category: 'text-sm font-bold bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent',
    badge: 'px-2 py-1 text-xs font-semibold bg-gradient-to-r from-blue-100 to-purple-100 dark:from-blue-900 dark:to-purple-900 rounded-full',
    divider: '',
    search: 'bg-gradient-to-r from-blue-50 to-purple-50 dark:from-gray-800 dark:to-gray-800 rounded-lg px-4 py-3'
  },
  
  glassmorphic: {
    container: '',
    heading: 'text-gray-900 dark:text-white',
    item: 'backdrop-blur-xl bg-white/30 dark:bg-white/10 rounded-xl border border-white/20 dark:border-white/10 mb-4',
    question: 'flex items-center justify-between p-5 font-medium text-gray-900 dark:text-white',
    answer: 'px-5 pb-5 text-gray-700 dark:text-gray-300',
    icon: 'text-gray-600 dark:text-gray-400 transition-transform',
    iconExpanded: 'rotate-180',
    category: 'text-sm font-semibold text-gray-700 dark:text-gray-300',
    badge: 'px-2 py-1 text-xs font-semibold bg-white/30 backdrop-blur-sm rounded-full',
    divider: '',
    search: 'backdrop-blur-xl bg-white/30 dark:bg-white/10 rounded-xl border border-white/20 px-4 py-3'
  },
  
  neon: {
    container: 'bg-black',
    heading: 'text-transparent bg-gradient-to-r from-cyan-400 to-purple-400 bg-clip-text',
    item: 'bg-gray-900 border border-cyan-400/30 rounded-lg mb-4 hover:shadow-[0_0_20px_rgba(6,182,212,0.3)] transition-all',
    question: 'flex items-center justify-between p-5 font-bold text-cyan-400',
    answer: 'px-5 pb-5 text-gray-400',
    icon: 'text-cyan-400 transition-transform',
    iconExpanded: 'rotate-180',
    category: 'text-xs font-bold text-purple-400 uppercase tracking-wider',
    badge: 'px-2 py-1 text-xs font-bold text-cyan-400 border border-cyan-400/50 rounded',
    divider: '',
    search: 'bg-gray-900 border border-cyan-400/30 rounded-lg px-4 py-3 text-cyan-400 placeholder-gray-600'
  },
  
  brutalist: {
    container: '',
    heading: 'text-black dark:text-white font-black uppercase',
    item: 'bg-yellow-400 border-4 border-black dark:border-white mb-4',
    question: 'flex items-center justify-between p-5 font-black uppercase text-black dark:text-white',
    answer: 'px-5 pb-5 text-black dark:text-white font-medium',
    icon: 'text-black dark:text-white transition-transform',
    iconExpanded: 'rotate-90',
    category: 'text-sm font-black uppercase text-black dark:text-white',
    badge: 'px-3 py-1 text-xs font-black uppercase bg-black text-yellow-400 dark:bg-white dark:text-black',
    divider: '',
    search: 'bg-yellow-400 border-4 border-black dark:border-white px-4 py-3 text-black dark:text-white font-bold placeholder-black/50'
  }
};

/**
 * Animation configurations
 */
export const animationConfigs: Record<AnimationType, string> = {
  slide: 'transition-all duration-300 ease-in-out',
  fade: 'transition-opacity duration-200 ease-in-out',
  collapse: 'transition-[height,opacity] duration-300 ease-in-out',
  none: ''
};

/**
 * Expand icon styles
 */
export const expandIcons = {
  plus: {
    collapsed: `<svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
      <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 6v6m0 0v6m0-6h6m-6 0H6"/>
    </svg>`,
    expanded: `<svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
      <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M18 12H6"/>
    </svg>`
  },
  chevron: {
    collapsed: `<svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
      <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M19 9l-7 7-7-7"/>
    </svg>`,
    expanded: `<svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
      <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M5 15l7-7 7 7"/>
    </svg>`
  },
  arrow: {
    collapsed: `<svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
      <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 5l7 7-7 7"/>
    </svg>`,
    expanded: `<svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
      <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M19 9l-7 7-7-7"/>
    </svg>`
  },
  caret: {
    collapsed: `<span class="text-lg">▶</span>`,
    expanded: `<span class="text-lg">▼</span>`
  }
};

/**
 * Gap classes
 */
export const gapClasses = {
  none: '',
  tight: 'space-y-2',
  normal: 'space-y-4',
  relaxed: 'space-y-6',
  loose: 'space-y-8'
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
  sm: 'max-w-2xl',
  md: 'max-w-3xl',
  lg: 'max-w-5xl',
  xl: 'max-w-7xl',
  '2xl': 'max-w-[1536px]',
  full: 'max-w-full'
};

/**
 * Badge variant styles
 */
export const badgeVariants = {
  default: 'bg-gray-100 text-gray-700 dark:bg-gray-700 dark:text-gray-300',
  primary: 'bg-blue-100 text-blue-700 dark:bg-blue-900 dark:text-blue-300',
  success: 'bg-green-100 text-green-700 dark:bg-green-900 dark:text-green-300',
  warning: 'bg-yellow-100 text-yellow-700 dark:bg-yellow-900 dark:text-yellow-300',
  danger: 'bg-red-100 text-red-700 dark:bg-red-900 dark:text-red-300',
  new: 'bg-purple-100 text-purple-700 dark:bg-purple-900 dark:text-purple-300',
  popular: 'bg-orange-100 text-orange-700 dark:bg-orange-900 dark:text-orange-300'
};

/**
 * Complete variants export
 */
export const interactiveFAQVariants: InteractiveFAQVariants = {
  layout: layoutVariants as any,
  style: styleVariants,
  animation: animationConfigs
};