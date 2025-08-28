/**
 * @fileoverview Header SaaS component variants configuration
 * Styling variants for professional SaaS platform header with dropdowns and multiple CTAs
 */

import { 
  HeaderSaasVariant, 
  HeaderSaasStyle, 
  HeaderSaasTheme 
} from './types';

/**
 * Layout variants for different header presentations
 */
export const layoutVariants: Record<HeaderSaasVariant, any> = {
  default: {
    container: 'w-full',
    wrapper: 'flex items-center justify-between',
    logo: 'flex items-center',
    navigation: 'hidden lg:flex items-center space-x-8 ml-12',
    actions: 'hidden lg:flex items-center space-x-3',
    mobile: 'lg:hidden'
  },
  
  centered: {
    container: 'w-full',
    wrapper: 'flex items-center justify-between',
    logo: 'flex items-center',
    navigation: 'hidden lg:flex items-center justify-center flex-1 space-x-8',
    actions: 'hidden lg:flex items-center space-x-3',
    mobile: 'lg:hidden'
  },
  
  split: {
    container: 'w-full',
    wrapper: 'flex items-center justify-between',
    logo: 'flex items-center',
    navigation: 'hidden lg:flex items-center space-x-6 ml-8',
    actions: 'hidden lg:flex items-center space-x-3 ml-auto',
    mobile: 'lg:hidden'
  },
  
  compact: {
    container: 'w-full',
    wrapper: 'flex items-center justify-between',
    logo: 'flex items-center',
    navigation: 'hidden lg:flex items-center space-x-6 ml-8',
    actions: 'hidden lg:flex items-center space-x-2',
    mobile: 'lg:hidden'
  },
  
  expanded: {
    container: 'w-full',
    wrapper: 'flex items-center justify-between',
    logo: 'flex items-center',
    navigation: 'hidden xl:flex items-center space-x-10 ml-16',
    actions: 'hidden xl:flex items-center space-x-4',
    mobile: 'xl:hidden'
  }
};

/**
 * Style variants for different visual presentations
 */
export const styleVariants: Record<HeaderSaasStyle, any> = {
  professional: {
    container: 'bg-white border-b border-gray-200',
    header: 'backdrop-blur-sm',
    logo: 'text-gray-900 font-semibold',
    navItem: 'text-gray-600 hover:text-gray-900 transition-colors duration-200 font-medium text-sm',
    navItemActive: 'text-gray-900 font-semibold',
    navDropdown: 'text-gray-600 hover:text-gray-900',
    authLink: 'text-gray-600 hover:text-gray-900 transition-colors duration-200 font-medium text-sm',
    primaryButton: 'bg-gray-900 text-white hover:bg-gray-800 shadow-sm',
    secondaryButton: 'border border-gray-300 text-gray-700 hover:bg-gray-50',
    dropdownContainer: 'bg-white border border-gray-200 shadow-xl',
    mobileButton: 'text-gray-600 hover:bg-gray-100'
  },
  
  modern: {
    container: 'bg-white/95 backdrop-blur-lg border-b border-gray-100',
    header: 'shadow-sm',
    logo: 'text-gray-900 font-bold',
    navItem: 'text-gray-700 hover:text-purple-600 transition-all duration-200 font-medium text-sm',
    navItemActive: 'text-purple-600 font-semibold',
    navDropdown: 'text-gray-600 hover:text-purple-600',
    authLink: 'text-gray-700 hover:text-purple-600 transition-colors duration-200 font-medium text-sm',
    primaryButton: 'bg-purple-600 text-white hover:bg-purple-700 shadow-lg shadow-purple-600/20',
    secondaryButton: 'border border-gray-200 text-gray-700 hover:border-purple-200 hover:text-purple-600',
    dropdownContainer: 'bg-white border border-gray-100 shadow-2xl',
    mobileButton: 'text-gray-700 hover:bg-purple-50'
  },
  
  minimal: {
    container: 'bg-white',
    header: '',
    logo: 'text-gray-900 font-medium',
    navItem: 'text-gray-600 hover:text-gray-900 transition-colors duration-200 text-sm',
    navItemActive: 'text-gray-900 font-medium',
    navDropdown: 'text-gray-500 hover:text-gray-900',
    authLink: 'text-gray-600 hover:text-gray-900 transition-colors duration-200 text-sm',
    primaryButton: 'bg-black text-white hover:bg-gray-900',
    secondaryButton: 'text-gray-600 hover:text-gray-900',
    dropdownContainer: 'bg-white shadow-lg',
    mobileButton: 'text-gray-600'
  },
  
  gradient: {
    container: 'bg-white border-b border-purple-100',
    header: 'bg-gradient-to-r from-white via-purple-50/30 to-white',
    logo: 'bg-gradient-to-r from-purple-600 to-indigo-600 bg-clip-text text-transparent font-bold',
    navItem: 'text-gray-700 hover:text-purple-600 transition-all duration-200 font-medium text-sm',
    navItemActive: 'text-purple-600 font-semibold',
    navDropdown: 'text-gray-600 hover:text-purple-600',
    authLink: 'text-gray-700 hover:text-purple-600 transition-colors duration-200 font-medium text-sm',
    primaryButton: 'bg-gradient-to-r from-purple-600 to-indigo-600 text-white hover:from-purple-700 hover:to-indigo-700 shadow-lg',
    secondaryButton: 'border-2 border-purple-200 text-purple-600 hover:bg-purple-50',
    dropdownContainer: 'bg-white border border-purple-100 shadow-xl',
    mobileButton: 'text-gray-700 hover:bg-purple-50'
  },
  
  enterprise: {
    container: 'bg-white border-b border-gray-300',
    header: 'shadow-md',
    logo: 'text-indigo-900 font-bold',
    navItem: 'text-gray-700 hover:text-indigo-900 transition-colors duration-200 font-medium text-sm uppercase tracking-wide',
    navItemActive: 'text-indigo-900 font-bold',
    navDropdown: 'text-gray-600 hover:text-indigo-900',
    authLink: 'text-gray-700 hover:text-indigo-900 transition-colors duration-200 font-medium text-sm',
    primaryButton: 'bg-indigo-900 text-white hover:bg-indigo-800 shadow-md',
    secondaryButton: 'border-2 border-indigo-900 text-indigo-900 hover:bg-indigo-50',
    dropdownContainer: 'bg-white border border-gray-300 shadow-2xl',
    mobileButton: 'text-gray-700 hover:bg-gray-100'
  }
};

/**
 * Theme variants for different color schemes
 */
export const themeVariants: Record<HeaderSaasTheme, any> = {
  light: {
    background: 'bg-white',
    text: 'text-gray-900',
    textMuted: 'text-gray-600',
    border: 'border-gray-200',
    hover: 'hover:bg-gray-50'
  },
  
  dark: {
    background: 'bg-gray-900',
    text: 'text-white',
    textMuted: 'text-gray-300',
    border: 'border-gray-800',
    hover: 'hover:bg-gray-800'
  },
  
  purple: {
    background: 'bg-white',
    text: 'text-gray-900',
    textMuted: 'text-gray-600',
    primary: 'text-purple-600',
    primaryHover: 'hover:text-purple-700',
    border: 'border-purple-100',
    hover: 'hover:bg-purple-50'
  },
  
  blue: {
    background: 'bg-white',
    text: 'text-gray-900',
    textMuted: 'text-gray-600',
    primary: 'text-blue-600',
    primaryHover: 'hover:text-blue-700',
    border: 'border-blue-100',
    hover: 'hover:bg-blue-50'
  },
  
  auto: {
    background: 'bg-white dark:bg-gray-900',
    text: 'text-gray-900 dark:text-white',
    textMuted: 'text-gray-600 dark:text-gray-300',
    border: 'border-gray-200 dark:border-gray-800',
    hover: 'hover:bg-gray-50 dark:hover:bg-gray-800'
  }
};

/**
 * Mega menu dropdown styles
 */
export const megaMenuStyles = {
  dropdown: {
    container: 'absolute top-full left-0 mt-1 w-auto min-w-[480px] max-w-3xl',
    wrapper: 'p-6',
    grid: 'grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6',
    section: 'space-y-3',
    sectionTitle: 'text-xs font-semibold text-gray-500 uppercase tracking-wider mb-2',
    item: 'block py-2 text-sm hover:text-primary transition-colors',
    featured: 'bg-gray-50 rounded-lg p-4 mt-4'
  },
  fullwidth: {
    container: 'absolute top-full left-0 right-0 mt-1',
    wrapper: 'max-w-7xl mx-auto p-8',
    grid: 'grid grid-cols-4 gap-8',
    section: 'space-y-4',
    sectionTitle: 'text-sm font-semibold text-gray-900 mb-3',
    item: 'block py-1.5 text-sm hover:text-primary transition-colors',
    featured: 'bg-gradient-to-br from-purple-50 to-indigo-50 rounded-xl p-6'
  },
  compact: {
    container: 'absolute top-full left-0 mt-1 w-64',
    wrapper: 'p-4',
    grid: 'space-y-1',
    section: 'space-y-1',
    sectionTitle: 'text-xs font-semibold text-gray-500 uppercase tracking-wider py-2',
    item: 'block py-2 px-3 text-sm rounded hover:bg-gray-50 transition-colors',
    featured: ''
  }
};

/**
 * Mobile menu styles
 */
export const mobileMenuStyles = {
  slide: {
    container: 'fixed inset-y-0 right-0 w-80 bg-white shadow-2xl z-50 transform transition-transform duration-300',
    overlay: 'fixed inset-0 bg-black/20 backdrop-blur-sm z-40',
    content: 'h-full overflow-y-auto',
    header: 'flex items-center justify-between p-6 border-b border-gray-100'
  },
  overlay: {
    container: 'fixed inset-0 bg-white z-50',
    content: 'h-full overflow-y-auto',
    header: 'flex items-center justify-between p-6'
  },
  fullscreen: {
    container: 'fixed inset-0 bg-white z-50',
    content: 'h-full flex flex-col',
    header: 'flex items-center justify-between p-6'
  }
};

/**
 * Button styles
 */
export const buttonStyles = {
  primary: 'bg-purple-600 text-white hover:bg-purple-700 shadow-sm',
  secondary: 'border border-gray-300 text-gray-700 hover:bg-gray-50',
  outline: 'border-2 border-purple-600 text-purple-600 hover:bg-purple-50',
  ghost: 'text-gray-600 hover:text-gray-900 hover:bg-gray-50',
  gradient: 'bg-gradient-to-r from-purple-600 to-indigo-600 text-white hover:from-purple-700 hover:to-indigo-700'
};

/**
 * Notification styles
 */
export const notificationStyles = {
  info: 'bg-blue-50 text-blue-900 border-blue-200',
  success: 'bg-green-50 text-green-900 border-green-200',
  warning: 'bg-yellow-50 text-yellow-900 border-yellow-200',
  new: 'bg-purple-50 text-purple-900 border-purple-200'
};

/**
 * Status indicator styles
 */
export const statusStyles = {
  operational: 'bg-green-500',
  degraded: 'bg-yellow-500',
  outage: 'bg-red-500'
};

/**
 * Animation configurations
 */
export const animationStyles = {
  fadeIn: 'animate-in fade-in duration-200',
  slideDown: 'animate-in slide-in-from-top-2 duration-200',
  slideUp: 'animate-in slide-in-from-bottom-2 duration-200',
  scaleIn: 'animate-in zoom-in-95 duration-150'
};

/**
 * Spacing configurations
 */
export const spacingStyles = {
  x: {
    tight: 'px-4',
    normal: 'px-6 lg:px-8',
    loose: 'px-8 lg:px-12'
  },
  y: {
    tight: 'py-3',
    normal: 'py-4',
    loose: 'py-5'
  }
};

/**
 * Container width configurations
 */
export const containerWidths = {
  full: 'w-full',
  xl: 'max-w-xl mx-auto',
  '2xl': 'max-w-2xl mx-auto',
  '7xl': 'max-w-7xl mx-auto'
};