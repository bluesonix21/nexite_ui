/**
 * @fileoverview Newsletter Signup variants configuration
 * Style presets for newsletter subscription forms
 */

import { NewsletterSignupVariants, NewsletterLayout, NewsletterStyle, NewsletterSize } from './types';

/**
 * Layout variants for different form presentations
 */
export const layoutVariants: Record<NewsletterLayout, any> = {
  inline: {
    container: 'flex items-center gap-4',
    form: 'flex items-center gap-3 flex-1',
    fieldsContainer: 'flex items-center gap-3 flex-1',
    field: 'flex-1',
    button: 'shrink-0',
    content: 'flex items-center gap-6',
    text: 'shrink-0'
  },
  
  stacked: {
    container: 'space-y-6',
    form: 'space-y-4',
    fieldsContainer: 'space-y-4',
    field: 'w-full',
    button: 'w-full',
    content: 'text-center space-y-4',
    text: ''
  },
  
  card: {
    container: 'bg-white dark:bg-gray-800 rounded-2xl shadow-xl p-8',
    form: 'space-y-6',
    fieldsContainer: 'space-y-4',
    field: 'w-full',
    button: 'w-full',
    content: 'text-center space-y-6',
    text: ''
  },
  
  modal: {
    container: 'fixed inset-0 z-50 flex items-center justify-center bg-black/50',
    form: 'bg-white dark:bg-gray-800 rounded-2xl p-8 m-4 max-w-md w-full space-y-6',
    fieldsContainer: 'space-y-4',
    field: 'w-full',
    button: 'w-full',
    content: 'text-center space-y-6',
    text: ''
  },
  
  sidebar: {
    container: 'bg-gray-50 dark:bg-gray-900 p-6 rounded-xl',
    form: 'space-y-4',
    fieldsContainer: 'space-y-3',
    field: 'w-full',
    button: 'w-full',
    content: 'space-y-4',
    text: ''
  },
  
  footer: {
    container: 'bg-gray-900 text-white p-6',
    form: 'flex flex-col sm:flex-row gap-4 items-center',
    fieldsContainer: 'flex-1 flex flex-col sm:flex-row gap-3',
    field: 'flex-1',
    button: 'shrink-0',
    content: 'space-y-4 sm:space-y-0 sm:flex sm:items-center sm:justify-between',
    text: ''
  },
  
  popup: {
    container: 'fixed bottom-4 right-4 bg-white dark:bg-gray-800 rounded-lg shadow-2xl p-6 max-w-sm',
    form: 'space-y-4',
    fieldsContainer: 'space-y-3',
    field: 'w-full',
    button: 'w-full',
    content: 'space-y-4',
    text: ''
  },
  
  embedded: {
    container: 'bg-blue-50 dark:bg-blue-900/20 rounded-lg p-6',
    form: 'space-y-4',
    fieldsContainer: 'space-y-3',
    field: 'w-full',
    button: 'w-full',
    content: 'text-center space-y-4',
    text: ''
  }
};

/**
 * Style variants for visual appearance
 */
export const styleVariants: Record<NewsletterStyle, any> = {
  modern: {
    container: '',
    field: 'bg-white dark:bg-gray-800 border border-gray-300 dark:border-gray-600 rounded-lg px-4 py-3 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all',
    label: 'text-gray-700 dark:text-gray-300 font-medium mb-2 block',
    button: 'bg-blue-600 hover:bg-blue-700 text-white font-semibold px-6 py-3 rounded-lg transition-colors focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2',
    title: 'text-2xl font-bold text-gray-900 dark:text-white',
    subtitle: 'text-lg text-gray-600 dark:text-gray-400',
    description: 'text-gray-600 dark:text-gray-400',
    error: 'text-red-600 dark:text-red-400 text-sm mt-1',
    success: 'text-green-600 dark:text-green-400',
    privacy: 'text-xs text-gray-500 dark:text-gray-500'
  },
  
  minimal: {
    container: '',
    field: 'bg-transparent border-0 border-b-2 border-gray-300 dark:border-gray-600 px-0 py-3 focus:outline-none focus:border-gray-900 dark:focus:border-white transition-colors',
    label: 'text-gray-600 dark:text-gray-400 text-sm font-medium mb-1 block',
    button: 'bg-gray-900 dark:bg-white text-white dark:text-gray-900 font-medium px-8 py-3 transition-colors hover:bg-gray-800 dark:hover:bg-gray-100',
    title: 'text-3xl font-light text-gray-900 dark:text-white',
    subtitle: 'text-gray-600 dark:text-gray-400 font-light',
    description: 'text-gray-500 dark:text-gray-500',
    error: 'text-red-500 text-sm mt-1',
    success: 'text-green-500',
    privacy: 'text-xs text-gray-400'
  },
  
  bordered: {
    container: 'border-2 border-gray-200 dark:border-gray-700 rounded-xl p-6',
    field: 'border-2 border-gray-300 dark:border-gray-600 rounded-lg px-4 py-3 focus:outline-none focus:border-blue-600 dark:focus:border-blue-400 transition-colors bg-white dark:bg-gray-800',
    label: 'text-gray-700 dark:text-gray-300 font-semibold mb-2 block',
    button: 'border-2 border-blue-600 bg-blue-600 hover:bg-blue-700 text-white font-bold px-6 py-3 rounded-lg transition-all',
    title: 'text-2xl font-bold text-gray-900 dark:text-white',
    subtitle: 'text-gray-600 dark:text-gray-400 font-medium',
    description: 'text-gray-600 dark:text-gray-400',
    error: 'text-red-600 dark:text-red-400 text-sm mt-1 font-medium',
    success: 'text-green-600 dark:text-green-400 font-medium',
    privacy: 'text-xs text-gray-500 dark:text-gray-500 font-medium'
  },
  
  filled: {
    container: 'bg-gray-100 dark:bg-gray-800 rounded-2xl p-8',
    field: 'bg-white dark:bg-gray-700 rounded-lg px-4 py-3 border-0 focus:outline-none focus:ring-2 focus:ring-blue-500 transition-all shadow-sm',
    label: 'text-gray-700 dark:text-gray-300 font-medium mb-2 block',
    button: 'bg-blue-600 hover:bg-blue-700 text-white font-semibold px-6 py-3 rounded-lg transition-colors shadow-md hover:shadow-lg',
    title: 'text-2xl font-bold text-gray-900 dark:text-white',
    subtitle: 'text-gray-600 dark:text-gray-400',
    description: 'text-gray-600 dark:text-gray-400',
    error: 'text-red-600 dark:text-red-400 text-sm mt-1',
    success: 'text-green-600 dark:text-green-400',
    privacy: 'text-xs text-gray-500 dark:text-gray-500'
  },
  
  floating: {
    container: '',
    field: 'bg-white dark:bg-gray-800 border border-gray-300 dark:border-gray-600 rounded-lg px-4 pt-6 pb-2 focus:outline-none focus:ring-2 focus:ring-blue-500 peer',
    label: 'absolute top-2 left-4 text-xs text-gray-500 dark:text-gray-400 transition-all peer-placeholder-shown:top-4 peer-placeholder-shown:text-base peer-placeholder-shown:text-gray-400 peer-focus:top-2 peer-focus:text-xs peer-focus:text-blue-500',
    button: 'bg-blue-600 hover:bg-blue-700 text-white font-semibold px-6 py-3 rounded-lg transition-colors',
    title: 'text-2xl font-bold text-gray-900 dark:text-white',
    subtitle: 'text-gray-600 dark:text-gray-400',
    description: 'text-gray-600 dark:text-gray-400',
    error: 'text-red-600 dark:text-red-400 text-sm mt-1',
    success: 'text-green-600 dark:text-green-400',
    privacy: 'text-xs text-gray-500 dark:text-gray-500'
  },
  
  rounded: {
    container: '',
    field: 'bg-white dark:bg-gray-800 border border-gray-300 dark:border-gray-600 rounded-full px-6 py-3 focus:outline-none focus:ring-2 focus:ring-blue-500 transition-all',
    label: 'text-gray-700 dark:text-gray-300 font-medium mb-2 block',
    button: 'bg-blue-600 hover:bg-blue-700 text-white font-semibold px-8 py-3 rounded-full transition-colors',
    title: 'text-2xl font-bold text-gray-900 dark:text-white',
    subtitle: 'text-gray-600 dark:text-gray-400',
    description: 'text-gray-600 dark:text-gray-400',
    error: 'text-red-600 dark:text-red-400 text-sm mt-1',
    success: 'text-green-600 dark:text-green-400',
    privacy: 'text-xs text-gray-500 dark:text-gray-500'
  },
  
  gradient: {
    container: 'bg-gradient-to-br from-blue-600 to-purple-600 text-white rounded-2xl p-8',
    field: 'bg-white/10 backdrop-blur border border-white/20 rounded-lg px-4 py-3 text-white placeholder-white/70 focus:outline-none focus:ring-2 focus:ring-white/50 transition-all',
    label: 'text-white/90 font-medium mb-2 block',
    button: 'bg-white text-blue-600 hover:bg-gray-100 font-semibold px-6 py-3 rounded-lg transition-colors',
    title: 'text-2xl font-bold text-white',
    subtitle: 'text-white/80',
    description: 'text-white/70',
    error: 'text-red-200 text-sm mt-1',
    success: 'text-green-200',
    privacy: 'text-xs text-white/60'
  },
  
  glassmorphic: {
    container: 'backdrop-blur-xl bg-white/30 dark:bg-gray-800/30 rounded-2xl border border-white/20 dark:border-gray-700/20 p-8',
    field: 'backdrop-blur bg-white/20 dark:bg-gray-800/20 border border-white/30 dark:border-gray-700/30 rounded-lg px-4 py-3 focus:outline-none focus:ring-2 focus:ring-blue-500/50 transition-all',
    label: 'text-gray-700 dark:text-gray-300 font-medium mb-2 block',
    button: 'backdrop-blur bg-blue-600/80 hover:bg-blue-700/80 text-white font-semibold px-6 py-3 rounded-lg transition-colors',
    title: 'text-2xl font-bold text-gray-900 dark:text-white',
    subtitle: 'text-gray-700 dark:text-gray-300',
    description: 'text-gray-600 dark:text-gray-400',
    error: 'text-red-600 dark:text-red-400 text-sm mt-1',
    success: 'text-green-600 dark:text-green-400',
    privacy: 'text-xs text-gray-600 dark:text-gray-400'
  }
};

/**
 * Size variants
 */
export const sizeVariants: Record<NewsletterSize, any> = {
  sm: {
    container: 'max-w-sm',
    field: 'text-sm py-2 px-3',
    button: 'text-sm py-2 px-4',
    title: 'text-lg',
    subtitle: 'text-sm',
    description: 'text-sm',
    spacing: 'space-y-3'
  },
  
  md: {
    container: 'max-w-md',
    field: 'text-base py-3 px-4',
    button: 'text-base py-3 px-6',
    title: 'text-xl',
    subtitle: 'text-base',
    description: 'text-base',
    spacing: 'space-y-4'
  },
  
  lg: {
    container: 'max-w-lg',
    field: 'text-lg py-4 px-5',
    button: 'text-lg py-4 px-8',
    title: 'text-2xl',
    subtitle: 'text-lg',
    description: 'text-lg',
    spacing: 'space-y-6'
  },
  
  xl: {
    container: 'max-w-xl',
    field: 'text-xl py-5 px-6',
    button: 'text-xl py-5 px-10',
    title: 'text-3xl',
    subtitle: 'text-xl',
    description: 'text-xl',
    spacing: 'space-y-8'
  }
};

/**
 * Field type configurations
 */
export const fieldTypeConfig = {
  email: {
    type: 'email',
    pattern: '^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\\.[a-zA-Z]{2,}$',
    placeholder: 'Enter your email address',
    icon: `<svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
      <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M16 12a4 4 0 10-8 0 4 4 0 008 0zm0 0v1.5a2.5 2.5 0 005 0V12a9 9 0 10-9 9m4.5-1.206a8.959 8.959 0 01-4.5 1.207"/>
    </svg>`
  },
  name: {
    type: 'text',
    placeholder: 'Enter your name',
    icon: `<svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
      <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z"/>
    </svg>`
  },
  phone: {
    type: 'tel',
    placeholder: 'Enter your phone number',
    icon: `<svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
      <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z"/>
    </svg>`
  }
};

/**
 * Icon presets
 */
export const iconPresets = {
  submit: `<svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
    <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 19l9 2-9-18-9 18 9-2zm0 0v-8"/>
  </svg>`,
  loading: `<svg class="animate-spin w-5 h-5" fill="none" viewBox="0 0 24 24">
    <circle class="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" stroke-width="4"></circle>
    <path class="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
  </svg>`,
  success: `<svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
    <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M5 13l4 4L19 7"/>
  </svg>`,
  error: `<svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
    <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M6 18L18 6M6 6l12 12"/>
  </svg>`,
  close: `<svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
    <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M6 18L18 6M6 6l12 12"/>
  </svg>`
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
  sm: 'max-w-sm',
  md: 'max-w-md',
  lg: 'max-w-lg',
  xl: 'max-w-xl',
  '2xl': 'max-w-2xl',
  full: 'max-w-full'
};

/**
 * Complete variants export
 */
export const newsletterSignupVariants: NewsletterSignupVariants = {
  layout: layoutVariants,
  style: styleVariants,
  size: sizeVariants
};