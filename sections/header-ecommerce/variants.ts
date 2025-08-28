/**
 * @fileoverview Header Ecommerce component variants configuration
 * Styling variants for e-commerce platform header with shopping features
 */

import { 
  HeaderEcommerceVariant, 
  HeaderEcommerceStyle, 
  HeaderEcommerceTheme 
} from './types';

/**
 * Layout variants for different header presentations
 */
export const layoutVariants: Record<HeaderEcommerceVariant, any> = {
  default: {
    container: 'w-full',
    topBar: 'border-b border-gray-200',
    mainBar: 'border-b border-gray-200',
    navBar: 'border-b border-gray-200',
    wrapper: 'flex items-center justify-between',
    logo: 'flex-shrink-0',
    search: 'flex-1 max-w-2xl mx-8',
    actions: 'flex items-center space-x-4',
    categories: 'hidden lg:flex items-center space-x-6'
  },
  
  minimal: {
    container: 'w-full',
    mainBar: 'border-b border-gray-100',
    wrapper: 'flex items-center justify-between',
    logo: 'flex-shrink-0',
    search: 'hidden lg:flex flex-1 max-w-xl mx-6',
    actions: 'flex items-center space-x-3',
    categories: 'hidden'
  },
  
  mega: {
    container: 'w-full',
    topBar: 'bg-gray-900 text-white',
    mainBar: 'bg-white border-b border-gray-200',
    navBar: 'bg-gray-50 border-b border-gray-200',
    wrapper: 'flex items-center justify-between',
    logo: 'flex-shrink-0',
    search: 'flex-1 max-w-3xl mx-8',
    actions: 'flex items-center space-x-5',
    categories: 'flex items-center space-x-8'
  },
  
  centered: {
    container: 'w-full',
    topBar: 'border-b border-gray-100',
    mainBar: 'py-6',
    navBar: 'border-b border-gray-200',
    wrapper: 'flex flex-col items-center space-y-4 lg:space-y-0 lg:flex-row lg:justify-between',
    logo: 'order-1 lg:order-none',
    search: 'order-3 lg:order-none w-full lg:w-auto lg:flex-1 max-w-2xl',
    actions: 'order-2 lg:order-none flex items-center space-x-4',
    categories: 'hidden lg:flex items-center justify-center space-x-6'
  },
  
  stacked: {
    container: 'w-full',
    topBar: 'bg-gray-50 text-sm',
    mainBar: 'py-4',
    navBar: 'bg-white border-y border-gray-200',
    wrapper: 'grid grid-cols-3 items-center gap-4',
    logo: 'justify-self-start',
    search: 'justify-self-center w-full max-w-md',
    actions: 'justify-self-end flex items-center space-x-3',
    categories: 'flex items-center space-x-6 py-3'
  }
};

/**
 * Style variants for different visual presentations
 */
export const styleVariants: Record<HeaderEcommerceStyle, any> = {
  modern: {
    container: 'bg-white',
    text: 'text-gray-700',
    searchBg: 'bg-gray-100',
    searchBorder: 'border-transparent focus-within:border-blue-500',
    searchButton: 'bg-blue-600 hover:bg-blue-700 text-white',
    categoryItem: 'text-gray-700 hover:text-blue-600 transition-colors',
    cartIcon: 'text-gray-700 hover:text-blue-600',
    accountIcon: 'text-gray-700 hover:text-blue-600',
    badge: 'bg-red-500 text-white',
    promoBar: 'bg-gradient-to-r from-blue-600 to-purple-600 text-white',
    megaMenu: 'bg-white border border-gray-200 shadow-2xl'
  },
  
  classic: {
    container: 'bg-white',
    text: 'text-gray-800',
    searchBg: 'bg-white border border-gray-300',
    searchBorder: 'focus-within:border-gray-500',
    searchButton: 'bg-gray-800 hover:bg-gray-900 text-white',
    categoryItem: 'text-gray-800 hover:text-gray-900 font-medium',
    cartIcon: 'text-gray-800',
    accountIcon: 'text-gray-800',
    badge: 'bg-red-600 text-white',
    promoBar: 'bg-yellow-400 text-gray-900',
    megaMenu: 'bg-white border-2 border-gray-300 shadow-xl'
  },
  
  luxury: {
    container: 'bg-white',
    text: 'text-gray-900',
    searchBg: 'bg-gray-50 border border-gray-900',
    searchBorder: 'focus-within:border-gold-600',
    searchButton: 'bg-gray-900 hover:bg-black text-white',
    categoryItem: 'text-gray-900 hover:text-gold-600 uppercase tracking-wider text-sm',
    cartIcon: 'text-gray-900',
    accountIcon: 'text-gray-900',
    badge: 'bg-gold-600 text-white',
    promoBar: 'bg-gray-900 text-gold-400',
    megaMenu: 'bg-white border border-gray-900 shadow-2xl'
  },
  
  playful: {
    container: 'bg-white',
    text: 'text-gray-700',
    searchBg: 'bg-purple-50 border-2 border-purple-200',
    searchBorder: 'focus-within:border-purple-500',
    searchButton: 'bg-gradient-to-r from-purple-500 to-pink-500 hover:from-purple-600 hover:to-pink-600 text-white',
    categoryItem: 'text-gray-700 hover:text-purple-600 font-medium',
    cartIcon: 'text-purple-600',
    accountIcon: 'text-purple-600',
    badge: 'bg-pink-500 text-white',
    promoBar: 'bg-gradient-to-r from-purple-400 via-pink-400 to-yellow-400 text-white',
    megaMenu: 'bg-white border-2 border-purple-200 shadow-xl rounded-xl'
  },
  
  minimal: {
    container: 'bg-white',
    text: 'text-gray-600',
    searchBg: 'bg-transparent border-b border-gray-300',
    searchBorder: 'focus-within:border-gray-900',
    searchButton: 'text-gray-600 hover:text-gray-900',
    categoryItem: 'text-gray-600 hover:text-gray-900 text-sm',
    cartIcon: 'text-gray-600 hover:text-gray-900',
    accountIcon: 'text-gray-600 hover:text-gray-900',
    badge: 'bg-gray-900 text-white',
    promoBar: 'bg-gray-100 text-gray-700',
    megaMenu: 'bg-white shadow-lg'
  }
};

/**
 * Theme variants for different color schemes
 */
export const themeVariants: Record<HeaderEcommerceTheme, any> = {
  light: {
    background: 'bg-white',
    text: 'text-gray-900',
    textMuted: 'text-gray-600',
    border: 'border-gray-200',
    hover: 'hover:bg-gray-50',
    menuBg: 'bg-white',
    inputBg: 'bg-gray-50'
  },
  
  dark: {
    background: 'bg-gray-900',
    text: 'text-white',
    textMuted: 'text-gray-300',
    border: 'border-gray-700',
    hover: 'hover:bg-gray-800',
    menuBg: 'bg-gray-800',
    inputBg: 'bg-gray-800'
  },
  
  brand: {
    background: 'bg-white',
    text: 'text-gray-900',
    textMuted: 'text-gray-600',
    primary: 'text-blue-600',
    primaryHover: 'hover:text-blue-700',
    border: 'border-blue-100',
    hover: 'hover:bg-blue-50',
    menuBg: 'bg-white',
    inputBg: 'bg-blue-50'
  },
  
  seasonal: {
    background: 'bg-gradient-to-br from-orange-50 to-red-50',
    text: 'text-gray-900',
    textMuted: 'text-gray-700',
    primary: 'text-orange-600',
    primaryHover: 'hover:text-orange-700',
    border: 'border-orange-200',
    hover: 'hover:bg-orange-100',
    menuBg: 'bg-white',
    inputBg: 'bg-orange-50'
  },
  
  auto: {
    background: 'bg-white dark:bg-gray-900',
    text: 'text-gray-900 dark:text-white',
    textMuted: 'text-gray-600 dark:text-gray-300',
    border: 'border-gray-200 dark:border-gray-700',
    hover: 'hover:bg-gray-50 dark:hover:bg-gray-800',
    menuBg: 'bg-white dark:bg-gray-800',
    inputBg: 'bg-gray-50 dark:bg-gray-800'
  }
};

/**
 * Category menu styles
 */
export const categoryMenuStyles = {
  default: {
    container: 'absolute top-full left-0 mt-px w-screen max-w-screen-xl',
    wrapper: 'bg-white border border-gray-200 shadow-xl p-6',
    grid: 'grid grid-cols-4 gap-6',
    column: 'space-y-4',
    title: 'font-semibold text-gray-900 mb-2',
    item: 'block text-sm text-gray-600 hover:text-blue-600 py-1',
    featured: 'col-span-1 bg-gray-50 rounded-lg p-4',
    image: 'w-full h-32 object-cover rounded mb-2'
  },
  
  mega: {
    container: 'absolute top-full left-0 right-0 mt-0',
    wrapper: 'bg-white border-y border-gray-200 shadow-2xl',
    inner: 'max-w-7xl mx-auto p-8',
    grid: 'grid grid-cols-5 gap-8',
    column: 'space-y-3',
    title: 'font-bold text-gray-900 mb-3 pb-2 border-b border-gray-200',
    item: 'flex items-center text-sm text-gray-600 hover:text-blue-600 py-1.5',
    featured: 'col-span-2 grid grid-cols-2 gap-4',
    product: 'bg-white border border-gray-200 rounded-lg p-3 hover:shadow-lg transition-shadow'
  },
  
  simple: {
    container: 'absolute top-full left-0 mt-2',
    wrapper: 'bg-white border border-gray-200 shadow-lg rounded-lg p-2 min-w-[200px]',
    item: 'block px-4 py-2 text-sm text-gray-700 hover:bg-gray-50 rounded'
  }
};

/**
 * Search bar styles
 */
export const searchBarStyles = {
  default: {
    container: 'relative flex',
    input: 'flex-1 px-4 py-2 text-sm border rounded-l-lg focus:outline-none focus:ring-2 focus:ring-blue-500',
    categorySelect: 'px-3 py-2 text-sm bg-gray-50 border-y border-l',
    button: 'px-6 py-2 text-sm font-medium rounded-r-lg',
    suggestions: 'absolute top-full left-0 right-0 mt-1 bg-white border border-gray-200 shadow-lg rounded-lg z-50'
  },
  
  rounded: {
    container: 'relative flex',
    input: 'flex-1 px-5 py-3 text-sm border-2 rounded-full focus:outline-none focus:ring-2 focus:ring-blue-500',
    button: 'absolute right-1 top-1 bottom-1 px-6 rounded-full',
    suggestions: 'absolute top-full left-0 right-0 mt-2 bg-white border border-gray-200 shadow-xl rounded-2xl z-50'
  },
  
  minimal: {
    container: 'relative',
    input: 'w-full px-3 py-2 text-sm bg-transparent border-b focus:outline-none focus:border-gray-900',
    button: 'absolute right-0 top-0 bottom-0 px-3',
    suggestions: 'absolute top-full left-0 right-0 mt-4 bg-white shadow-lg z-50'
  }
};

/**
 * Cart dropdown styles
 */
export const cartDropdownStyles = {
  container: 'absolute top-full right-0 mt-2 w-96 bg-white border border-gray-200 shadow-xl rounded-lg z-50',
  header: 'p-4 border-b border-gray-200',
  items: 'max-h-80 overflow-y-auto p-4 space-y-3',
  item: 'flex items-start space-x-3 p-2 hover:bg-gray-50 rounded',
  image: 'w-16 h-16 object-cover rounded',
  footer: 'p-4 border-t border-gray-200 space-y-2',
  total: 'flex justify-between text-lg font-semibold',
  buttons: 'grid grid-cols-2 gap-2'
};

/**
 * Account dropdown styles
 */
export const accountDropdownStyles = {
  container: 'absolute top-full right-0 mt-2 w-64 bg-white border border-gray-200 shadow-xl rounded-lg z-50',
  header: 'p-4 border-b border-gray-200',
  menu: 'p-2',
  item: 'flex items-center space-x-3 px-3 py-2 text-sm text-gray-700 hover:bg-gray-50 rounded',
  divider: 'my-2 border-t border-gray-200',
  badge: 'ml-auto px-2 py-0.5 text-xs bg-red-500 text-white rounded-full'
};

/**
 * Promotional bar styles
 */
export const promoBarStyles = {
  sale: 'bg-red-600 text-white',
  shipping: 'bg-green-600 text-white',
  discount: 'bg-purple-600 text-white',
  announcement: 'bg-blue-600 text-white'
};

/**
 * Badge styles
 */
export const badgeStyles = {
  new: 'bg-green-500 text-white',
  sale: 'bg-red-500 text-white',
  limited: 'bg-orange-500 text-white',
  exclusive: 'bg-purple-500 text-white',
  trending: 'bg-pink-500 text-white'
};

/**
 * Mobile menu styles
 */
export const mobileMenuStyles = {
  slide: {
    container: 'fixed inset-y-0 left-0 w-80 bg-white shadow-2xl z-50 transform -translate-x-full transition-transform duration-300',
    overlay: 'fixed inset-0 bg-black/50 z-40',
    header: 'flex items-center justify-between p-4 border-b',
    content: 'overflow-y-auto h-full pb-20'
  },
  
  fullscreen: {
    container: 'fixed inset-0 bg-white z-50 transform translate-y-full transition-transform duration-300',
    header: 'flex items-center justify-between p-4 border-b',
    content: 'overflow-y-auto h-full pb-20 px-4'
  },
  
  accordion: {
    container: 'fixed inset-y-0 right-0 w-full max-w-md bg-white shadow-2xl z-50 transform translate-x-full transition-transform duration-300',
    overlay: 'fixed inset-0 bg-black/50 z-40',
    header: 'flex items-center justify-between p-4 border-b',
    content: 'overflow-y-auto h-full',
    category: 'border-b border-gray-200',
    categoryButton: 'w-full px-4 py-3 text-left flex items-center justify-between hover:bg-gray-50'
  }
};