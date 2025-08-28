/**
 * @fileoverview Header Marketplace component variants configuration
 * Styling variants for marketplace and platform headers
 */

import { 
  HeaderMarketplaceVariant, 
  HeaderMarketplaceStyle 
} from './types';

/**
 * Layout variants for different marketplace presentations
 */
export const layoutVariants: Record<HeaderMarketplaceVariant, any> = {
  ecommerce: {
    container: 'flex flex-col',
    topBar: 'bg-gray-100 py-2 text-sm',
    mainHeader: 'py-4',
    categoryBar: 'bg-gray-900 text-white py-3',
    wrapper: 'flex items-center justify-between',
    logo: 'flex items-center space-x-2',
    search: 'flex-1 max-w-2xl mx-8',
    actions: 'flex items-center space-x-4',
    megaMenu: 'absolute top-full left-0 right-0 bg-white shadow-2xl z-50'
  },
  
  services: {
    container: 'flex flex-col',
    topBar: 'border-b border-gray-200 py-2',
    mainHeader: 'py-4',
    categoryBar: 'border-b border-gray-200 py-3',
    wrapper: 'flex items-center justify-between',
    logo: 'flex items-center',
    search: 'flex-1 max-w-xl mx-6',
    actions: 'flex items-center space-x-6',
    megaMenu: 'absolute top-full left-0 w-full bg-white border-t shadow-xl z-50'
  },
  
  digital: {
    container: 'flex flex-col',
    topBar: 'bg-gradient-to-r from-purple-600 to-blue-600 text-white py-2',
    mainHeader: 'py-5',
    categoryBar: 'hidden',
    wrapper: 'flex items-center justify-between',
    logo: 'font-bold text-2xl',
    search: 'flex-1 max-w-lg mx-8',
    actions: 'flex items-center space-x-4',
    megaMenu: 'hidden'
  },
  
  community: {
    container: 'flex flex-col',
    topBar: 'bg-yellow-50 border-b border-yellow-200 py-2',
    mainHeader: 'py-4',
    categoryBar: 'bg-white border-b border-gray-200 py-3',
    wrapper: 'flex items-center justify-between',
    logo: 'flex items-center space-x-3',
    search: 'flex-1 max-w-md mx-4',
    actions: 'flex items-center space-x-3',
    megaMenu: 'absolute top-full left-0 right-0 bg-white shadow-lg z-50'
  },
  
  enterprise: {
    container: 'flex flex-col',
    topBar: 'bg-blue-900 text-white py-2',
    mainHeader: 'bg-white py-6',
    categoryBar: 'bg-gray-50 border-y border-gray-200 py-3',
    wrapper: 'flex items-center justify-between',
    logo: 'flex items-center space-x-4',
    search: 'flex-1 max-w-2xl mx-8',
    actions: 'flex items-center space-x-6',
    megaMenu: 'absolute top-full left-0 right-0 bg-white shadow-2xl border-t-4 border-blue-600 z-50'
  }
};

/**
 * Style variants for different visual presentations
 */
export const styleVariants: Record<HeaderMarketplaceStyle, any> = {
  modern: {
    background: 'bg-white',
    text: 'text-gray-900',
    muted: 'text-gray-600',
    border: 'border-gray-200',
    hover: 'hover:bg-gray-50',
    accent: 'text-blue-600',
    button: 'bg-blue-600 text-white hover:bg-blue-700',
    badge: 'bg-red-500 text-white',
    searchBg: 'bg-gray-100',
    categoryBg: 'bg-gray-900 text-white'
  },
  
  classic: {
    background: 'bg-white',
    text: 'text-gray-800',
    muted: 'text-gray-500',
    border: 'border-gray-300',
    hover: 'hover:bg-gray-100',
    accent: 'text-green-600',
    button: 'bg-green-600 text-white hover:bg-green-700',
    badge: 'bg-orange-500 text-white',
    searchBg: 'bg-white border border-gray-300',
    categoryBg: 'bg-gray-800 text-white'
  },
  
  minimal: {
    background: 'bg-white',
    text: 'text-gray-900',
    muted: 'text-gray-400',
    border: 'border-gray-100',
    hover: 'hover:text-gray-700',
    accent: 'text-gray-900',
    button: 'bg-gray-900 text-white hover:bg-gray-800',
    badge: 'bg-gray-900 text-white',
    searchBg: 'bg-gray-50',
    categoryBg: 'bg-white border-y border-gray-100'
  },
  
  vibrant: {
    background: 'bg-gradient-to-r from-purple-50 to-pink-50',
    text: 'text-gray-900',
    muted: 'text-gray-700',
    border: 'border-purple-200',
    hover: 'hover:bg-purple-100',
    accent: 'text-purple-600',
    button: 'bg-gradient-to-r from-purple-600 to-pink-600 text-white hover:from-purple-700 hover:to-pink-700',
    badge: 'bg-gradient-to-r from-orange-400 to-pink-400 text-white',
    searchBg: 'bg-white/80 backdrop-blur',
    categoryBg: 'bg-gradient-to-r from-purple-600 to-pink-600 text-white'
  },
  
  professional: {
    background: 'bg-gray-50',
    text: 'text-gray-900',
    muted: 'text-gray-600',
    border: 'border-gray-300',
    hover: 'hover:bg-gray-100',
    accent: 'text-blue-700',
    button: 'bg-blue-700 text-white hover:bg-blue-800',
    badge: 'bg-blue-600 text-white',
    searchBg: 'bg-white border border-gray-300',
    categoryBg: 'bg-blue-900 text-white'
  }
};

/**
 * Category menu styles
 */
export const categoryMenuStyles = {
  container: 'flex items-center space-x-6 overflow-x-auto scrollbar-hide',
  item: 'flex items-center space-x-2 whitespace-nowrap py-2 px-3 rounded-lg transition-colors',
  icon: 'text-lg',
  text: 'text-sm font-medium',
  badge: 'ml-2 px-2 py-0.5 text-xs rounded-full font-semibold',
  dropdown: 'absolute top-full left-0 mt-2 w-64 bg-white rounded-lg shadow-xl border',
  megaMenu: {
    container: 'p-8',
    grid: 'grid grid-cols-4 gap-8',
    column: 'space-y-4',
    heading: 'font-bold text-sm uppercase tracking-wider mb-3',
    link: 'block py-1 text-sm hover:text-blue-600 transition-colors',
    featured: 'bg-gray-50 p-4 rounded-lg',
    image: 'w-full h-48 object-cover rounded-lg mb-3'
  }
};

/**
 * Search bar styles
 */
export const searchStyles = {
  container: 'relative flex items-center',
  categorySelect: 'absolute left-0 pl-4 pr-2 py-2 bg-transparent border-r border-gray-300',
  input: 'w-full pl-36 pr-12 py-3 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500',
  button: 'absolute right-2 px-4 py-2 rounded-md',
  icon: 'w-5 h-5',
  dropdown: 'absolute top-full left-0 right-0 mt-2 bg-white rounded-lg shadow-xl border max-h-96 overflow-y-auto z-50',
  suggestions: {
    container: 'p-4',
    section: 'mb-4 last:mb-0',
    title: 'text-xs font-semibold uppercase tracking-wider text-gray-500 mb-2',
    list: 'space-y-2',
    item: 'flex items-center justify-between py-2 px-3 rounded hover:bg-gray-50 cursor-pointer'
  }
};

/**
 * User menu styles
 */
export const userMenuStyles = {
  trigger: 'flex items-center space-x-2 p-2 rounded-lg hover:bg-gray-50 cursor-pointer',
  avatar: 'w-8 h-8 rounded-full bg-gray-300',
  text: 'text-sm font-medium',
  dropdown: 'absolute top-full right-0 mt-2 w-64 bg-white rounded-lg shadow-xl border',
  header: 'p-4 border-b',
  menu: 'py-2',
  item: 'flex items-center space-x-3 px-4 py-2 hover:bg-gray-50 transition-colors',
  icon: 'w-5 h-5 text-gray-400',
  badge: 'ml-auto px-2 py-0.5 bg-red-500 text-white text-xs rounded-full'
};

/**
 * Cart styles
 */
export const cartStyles = {
  button: 'relative p-2 rounded-lg hover:bg-gray-50 transition-colors',
  icon: 'w-6 h-6',
  badge: 'absolute -top-1 -right-1 bg-red-500 text-white text-xs font-bold rounded-full w-5 h-5 flex items-center justify-center',
  dropdown: 'absolute top-full right-0 mt-2 w-96 bg-white rounded-lg shadow-xl border',
  header: 'p-4 border-b flex items-center justify-between',
  items: 'max-h-80 overflow-y-auto',
  item: 'flex items-center space-x-4 p-4 hover:bg-gray-50',
  image: 'w-16 h-16 object-cover rounded',
  details: 'flex-1',
  name: 'font-medium text-sm',
  price: 'text-sm text-gray-600',
  quantity: 'text-xs text-gray-500',
  footer: 'p-4 border-t',
  total: 'flex items-center justify-between mb-3',
  checkoutBtn: 'w-full py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors'
};

/**
 * Notification styles
 */
export const notificationStyles = {
  button: 'relative p-2 rounded-lg hover:bg-gray-50 transition-colors',
  badge: 'absolute -top-1 -right-1 bg-red-500 text-white text-xs font-bold rounded-full w-5 h-5 flex items-center justify-center',
  dropdown: 'absolute top-full right-0 mt-2 w-96 bg-white rounded-lg shadow-xl border',
  header: 'p-4 border-b flex items-center justify-between',
  list: 'max-h-96 overflow-y-auto',
  item: 'p-4 hover:bg-gray-50 border-b last:border-0',
  unread: 'bg-blue-50',
  icon: {
    order: 'text-blue-600',
    message: 'text-green-600',
    alert: 'text-yellow-600',
    promotion: 'text-purple-600'
  },
  title: 'font-medium text-sm',
  message: 'text-sm text-gray-600 mt-1',
  time: 'text-xs text-gray-400 mt-2'
};

/**
 * Mobile menu styles
 */
export const mobileMenuStyles = {
  slide: {
    container: 'fixed inset-y-0 left-0 w-80 bg-white shadow-2xl z-50 transform -translate-x-full transition-transform',
    overlay: 'fixed inset-0 bg-black/50 z-40',
    content: 'h-full overflow-y-auto'
  },
  
  bottom: {
    container: 'fixed bottom-0 left-0 right-0 bg-white shadow-2xl z-50 transform translate-y-full transition-transform rounded-t-2xl',
    overlay: 'fixed inset-0 bg-black/50 z-40',
    content: 'max-h-[80vh] overflow-y-auto pb-safe'
  },
  
  fullscreen: {
    container: 'fixed inset-0 bg-white z-50 transform scale-0 transition-transform origin-center',
    overlay: 'hidden',
    content: 'h-full overflow-y-auto'
  }
};

/**
 * Promotional banner styles
 */
export const promotionStyles = {
  container: 'relative py-2 px-4 text-center text-sm font-medium',
  text: 'inline-block',
  link: 'underline ml-2 font-semibold',
  dismiss: 'absolute right-4 top-1/2 -translate-y-1/2 text-white/80 hover:text-white'
};

/**
 * Trust badge styles
 */
export const trustBadgeStyles = {
  container: 'flex items-center space-x-4',
  badge: 'flex items-center space-x-1 text-sm',
  icon: 'w-5 h-5',
  text: 'text-xs text-gray-600'
};

/**
 * Seller tools styles
 */
export const sellerToolsStyles = {
  container: 'flex items-center space-x-2',
  button: 'px-4 py-2 border rounded-lg hover:bg-gray-50 transition-colors',
  primary: 'bg-green-600 text-white border-green-600 hover:bg-green-700',
  secondary: 'border-gray-300 text-gray-700',
  stats: 'flex items-center space-x-4 px-4 py-2 bg-gray-50 rounded-lg',
  statItem: 'text-center',
  statValue: 'text-lg font-bold',
  statLabel: 'text-xs text-gray-600'
};

/**
 * Quick links styles
 */
export const quickLinksStyles = {
  container: 'flex items-center space-x-6',
  link: 'flex items-center space-x-2 text-sm hover:text-blue-600 transition-colors',
  icon: 'w-4 h-4',
  text: 'font-medium'
};

/**
 * Featured deals styles
 */
export const featuredDealsStyles = {
  container: 'flex items-center space-x-4 overflow-x-auto scrollbar-hide',
  deal: 'flex items-center space-x-2 px-3 py-1 bg-red-50 rounded-lg whitespace-nowrap',
  discount: 'font-bold text-red-600',
  title: 'text-sm',
  timer: 'text-xs text-gray-600 ml-2'
};

/**
 * Location/Currency/Language selector styles
 */
export const selectorStyles = {
  container: 'relative',
  trigger: 'flex items-center space-x-1 text-sm cursor-pointer hover:text-blue-600',
  icon: 'w-4 h-4',
  dropdown: 'absolute top-full mt-2 w-48 bg-white rounded-lg shadow-xl border z-50',
  list: 'py-2',
  item: 'px-4 py-2 hover:bg-gray-50 cursor-pointer text-sm',
  active: 'bg-blue-50 text-blue-600'
};