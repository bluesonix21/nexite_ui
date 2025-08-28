/**
 * @fileoverview Contact Form Pro variants configuration
 * Style presets for advanced contact forms
 */

import { ContactFormProVariants, ContactLayout, ContactStyle, ContactSize } from './types';

/**
 * Layout variants for different form presentations
 */
export const layoutVariants: Record<ContactLayout, any> = {
  'single-column': {
    container: 'space-y-8',
    form: 'space-y-6',
    fieldsContainer: 'space-y-6',
    field: 'w-full',
    button: 'w-full sm:w-auto',
    section: 'space-y-4',
    sectionHeader: 'border-b border-gray-200 dark:border-gray-700 pb-3 mb-6',
    grid: 'grid grid-cols-1 gap-6'
  },
  
  'two-column': {
    container: 'space-y-8',
    form: 'space-y-8',
    fieldsContainer: 'grid grid-cols-1 md:grid-cols-2 gap-6',
    field: '',
    button: 'col-span-full w-full sm:w-auto',
    section: 'col-span-full space-y-4',
    sectionHeader: 'col-span-full border-b border-gray-200 dark:border-gray-700 pb-3 mb-6',
    grid: 'grid grid-cols-1 md:grid-cols-2 gap-6'
  },
  
  'multi-step': {
    container: 'space-y-8',
    form: 'space-y-8',
    fieldsContainer: 'space-y-6',
    field: 'w-full',
    button: 'flex gap-4',
    section: 'space-y-6',
    sectionHeader: 'mb-8',
    step: 'hidden',
    stepActive: 'block',
    stepNavigation: 'flex items-center justify-between mb-8',
    progressBar: 'w-full bg-gray-200 dark:bg-gray-700 rounded-full h-2 mb-4',
    grid: 'grid grid-cols-1 gap-6'
  },
  
  accordion: {
    container: 'space-y-4',
    form: 'space-y-4',
    fieldsContainer: 'space-y-4',
    field: 'w-full',
    button: 'w-full',
    section: 'border border-gray-200 dark:border-gray-700 rounded-lg overflow-hidden',
    sectionHeader: 'bg-gray-50 dark:bg-gray-800 px-6 py-4 cursor-pointer flex items-center justify-between',
    sectionContent: 'px-6 py-4 space-y-4',
    sectionCollapsed: 'hidden',
    grid: 'grid grid-cols-1 gap-4'
  },
  
  tabs: {
    container: 'space-y-6',
    form: 'space-y-6',
    fieldsContainer: 'space-y-6',
    field: 'w-full',
    button: 'w-full',
    section: 'space-y-6',
    sectionHeader: 'hidden',
    tabList: 'flex border-b border-gray-200 dark:border-gray-700 mb-8',
    tab: 'px-6 py-3 text-sm font-medium border-b-2 border-transparent hover:border-gray-300 dark:hover:border-gray-600',
    tabActive: 'border-blue-500 text-blue-600 dark:text-blue-400',
    tabContent: 'hidden',
    tabContentActive: 'block',
    grid: 'grid grid-cols-1 gap-6'
  },
  
  card: {
    container: 'bg-white dark:bg-gray-800 rounded-2xl shadow-xl p-8 space-y-8',
    form: 'space-y-6',
    fieldsContainer: 'space-y-6',
    field: 'w-full',
    button: 'w-full',
    section: 'bg-gray-50 dark:bg-gray-900 rounded-xl p-6 space-y-4',
    sectionHeader: 'mb-6',
    grid: 'grid grid-cols-1 gap-6'
  },
  
  minimal: {
    container: 'space-y-6',
    form: 'space-y-4',
    fieldsContainer: 'space-y-4',
    field: 'w-full',
    button: 'w-auto',
    section: 'space-y-4',
    sectionHeader: 'mb-4',
    grid: 'grid grid-cols-1 gap-4'
  },
  
  sidebar: {
    container: 'grid grid-cols-1 lg:grid-cols-3 gap-8',
    form: 'lg:col-span-2 space-y-6',
    fieldsContainer: 'space-y-6',
    field: 'w-full',
    button: 'w-full',
    section: 'space-y-4',
    sectionHeader: 'mb-6',
    sidebar: 'lg:col-span-1 space-y-6',
    grid: 'grid grid-cols-1 gap-6'
  }
};

/**
 * Style variants for visual appearance
 */
export const styleVariants: Record<ContactStyle, any> = {
  modern: {
    container: '',
    field: 'bg-white dark:bg-gray-800 border border-gray-300 dark:border-gray-600 rounded-lg px-4 py-3 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all',
    label: 'text-gray-700 dark:text-gray-300 font-medium mb-2 block',
    button: 'bg-blue-600 hover:bg-blue-700 text-white font-semibold px-6 py-3 rounded-lg transition-colors focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2',
    secondaryButton: 'bg-gray-200 dark:bg-gray-700 hover:bg-gray-300 dark:hover:bg-gray-600 text-gray-800 dark:text-gray-200 font-medium px-6 py-3 rounded-lg transition-colors',
    section: 'bg-white dark:bg-gray-800 rounded-xl border border-gray-200 dark:border-gray-700 p-6',
    sectionTitle: 'text-lg font-semibold text-gray-900 dark:text-white',
    title: 'text-2xl font-bold text-gray-900 dark:text-white',
    subtitle: 'text-lg text-gray-600 dark:text-gray-400',
    description: 'text-gray-600 dark:text-gray-400',
    error: 'text-red-600 dark:text-red-400 text-sm mt-1',
    success: 'text-green-600 dark:text-green-400',
    required: 'text-red-500'
  },
  
  minimal: {
    container: '',
    field: 'bg-transparent border-0 border-b-2 border-gray-300 dark:border-gray-600 px-0 py-3 focus:outline-none focus:border-gray-900 dark:focus:border-white transition-colors',
    label: 'text-gray-600 dark:text-gray-400 text-sm font-medium mb-1 block',
    button: 'bg-gray-900 dark:bg-white text-white dark:text-gray-900 font-medium px-8 py-3 transition-colors hover:bg-gray-800 dark:hover:bg-gray-100',
    secondaryButton: 'border border-gray-300 dark:border-gray-600 text-gray-700 dark:text-gray-300 font-medium px-8 py-3 transition-colors hover:bg-gray-50 dark:hover:bg-gray-800',
    section: 'border-t border-gray-200 dark:border-gray-700 pt-8',
    sectionTitle: 'text-xl font-light text-gray-900 dark:text-white mb-6',
    title: 'text-3xl font-light text-gray-900 dark:text-white',
    subtitle: 'text-gray-600 dark:text-gray-400 font-light',
    description: 'text-gray-500 dark:text-gray-500',
    error: 'text-red-500 text-sm mt-1',
    success: 'text-green-500',
    required: 'text-red-400'
  },
  
  bordered: {
    container: 'border-2 border-gray-200 dark:border-gray-700 rounded-xl p-8',
    field: 'border-2 border-gray-300 dark:border-gray-600 rounded-lg px-4 py-3 focus:outline-none focus:border-blue-600 dark:focus:border-blue-400 transition-colors bg-white dark:bg-gray-800',
    label: 'text-gray-700 dark:text-gray-300 font-semibold mb-2 block',
    button: 'border-2 border-blue-600 bg-blue-600 hover:bg-blue-700 text-white font-bold px-6 py-3 rounded-lg transition-all',
    secondaryButton: 'border-2 border-gray-300 dark:border-gray-600 bg-white dark:bg-gray-800 hover:bg-gray-50 dark:hover:bg-gray-700 text-gray-700 dark:text-gray-300 font-semibold px-6 py-3 rounded-lg transition-all',
    section: 'border-2 border-gray-200 dark:border-gray-700 rounded-lg p-6',
    sectionTitle: 'text-lg font-bold text-gray-900 dark:text-white',
    title: 'text-2xl font-bold text-gray-900 dark:text-white',
    subtitle: 'text-gray-600 dark:text-gray-400 font-medium',
    description: 'text-gray-600 dark:text-gray-400',
    error: 'text-red-600 dark:text-red-400 text-sm mt-1 font-medium',
    success: 'text-green-600 dark:text-green-400 font-medium',
    required: 'text-red-600'
  },
  
  filled: {
    container: 'bg-gray-100 dark:bg-gray-800 rounded-2xl p-8',
    field: 'bg-white dark:bg-gray-700 rounded-lg px-4 py-3 border-0 focus:outline-none focus:ring-2 focus:ring-blue-500 transition-all shadow-sm',
    label: 'text-gray-700 dark:text-gray-300 font-medium mb-2 block',
    button: 'bg-blue-600 hover:bg-blue-700 text-white font-semibold px-6 py-3 rounded-lg transition-colors shadow-md hover:shadow-lg',
    secondaryButton: 'bg-white dark:bg-gray-600 hover:bg-gray-50 dark:hover:bg-gray-500 text-gray-700 dark:text-gray-200 font-medium px-6 py-3 rounded-lg transition-colors shadow-sm',
    section: 'bg-white dark:bg-gray-700 rounded-xl p-6 shadow-sm',
    sectionTitle: 'text-lg font-semibold text-gray-900 dark:text-white',
    title: 'text-2xl font-bold text-gray-900 dark:text-white',
    subtitle: 'text-gray-600 dark:text-gray-400',
    description: 'text-gray-600 dark:text-gray-400',
    error: 'text-red-600 dark:text-red-400 text-sm mt-1',
    success: 'text-green-600 dark:text-green-400',
    required: 'text-red-500'
  },
  
  floating: {
    container: '',
    field: 'bg-white dark:bg-gray-800 border border-gray-300 dark:border-gray-600 rounded-lg px-4 pt-6 pb-2 focus:outline-none focus:ring-2 focus:ring-blue-500 peer',
    label: 'absolute top-2 left-4 text-xs text-gray-500 dark:text-gray-400 transition-all peer-placeholder-shown:top-4 peer-placeholder-shown:text-base peer-placeholder-shown:text-gray-400 peer-focus:top-2 peer-focus:text-xs peer-focus:text-blue-500',
    button: 'bg-blue-600 hover:bg-blue-700 text-white font-semibold px-6 py-3 rounded-lg transition-colors',
    secondaryButton: 'bg-gray-200 dark:bg-gray-700 hover:bg-gray-300 dark:hover:bg-gray-600 text-gray-800 dark:text-gray-200 font-medium px-6 py-3 rounded-lg transition-colors',
    section: 'bg-white dark:bg-gray-800 rounded-xl border border-gray-200 dark:border-gray-700 p-6',
    sectionTitle: 'text-lg font-semibold text-gray-900 dark:text-white',
    title: 'text-2xl font-bold text-gray-900 dark:text-white',
    subtitle: 'text-gray-600 dark:text-gray-400',
    description: 'text-gray-600 dark:text-gray-400',
    error: 'text-red-600 dark:text-red-400 text-sm mt-1',
    success: 'text-green-600 dark:text-green-400',
    required: 'text-red-500'
  },
  
  rounded: {
    container: '',
    field: 'bg-white dark:bg-gray-800 border border-gray-300 dark:border-gray-600 rounded-full px-6 py-3 focus:outline-none focus:ring-2 focus:ring-blue-500 transition-all',
    label: 'text-gray-700 dark:text-gray-300 font-medium mb-2 block',
    button: 'bg-blue-600 hover:bg-blue-700 text-white font-semibold px-8 py-3 rounded-full transition-colors',
    secondaryButton: 'bg-gray-200 dark:bg-gray-700 hover:bg-gray-300 dark:hover:bg-gray-600 text-gray-800 dark:text-gray-200 font-medium px-8 py-3 rounded-full transition-colors',
    section: 'bg-white dark:bg-gray-800 rounded-3xl border border-gray-200 dark:border-gray-700 p-8',
    sectionTitle: 'text-lg font-semibold text-gray-900 dark:text-white',
    title: 'text-2xl font-bold text-gray-900 dark:text-white',
    subtitle: 'text-gray-600 dark:text-gray-400',
    description: 'text-gray-600 dark:text-gray-400',
    error: 'text-red-600 dark:text-red-400 text-sm mt-1',
    success: 'text-green-600 dark:text-green-400',
    required: 'text-red-500'
  },
  
  shadowed: {
    container: '',
    field: 'bg-white dark:bg-gray-800 border border-gray-300 dark:border-gray-600 rounded-lg px-4 py-3 focus:outline-none focus:ring-2 focus:ring-blue-500 transition-all shadow-md focus:shadow-lg',
    label: 'text-gray-700 dark:text-gray-300 font-medium mb-2 block',
    button: 'bg-blue-600 hover:bg-blue-700 text-white font-semibold px-6 py-3 rounded-lg transition-all shadow-lg hover:shadow-xl',
    secondaryButton: 'bg-white dark:bg-gray-800 hover:bg-gray-50 dark:hover:bg-gray-700 text-gray-700 dark:text-gray-300 font-medium px-6 py-3 rounded-lg transition-all shadow-md hover:shadow-lg border border-gray-300 dark:border-gray-600',
    section: 'bg-white dark:bg-gray-800 rounded-2xl shadow-xl border border-gray-200 dark:border-gray-700 p-8',
    sectionTitle: 'text-lg font-semibold text-gray-900 dark:text-white',
    title: 'text-2xl font-bold text-gray-900 dark:text-white',
    subtitle: 'text-gray-600 dark:text-gray-400',
    description: 'text-gray-600 dark:text-gray-400',
    error: 'text-red-600 dark:text-red-400 text-sm mt-1',
    success: 'text-green-600 dark:text-green-400',
    required: 'text-red-500'
  },
  
  glassmorphic: {
    container: 'backdrop-blur-xl bg-white/30 dark:bg-gray-800/30 rounded-2xl border border-white/20 dark:border-gray-700/20 p-8',
    field: 'backdrop-blur bg-white/20 dark:bg-gray-800/20 border border-white/30 dark:border-gray-700/30 rounded-lg px-4 py-3 focus:outline-none focus:ring-2 focus:ring-blue-500/50 transition-all',
    label: 'text-gray-700 dark:text-gray-300 font-medium mb-2 block',
    button: 'backdrop-blur bg-blue-600/80 hover:bg-blue-700/80 text-white font-semibold px-6 py-3 rounded-lg transition-colors',
    secondaryButton: 'backdrop-blur bg-white/20 dark:bg-gray-800/20 hover:bg-white/30 dark:hover:bg-gray-800/30 text-gray-700 dark:text-gray-300 font-medium px-6 py-3 rounded-lg transition-colors border border-white/30 dark:border-gray-700/30',
    section: 'backdrop-blur-lg bg-white/20 dark:bg-gray-800/20 rounded-xl border border-white/30 dark:border-gray-700/30 p-6',
    sectionTitle: 'text-lg font-semibold text-gray-900 dark:text-white',
    title: 'text-2xl font-bold text-gray-900 dark:text-white',
    subtitle: 'text-gray-700 dark:text-gray-300',
    description: 'text-gray-600 dark:text-gray-400',
    error: 'text-red-600 dark:text-red-400 text-sm mt-1',
    success: 'text-green-600 dark:text-green-400',
    required: 'text-red-500'
  }
};

/**
 * Size variants
 */
export const sizeVariants: Record<ContactSize, any> = {
  sm: {
    container: 'max-w-md',
    field: 'text-sm py-2 px-3',
    button: 'text-sm py-2 px-4',
    title: 'text-lg',
    subtitle: 'text-sm',
    description: 'text-sm',
    sectionTitle: 'text-base',
    spacing: 'space-y-3'
  },
  
  md: {
    container: 'max-w-2xl',
    field: 'text-base py-3 px-4',
    button: 'text-base py-3 px-6',
    title: 'text-xl',
    subtitle: 'text-base',
    description: 'text-base',
    sectionTitle: 'text-lg',
    spacing: 'space-y-4'
  },
  
  lg: {
    container: 'max-w-4xl',
    field: 'text-lg py-4 px-5',
    button: 'text-lg py-4 px-8',
    title: 'text-2xl',
    subtitle: 'text-lg',
    description: 'text-lg',
    sectionTitle: 'text-xl',
    spacing: 'space-y-6'
  },
  
  xl: {
    container: 'max-w-6xl',
    field: 'text-xl py-5 px-6',
    button: 'text-xl py-5 px-10',
    title: 'text-3xl',
    subtitle: 'text-xl',
    description: 'text-xl',
    sectionTitle: 'text-2xl',
    spacing: 'space-y-8'
  }
};

/**
 * Field type configurations
 */
export const fieldTypeConfig = {
  text: {
    type: 'text',
    icon: `<svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
      <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M4 6h16M4 12h16M4 18h7"/>
    </svg>`
  },
  email: {
    type: 'email',
    pattern: '^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\\.[a-zA-Z]{2,}$',
    icon: `<svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
      <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M16 12a4 4 0 10-8 0 4 4 0 008 0zm0 0v1.5a2.5 2.5 0 005 0V12a9 9 0 10-9 9m4.5-1.206a8.959 8.959 0 01-4.5 1.207"/>
    </svg>`
  },
  phone: {
    type: 'tel',
    icon: `<svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
      <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z"/>
    </svg>`
  },
  file: {
    type: 'file',
    icon: `<svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
      <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M15.172 7l-6.586 6.586a2 2 0 102.828 2.828l6.414-6.586a4 4 0 00-5.656-5.656l-6.415 6.585a6 6 0 108.486 8.486L20.5 13"/>
    </svg>`
  },
  date: {
    type: 'date',
    icon: `<svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
      <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z"/>
    </svg>`
  },
  time: {
    type: 'time',
    icon: `<svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
      <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z"/>
    </svg>`
  },
  number: {
    type: 'number',
    icon: `<svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
      <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M7 20l4-16m2 16l4-16M6 9h14M4 15h14"/>
    </svg>`
  },
  url: {
    type: 'url',
    icon: `<svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
      <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M13.828 10.172a4 4 0 00-5.656 0l-4 4a4 4 0 105.656 5.656l1.102-1.101m-.758-4.899a4 4 0 005.656 0l4-4a4 4 0 00-5.656-5.656l-1.1 1.1"/>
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
  reset: `<svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
    <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M4 4v5h.582m15.356 2A8.001 8.001 0 004.582 9m0 0H9m11 11v-5h-.581m0 0a8.003 8.003 0 01-15.357-2m15.357 2H15"/>
  </svg>`,
  save: `<svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
    <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M8 7H5a2 2 0 00-2 2v9a2 2 0 002 2h14a2 2 0 002-2V9a2 2 0 00-2-2h-3m-1 4l-3 3m0 0l-3-3m3 3V4"/>
  </svg>`,
  next: `<svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
    <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 5l7 7-7 7"/>
  </svg>`,
  prev: `<svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
    <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M15 19l-7-7 7-7"/>
  </svg>`,
  expand: `<svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
    <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M19 9l-7 7-7-7"/>
  </svg>`,
  collapse: `<svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
    <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M5 15l7-7 7 7"/>
  </svg>`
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
  sm: 'max-w-md',
  md: 'max-w-2xl',
  lg: 'max-w-4xl',
  xl: 'max-w-6xl',
  '2xl': 'max-w-7xl',
  full: 'max-w-full'
};

/**
 * Complete variants export
 */
export const contactFormProVariants: ContactFormProVariants = {
  layout: layoutVariants,
  style: styleVariants,
  size: sizeVariants
};