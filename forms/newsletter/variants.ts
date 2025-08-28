/**
 * @fileoverview Newsletter component variants and styling configurations
 */

import { NewsletterVariantConfig, NewsletterSizeConfig, NewsletterThemeConfig } from './types';

/**
 * Layout variants for newsletter component
 */
export const layoutVariants: Record<string, NewsletterVariantConfig> = {
  inline: {
    container: 'w-full max-w-md mx-auto',
    title: 'text-lg font-semibold text-gray-900 mb-2',
    description: 'text-sm text-gray-600 mb-4',
    form: 'flex gap-2',
    input: 'flex-1 px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent',
    button: 'px-4 py-2 bg-blue-600 text-white rounded-md hover:bg-blue-700 transition-colors font-medium',
    privacy: 'text-xs text-gray-500 mt-2'
  },
  
  stacked: {
    container: 'w-full max-w-md mx-auto text-center',
    title: 'text-xl font-bold text-gray-900 mb-2',
    description: 'text-gray-600 mb-6',
    form: 'space-y-3',
    input: 'w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent',
    button: 'w-full px-4 py-3 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors font-semibold',
    privacy: 'text-xs text-gray-500 mt-3'
  },
  
  centered: {
    container: 'w-full max-w-lg mx-auto text-center px-6 py-8',
    title: 'text-2xl font-bold text-gray-900 mb-3',
    description: 'text-lg text-gray-600 mb-8',
    form: 'flex flex-col sm:flex-row gap-3',
    input: 'flex-1 px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent text-center sm:text-left',
    button: 'px-6 py-3 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors font-semibold',
    privacy: 'text-sm text-gray-500 mt-4'
  },
  
  card: {
    container: 'w-full max-w-md mx-auto bg-white rounded-xl shadow-lg p-6 border border-gray-100',
    title: 'text-xl font-bold text-gray-900 mb-2',
    description: 'text-gray-600 mb-6',
    form: 'space-y-4',
    input: 'w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent',
    button: 'w-full px-4 py-3 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors font-semibold',
    privacy: 'text-xs text-gray-500 mt-3'
  },
  
  minimal: {
    container: 'w-full max-w-sm mx-auto',
    title: 'text-lg font-medium text-gray-900 mb-3',
    description: 'text-sm text-gray-600 mb-4',
    form: 'space-y-3',
    input: 'w-full px-3 py-2 border-b border-gray-300 focus:outline-none focus:border-blue-500 bg-transparent',
    button: 'w-full py-2 bg-gray-900 text-white hover:bg-gray-800 transition-colors font-medium',
    privacy: 'text-xs text-gray-500 mt-2'
  },
  
  gradient: {
    container: 'w-full max-w-lg mx-auto bg-gradient-to-br from-blue-50 to-indigo-100 rounded-2xl p-8 text-center',
    title: 'text-2xl font-bold bg-gradient-to-r from-blue-600 to-indigo-600 bg-clip-text text-transparent mb-3',
    description: 'text-gray-700 mb-8',
    form: 'flex flex-col sm:flex-row gap-3',
    input: 'flex-1 px-4 py-3 bg-white border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent shadow-sm',
    button: 'px-6 py-3 bg-gradient-to-r from-blue-600 to-indigo-600 text-white rounded-lg hover:from-blue-700 hover:to-indigo-700 transition-all duration-200 font-semibold shadow-md',
    privacy: 'text-sm text-gray-600 mt-4'
  }
};

/**
 * Size variants for newsletter component
 */
export const sizeVariants: Record<string, NewsletterSizeConfig> = {
  sm: {
    container: 'max-w-xs',
    title: 'text-base',
    description: 'text-xs',
    input: 'px-3 py-2 text-sm',
    button: 'px-3 py-2 text-sm',
    spacing: 'space-y-2'
  },
  
  md: {
    container: 'max-w-md',
    title: 'text-lg',
    description: 'text-sm',
    input: 'px-4 py-3 text-base',
    button: 'px-4 py-3 text-base',
    spacing: 'space-y-3'
  },
  
  lg: {
    container: 'max-w-lg',
    title: 'text-xl',
    description: 'text-base',
    input: 'px-5 py-4 text-lg',
    button: 'px-5 py-4 text-lg',
    spacing: 'space-y-4'
  }
};

/**
 * Theme variants for newsletter component
 */
export const themeVariants: Record<string, NewsletterThemeConfig> = {
  light: {
    container: 'bg-white text-gray-900',
    title: 'text-gray-900',
    description: 'text-gray-600',
    input: 'bg-white border-gray-300 text-gray-900 placeholder-gray-500',
    button: 'bg-blue-600 text-white hover:bg-blue-700',
    privacy: 'text-gray-500'
  },
  
  dark: {
    container: 'bg-gray-900 text-white',
    title: 'text-white',
    description: 'text-gray-300',
    input: 'bg-gray-800 border-gray-700 text-white placeholder-gray-400',
    button: 'bg-blue-600 text-white hover:bg-blue-700',
    privacy: 'text-gray-400'
  },
  
  branded: {
    container: 'bg-gradient-to-r from-purple-600 to-blue-600 text-white',
    title: 'text-white',
    description: 'text-purple-100',
    input: 'bg-white/10 border-white/20 text-white placeholder-white/60 backdrop-blur-sm',
    button: 'bg-white text-purple-600 hover:bg-gray-100 font-semibold',
    privacy: 'text-purple-200'
  }
};

/**
 * Combined variants object for export
 */
export const newsletterVariants = {
  layout: layoutVariants,
  size: sizeVariants,
  theme: themeVariants
};