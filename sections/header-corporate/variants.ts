/**
 * @fileoverview Header Corporate component variants configuration
 * Styling variants for professional corporate header
 */

import { 
  HeaderCorporateVariant, 
  HeaderCorporateStyle, 
  HeaderCorporateTheme 
} from './types';

/**
 * Layout variants for different header presentations
 */
export const layoutVariants: Record<HeaderCorporateVariant, any> = {
  default: {
    container: 'w-full',
    topBar: 'border-b border-gray-200 bg-gray-50',
    mainBar: 'bg-white border-b border-gray-200',
    wrapper: 'flex items-center justify-between',
    logo: 'flex-shrink-0',
    navigation: 'hidden lg:flex items-center space-x-1 ml-12',
    utility: 'hidden lg:flex items-center space-x-4',
    mobile: 'lg:hidden'
  },
  
  enterprise: {
    container: 'w-full',
    topBar: 'bg-gray-900 text-white border-b border-gray-800',
    mainBar: 'bg-white shadow-sm',
    wrapper: 'flex items-center justify-between',
    logo: 'flex-shrink-0',
    navigation: 'hidden xl:flex items-center space-x-2 ml-16',
    utility: 'hidden xl:flex items-center space-x-6',
    mobile: 'xl:hidden'
  },
  
  professional: {
    container: 'w-full',
    topBar: 'bg-white border-b border-gray-100',
    mainBar: 'bg-white border-b border-gray-200',
    wrapper: 'flex items-center justify-between',
    logo: 'flex-shrink-0',
    navigation: 'hidden lg:flex items-center ml-10',
    utility: 'hidden lg:flex items-center space-x-4',
    mobile: 'lg:hidden'
  },
  
  institutional: {
    container: 'w-full',
    topBar: 'bg-blue-900 text-white',
    mainBar: 'bg-white border-b-2 border-blue-900',
    wrapper: 'flex items-center justify-between',
    logo: 'flex-shrink-0',
    navigation: 'hidden lg:flex items-center space-x-1 flex-1 justify-center',
    utility: 'hidden lg:flex items-center space-x-4',
    mobile: 'lg:hidden'
  },
  
  government: {
    container: 'w-full',
    topBar: 'bg-blue-800 text-white text-sm',
    mainBar: 'bg-white border-b-2 border-blue-800',
    wrapper: 'grid grid-cols-12 gap-4 items-center',
    logo: 'col-span-3',
    navigation: 'col-span-7 hidden lg:flex items-center justify-center space-x-2',
    utility: 'col-span-2 hidden lg:flex items-center justify-end space-x-3',
    mobile: 'lg:hidden col-span-1 ml-auto'
  }
};

/**
 * Style variants for different visual presentations
 */
export const styleVariants: Record<HeaderCorporateStyle, any> = {
  traditional: {
    logo: 'text-gray-900 font-semibold',
    navItem: 'px-4 py-2 text-gray-700 hover:text-blue-700 font-medium text-sm transition-colors',
    navItemActive: 'text-blue-700 border-b-2 border-blue-700',
    dropdown: 'bg-white border border-gray-200 shadow-xl',
    topBarText: 'text-sm text-gray-600',
    searchButton: 'text-gray-600 hover:text-gray-900',
    ctaButton: 'bg-blue-700 text-white hover:bg-blue-800 px-4 py-2 rounded',
    mobileButton: 'text-gray-700'
  },
  
  modern: {
    logo: 'text-gray-900 font-bold',
    navItem: 'px-3 py-2 text-gray-600 hover:text-gray-900 font-medium text-sm rounded-lg hover:bg-gray-50 transition-all',
    navItemActive: 'text-gray-900 bg-gray-100',
    dropdown: 'bg-white border border-gray-100 shadow-2xl rounded-lg',
    topBarText: 'text-xs text-gray-500',
    searchButton: 'text-gray-500 hover:text-gray-700',
    ctaButton: 'bg-gradient-to-r from-blue-600 to-blue-700 text-white hover:from-blue-700 hover:to-blue-800 px-5 py-2.5 rounded-lg shadow-sm',
    mobileButton: 'text-gray-600'
  },
  
  conservative: {
    logo: 'text-gray-800 font-normal',
    navItem: 'px-4 py-2 text-gray-700 hover:text-gray-900 text-sm uppercase tracking-wide transition-colors',
    navItemActive: 'text-gray-900 font-semibold',
    dropdown: 'bg-white border-2 border-gray-300 shadow-lg',
    topBarText: 'text-sm text-gray-700',
    searchButton: 'text-gray-700 hover:text-gray-900',
    ctaButton: 'border-2 border-gray-800 text-gray-800 hover:bg-gray-800 hover:text-white px-4 py-2',
    mobileButton: 'text-gray-800'
  },
  
  progressive: {
    logo: 'text-indigo-900 font-bold',
    navItem: 'px-3 py-2 text-gray-700 hover:text-indigo-700 font-medium text-sm transition-all duration-200',
    navItemActive: 'text-indigo-700 font-semibold',
    dropdown: 'bg-white border border-indigo-100 shadow-xl rounded-xl',
    topBarText: 'text-sm text-gray-600',
    searchButton: 'text-indigo-600 hover:text-indigo-700',
    ctaButton: 'bg-indigo-600 text-white hover:bg-indigo-700 px-5 py-2.5 rounded-full shadow-lg',
    mobileButton: 'text-indigo-600'
  },
  
  formal: {
    logo: 'text-gray-900 font-normal tracking-wider',
    navItem: 'px-5 py-2 text-gray-700 hover:text-gray-900 text-sm uppercase letter-spacing-2 transition-colors',
    navItemActive: 'text-gray-900 border-b-2 border-gray-900',
    dropdown: 'bg-white border border-gray-400 shadow-2xl',
    topBarText: 'text-xs uppercase tracking-wider text-gray-600',
    searchButton: 'text-gray-600 hover:text-gray-900',
    ctaButton: 'bg-gray-900 text-white hover:bg-gray-800 px-6 py-2 uppercase text-sm tracking-wider',
    mobileButton: 'text-gray-900'
  }
};

/**
 * Theme variants for different color schemes
 */
export const themeVariants: Record<HeaderCorporateTheme, any> = {
  light: {
    background: 'bg-white',
    text: 'text-gray-900',
    textMuted: 'text-gray-600',
    border: 'border-gray-200',
    hover: 'hover:bg-gray-50',
    megaMenuBg: 'bg-white',
    topBarBg: 'bg-gray-50'
  },
  
  dark: {
    background: 'bg-gray-900',
    text: 'text-white',
    textMuted: 'text-gray-300',
    border: 'border-gray-700',
    hover: 'hover:bg-gray-800',
    megaMenuBg: 'bg-gray-800',
    topBarBg: 'bg-gray-950'
  },
  
  blue: {
    background: 'bg-white',
    text: 'text-gray-900',
    textMuted: 'text-gray-600',
    primary: 'text-blue-700',
    primaryHover: 'hover:text-blue-800',
    border: 'border-blue-100',
    hover: 'hover:bg-blue-50',
    megaMenuBg: 'bg-white',
    topBarBg: 'bg-blue-900 text-white'
  },
  
  gray: {
    background: 'bg-gray-50',
    text: 'text-gray-900',
    textMuted: 'text-gray-600',
    border: 'border-gray-300',
    hover: 'hover:bg-gray-100',
    megaMenuBg: 'bg-white',
    topBarBg: 'bg-gray-800 text-white'
  },
  
  custom: {
    background: 'bg-white',
    text: 'text-gray-900',
    textMuted: 'text-gray-600',
    border: 'border-gray-200',
    hover: 'hover:bg-gray-50',
    megaMenuBg: 'bg-white',
    topBarBg: 'bg-gray-100'
  }
};

/**
 * Mega menu styles
 */
export const megaMenuStyles = {
  contained: {
    container: 'absolute top-full left-0 mt-px w-screen max-w-6xl',
    wrapper: 'bg-white border border-gray-200 shadow-2xl p-8',
    grid: 'grid grid-cols-4 gap-8',
    section: 'space-y-4',
    sectionTitle: 'font-semibold text-gray-900 text-sm uppercase tracking-wider mb-3',
    item: 'block py-2 text-sm text-gray-600 hover:text-blue-600 transition-colors',
    featured: 'col-span-1 bg-gray-50 rounded-lg p-6'
  },
  
  full: {
    container: 'absolute top-full left-0 right-0 w-full',
    wrapper: 'bg-white border-y border-gray-200 shadow-xl',
    inner: 'max-w-7xl mx-auto px-4 py-8',
    grid: 'grid grid-cols-5 gap-6',
    section: 'space-y-3',
    sectionTitle: 'font-bold text-gray-900 mb-4 pb-2 border-b border-gray-200',
    item: 'flex items-start py-2 text-sm text-gray-600 hover:text-blue-600 transition-colors',
    featured: 'col-span-2 bg-gradient-to-br from-blue-50 to-indigo-50 rounded-xl p-6'
  }
};

/**
 * Top bar styles
 */
export const topBarStyles = {
  container: 'border-b border-gray-200',
  wrapper: 'max-w-7xl mx-auto px-4 py-2',
  content: 'flex items-center justify-between text-sm',
  left: 'flex items-center space-x-4',
  right: 'flex items-center space-x-4',
  contact: 'flex items-center space-x-3 text-gray-600',
  quickLinks: 'flex items-center space-x-3',
  stockTicker: 'flex items-center space-x-2 font-medium',
  languages: 'relative',
  locations: 'relative'
};

/**
 * Search styles
 */
export const searchStyles = {
  button: 'p-2 hover:bg-gray-100 rounded-lg transition-colors',
  modal: 'fixed inset-0 bg-black/50 z-50 flex items-start justify-center pt-20',
  container: 'bg-white rounded-lg shadow-2xl w-full max-w-2xl mx-4',
  input: 'w-full px-6 py-4 text-lg border-b focus:outline-none',
  results: 'max-h-96 overflow-y-auto p-4',
  advanced: 'p-4 border-t border-gray-200 text-sm text-blue-600 hover:text-blue-700'
};

/**
 * Mobile menu styles
 */
export const mobileMenuStyles = {
  slide: {
    container: 'fixed inset-y-0 right-0 w-80 bg-white shadow-2xl z-50 transform translate-x-full transition-transform duration-300',
    overlay: 'fixed inset-0 bg-black/30 z-40',
    header: 'flex items-center justify-between p-4 border-b',
    content: 'overflow-y-auto h-full pb-20'
  },
  
  accordion: {
    container: 'fixed inset-0 bg-white z-50 overflow-y-auto',
    header: 'flex items-center justify-between p-4 border-b sticky top-0 bg-white',
    content: 'p-4',
    item: 'border-b border-gray-200',
    itemButton: 'w-full py-3 text-left flex items-center justify-between font-medium',
    submenu: 'py-2 pl-4 space-y-2'
  },
  
  fullscreen: {
    container: 'fixed inset-0 bg-white z-50',
    header: 'flex items-center justify-between p-6',
    content: 'flex flex-col items-center justify-center h-full space-y-6',
    nav: 'space-y-4 text-center',
    navItem: 'block text-2xl font-medium'
  }
};

/**
 * Container widths
 */
export const containerWidths = {
  full: 'w-full',
  xl: 'max-w-xl mx-auto',
  '2xl': 'max-w-2xl mx-auto',
  '7xl': 'max-w-7xl mx-auto'
};

/**
 * Button styles
 */
export const buttonStyles = {
  text: 'text-blue-600 hover:text-blue-700 font-medium',
  outline: 'border border-gray-300 text-gray-700 hover:bg-gray-50 px-4 py-2 rounded',
  solid: 'bg-blue-600 text-white hover:bg-blue-700 px-4 py-2 rounded'
};

/**
 * Breadcrumb styles
 */
export const breadcrumbStyles = {
  container: 'bg-gray-50 border-b border-gray-200',
  wrapper: 'max-w-7xl mx-auto px-4 py-2',
  list: 'flex items-center space-x-2 text-sm',
  item: 'text-gray-600 hover:text-gray-900',
  separator: 'text-gray-400',
  current: 'text-gray-900 font-medium'
};

/**
 * Accessibility styles
 */
export const accessibilityStyles = {
  skipLink: 'sr-only focus:not-sr-only focus:absolute focus:top-4 focus:left-4 bg-blue-600 text-white px-4 py-2 rounded z-50',
  highContrast: 'high-contrast',
  fontSize: {
    small: 'text-sm',
    normal: 'text-base',
    large: 'text-lg'
  }
};