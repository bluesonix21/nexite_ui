/**
 * @fileoverview Contact component variants configuration
 * Professional styling variants for contact sections and forms
 */

import { 
  ContactVariants, 
  ContactVariant, 
  ContactStyle, 
  ContactTheme
} from './types';

/**
 * Layout variants for different contact presentation styles
 */
export const layoutVariants: Record<ContactVariant, any> = {
  standard: {
    container: 'py-16 px-4 sm:px-6 lg:px-8',
    layout: 'grid grid-cols-1 lg:grid-cols-2 gap-12 max-w-6xl mx-auto',
    form: 'space-y-6',
    info: 'space-y-8',
    map: 'w-full h-64 rounded-xl overflow-hidden'
  },
  
  split: {
    container: 'py-16 px-4 sm:px-6 lg:px-8',
    layout: 'grid grid-cols-1 lg:grid-cols-5 gap-8 max-w-7xl mx-auto',
    form: 'lg:col-span-3 space-y-6',
    info: 'lg:col-span-2 space-y-6',
    map: 'w-full h-48 rounded-lg overflow-hidden'
  },
  
  centered: {
    container: 'py-16 px-4 sm:px-6 lg:px-8 text-center',
    layout: 'max-w-2xl mx-auto space-y-12',
    form: 'space-y-6',
    info: 'grid grid-cols-1 md:grid-cols-3 gap-6',
    map: 'w-full h-64 rounded-xl overflow-hidden mx-auto'
  },
  
  sidebar: {
    container: 'py-16 px-4 sm:px-6 lg:px-8',
    layout: 'flex flex-col lg:flex-row gap-8 max-w-7xl mx-auto',
    form: 'flex-1 space-y-6',
    info: 'lg:w-80 space-y-6 lg:order-first',
    map: 'w-full h-48 rounded-lg overflow-hidden'
  },
  
  cards: {
    container: 'py-16 px-4 sm:px-6 lg:px-8',
    layout: 'max-w-6xl mx-auto space-y-12',
    form: 'bg-background border rounded-2xl p-8 shadow-lg space-y-6',
    info: 'grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6',
    map: 'w-full h-64 rounded-xl overflow-hidden'
  },
  
  minimal: {
    container: 'py-12 px-4 sm:px-6 lg:px-8',
    layout: 'max-w-xl mx-auto space-y-8',
    form: 'space-y-4',
    info: 'text-center space-y-4',
    map: 'hidden'
  },
  
  detailed: {
    container: 'py-20 px-4 sm:px-6 lg:px-8',
    layout: 'max-w-7xl mx-auto space-y-16',
    form: 'max-w-2xl mx-auto space-y-6',
    info: 'grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8',
    map: 'w-full h-96 rounded-2xl overflow-hidden'
  },
  
  team: {
    container: 'py-16 px-4 sm:px-6 lg:px-8',
    layout: 'max-w-6xl mx-auto space-y-12',
    form: 'max-w-2xl mx-auto space-y-6',
    info: 'grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8',
    map: 'w-full h-64 rounded-xl overflow-hidden'
  },
  
  locations: {
    container: 'py-16 px-4 sm:px-6 lg:px-8',
    layout: 'max-w-7xl mx-auto space-y-12',
    form: 'max-w-xl mx-auto space-y-6',
    info: 'grid grid-cols-1 lg:grid-cols-2 gap-12',
    map: 'w-full h-80 rounded-2xl overflow-hidden'
  },
  
  embedded: {
    container: 'p-6',
    layout: 'space-y-6',
    form: 'space-y-4',
    info: 'space-y-4',
    map: 'w-full h-48 rounded-lg overflow-hidden'
  }
};

/**
 * Style variants for different visual presentations
 */
export const styleVariants: Record<ContactStyle, any> = {
  modern: {
    container: 'bg-background',
    form: 'bg-card rounded-xl border border-border p-6 shadow-sm',
    field: 'w-full px-4 py-3 border border-input rounded-lg bg-background text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent transition-colors',
    button: 'w-full bg-primary text-primary-foreground hover:bg-primary/90 py-3 px-6 rounded-lg font-medium transition-colors',
    contactMethod: 'flex items-center space-x-4 p-4 bg-card rounded-lg border border-border hover:shadow-md transition-all group',
    location: 'bg-card rounded-xl border border-border p-6 hover:shadow-lg transition-shadow',
    team: 'bg-card rounded-xl border border-border p-6 text-center hover:shadow-lg transition-shadow group'
  },
  
  classic: {
    container: 'bg-slate-50',
    form: 'bg-white rounded-lg border border-slate-200 p-8 shadow-sm',
    field: 'w-full px-3 py-2 border border-slate-300 rounded bg-white text-slate-900 placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500',
    button: 'w-full bg-blue-600 text-white hover:bg-blue-700 py-2 px-4 rounded font-semibold transition-colors',
    contactMethod: 'flex items-center space-x-3 p-3 bg-white rounded border border-slate-200 hover:border-blue-300 transition-colors',
    location: 'bg-white rounded-lg border border-slate-200 p-6 shadow-sm',
    team: 'bg-white rounded-lg border border-slate-200 p-6 text-center shadow-sm'
  },
  
  minimal: {
    container: 'bg-background',
    form: 'space-y-4',
    field: 'w-full px-0 py-3 border-0 border-b-2 border-border bg-transparent text-foreground placeholder:text-muted-foreground focus:outline-none focus:border-primary transition-colors',
    button: 'w-full text-primary hover:text-primary/80 py-3 font-medium transition-colors border-b-2 border-primary',
    contactMethod: 'flex items-center space-x-3 py-3 border-b border-border hover:border-primary transition-colors',
    location: 'p-4 border-b border-border',
    team: 'text-center py-6 border-b border-border'
  },
  
  corporate: {
    container: 'bg-slate-100',
    form: 'bg-white rounded-lg border-2 border-slate-300 p-8 shadow-lg',
    field: 'w-full px-4 py-3 border border-slate-400 rounded bg-white text-slate-900 placeholder:text-slate-500 focus:outline-none focus:ring-2 focus:ring-slate-700 focus:border-slate-700',
    button: 'w-full bg-slate-800 text-white hover:bg-slate-700 py-3 px-6 rounded font-bold uppercase tracking-wider transition-colors',
    contactMethod: 'flex items-center space-x-4 p-4 bg-white rounded border-2 border-slate-300 hover:border-slate-600 transition-colors',
    location: 'bg-white rounded-lg border-2 border-slate-300 p-6 shadow-lg',
    team: 'bg-white rounded-lg border-2 border-slate-300 p-6 text-center shadow-lg'
  },
  
  creative: {
    container: 'bg-gradient-to-br from-purple-50 via-white to-blue-50',
    form: 'bg-white/80 backdrop-blur-sm rounded-2xl border-2 border-white/50 p-8 shadow-xl',
    field: 'w-full px-4 py-3 border-2 border-purple-200 rounded-xl bg-white/90 text-gray-800 placeholder:text-purple-400 focus:outline-none focus:ring-2 focus:ring-purple-500 focus:border-purple-500',
    button: 'w-full bg-gradient-to-r from-purple-500 to-blue-500 text-white hover:from-purple-600 hover:to-blue-600 py-3 px-6 rounded-xl font-bold transition-all transform hover:scale-105',
    contactMethod: 'flex items-center space-x-4 p-4 bg-white/70 backdrop-blur-sm rounded-xl border border-white/50 hover:bg-white/90 transition-all',
    location: 'bg-white/80 backdrop-blur-sm rounded-2xl border border-white/50 p-6 shadow-xl',
    team: 'bg-white/80 backdrop-blur-sm rounded-2xl border border-white/50 p-6 text-center shadow-xl'
  },
  
  tech: {
    container: 'bg-black text-green-400',
    form: 'bg-gray-900 rounded border border-green-400 p-6 font-mono',
    field: 'w-full px-3 py-2 border border-green-400 rounded bg-black text-green-400 placeholder:text-green-600 focus:outline-none focus:ring-1 focus:ring-green-400 font-mono',
    button: 'w-full bg-green-400 text-black hover:bg-green-300 py-2 px-4 rounded font-mono font-bold transition-colors',
    contactMethod: 'flex items-center space-x-3 p-3 bg-gray-900 rounded border border-green-400 hover:bg-gray-800 transition-colors font-mono',
    location: 'bg-gray-900 rounded border border-green-400 p-4 font-mono',
    team: 'bg-gray-900 rounded border border-green-400 p-4 text-center font-mono'
  },
  
  elegant: {
    container: 'bg-gray-50',
    form: 'bg-white rounded-2xl border border-gray-200 p-10 shadow-sm',
    field: 'w-full px-4 py-4 border border-gray-300 rounded-lg bg-white text-gray-800 placeholder:text-gray-400 focus:outline-none focus:ring-1 focus:ring-gray-600 focus:border-gray-600 transition-all',
    button: 'w-full text-gray-800 hover:text-gray-600 py-4 font-light border-2 border-gray-800 hover:border-gray-600 rounded-lg transition-all',
    contactMethod: 'flex items-center space-x-4 p-5 bg-white rounded-lg border border-gray-200 hover:shadow-md transition-all',
    location: 'bg-white rounded-2xl border border-gray-200 p-8 shadow-sm',
    team: 'bg-white rounded-2xl border border-gray-200 p-8 text-center shadow-sm'
  },
  
  friendly: {
    container: 'bg-orange-50',
    form: 'bg-white rounded-2xl border-2 border-orange-200 p-8 shadow-lg',
    field: 'w-full px-4 py-3 border-2 border-orange-200 rounded-xl bg-white text-gray-800 placeholder:text-orange-400 focus:outline-none focus:ring-2 focus:ring-orange-400 focus:border-orange-400',
    button: 'w-full bg-orange-500 text-white hover:bg-orange-600 py-3 px-6 rounded-xl font-semibold transition-colors',
    contactMethod: 'flex items-center space-x-4 p-4 bg-white rounded-xl border-2 border-orange-200 hover:border-orange-400 hover:bg-orange-50 transition-all',
    location: 'bg-white rounded-2xl border-2 border-orange-200 p-6 shadow-lg hover:shadow-xl transition-shadow',
    team: 'bg-white rounded-2xl border-2 border-orange-200 p-6 text-center shadow-lg hover:shadow-xl transition-shadow'
  }
};

/**
 * Theme variants for different color schemes
 */
export const themeVariants: Record<ContactTheme, any> = {
  light: {
    container: 'bg-white text-gray-900',
    background: 'bg-white',
    text: 'text-gray-900',
    accent: 'text-blue-600',
    border: 'border-gray-200',
    form: 'bg-white'
  },
  
  dark: {
    container: 'bg-gray-900 text-white',
    background: 'bg-gray-900',
    text: 'text-white',
    accent: 'text-blue-400',
    border: 'border-gray-700',
    form: 'bg-gray-800'
  },
  
  primary: {
    container: 'bg-primary/5 text-foreground',
    background: 'bg-primary/5',
    text: 'text-foreground',
    accent: 'text-primary',
    border: 'border-primary/20',
    form: 'bg-background'
  },
  
  neutral: {
    container: 'bg-gray-100 text-gray-800',
    background: 'bg-gray-100',
    text: 'text-gray-800',
    accent: 'text-gray-600',
    border: 'border-gray-300',
    form: 'bg-white'
  },
  
  gradient: {
    container: 'bg-gradient-to-br from-blue-50 via-white to-purple-50 text-gray-900',
    background: 'bg-gradient-to-br from-blue-50 via-white to-purple-50',
    text: 'text-gray-900',
    accent: 'text-purple-600',
    border: 'border-purple-200',
    form: 'bg-white/80 backdrop-blur-sm'
  },
  
  branded: {
    container: 'bg-background text-foreground',
    background: 'bg-background',
    text: 'text-foreground',
    accent: 'text-primary',
    border: 'border-border',
    form: 'bg-card'
  },
  
  professional: {
    container: 'bg-slate-900 text-slate-100',
    background: 'bg-slate-900',
    text: 'text-slate-100',
    accent: 'text-slate-300',
    border: 'border-slate-700',
    form: 'bg-slate-800'
  },
  
  warm: {
    container: 'bg-amber-50 text-amber-900',
    background: 'bg-amber-50',
    text: 'text-amber-900',
    accent: 'text-amber-700',
    border: 'border-amber-200',
    form: 'bg-white'
  }
};

/**
 * Spacing variants
 */
export const spacingVariants = {
  tight: {
    section: 'py-8',
    form: 'space-y-4',
    field: 'py-2',
    gap: 'gap-4'
  },
  normal: {
    section: 'py-16',
    form: 'space-y-6',
    field: 'py-3',
    gap: 'gap-6'
  },
  relaxed: {
    section: 'py-20',
    form: 'space-y-8',
    field: 'py-4',
    gap: 'gap-8'
  },
  loose: {
    section: 'py-24',
    form: 'space-y-10',
    field: 'py-5',
    gap: 'gap-10'
  }
};

/**
 * Form field width configurations
 */
export const fieldWidths = {
  full: 'col-span-full',
  half: 'col-span-full sm:col-span-6',
  third: 'col-span-full sm:col-span-4',
  quarter: 'col-span-full sm:col-span-3'
};

/**
 * Contact method icon mappings
 */
export const contactMethodIcons = {
  phone: 'phone',
  email: 'mail',
  chat: 'message-circle',
  form: 'file-text',
  address: 'map-pin',
  social: 'share-2',
  whatsapp: 'message-circle',
  telegram: 'send',
  skype: 'video'
};

/**
 * Form field type configurations
 */
export const fieldTypeConfigs = {
  text: {
    input: 'text',
    pattern: '',
    autocomplete: 'name'
  },
  email: {
    input: 'email',
    pattern: '[a-z0-9._%+-]+@[a-z0-9.-]+\\.[a-z]{2,}$',
    autocomplete: 'email'
  },
  tel: {
    input: 'tel',
    pattern: '[0-9+\\-\\s\\(\\)]+',
    autocomplete: 'tel'
  },
  textarea: {
    input: 'textarea',
    rows: 4,
    autocomplete: 'off'
  },
  select: {
    input: 'select',
    autocomplete: 'off'
  },
  checkbox: {
    input: 'checkbox',
    autocomplete: 'off'
  },
  radio: {
    input: 'radio',
    autocomplete: 'off'
  },
  file: {
    input: 'file',
    autocomplete: 'off'
  },
  date: {
    input: 'date',
    autocomplete: 'bday'
  },
  number: {
    input: 'number',
    autocomplete: 'off'
  }
};

/**
 * Team member card layouts
 */
export const teamCardVariants = {
  standard: 'text-center space-y-4',
  horizontal: 'flex items-center space-x-4 text-left',
  minimal: 'text-center space-y-2',
  detailed: 'space-y-6'
};

/**
 * Office location card layouts
 */
export const locationCardVariants = {
  standard: 'space-y-4',
  compact: 'space-y-2',
  detailed: 'space-y-6',
  horizontal: 'flex space-x-4'
};

/**
 * Map styles
 */
export const mapStyles = {
  standard: 'rounded-lg',
  rounded: 'rounded-xl',
  circular: 'rounded-full aspect-square',
  square: 'rounded-none aspect-square'
};

/**
 * Contact method availability indicators
 */
export const availabilityIndicators = {
  available: 'w-2 h-2 bg-green-500 rounded-full',
  busy: 'w-2 h-2 bg-yellow-500 rounded-full',
  unavailable: 'w-2 h-2 bg-red-500 rounded-full',
  unknown: 'w-2 h-2 bg-gray-400 rounded-full'
};

/**
 * Response time badges
 */
export const responseTimeBadges = {
  instant: 'bg-green-100 text-green-800 px-2 py-1 rounded-full text-xs',
  fast: 'bg-blue-100 text-blue-800 px-2 py-1 rounded-full text-xs',
  normal: 'bg-gray-100 text-gray-800 px-2 py-1 rounded-full text-xs',
  slow: 'bg-yellow-100 text-yellow-800 px-2 py-1 rounded-full text-xs'
};

/**
 * Complete variants configuration export
 */
export const contactVariants: ContactVariants = {
  layout: layoutVariants,
  style: styleVariants,
  theme: themeVariants,
  spacing: spacingVariants
};