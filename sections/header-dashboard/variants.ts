/**
 * @fileoverview Header Dashboard component variants configuration
 * Styling variants for admin panel and dashboard header
 */

import { 
  HeaderDashboardVariant, 
  HeaderDashboardStyle, 
  HeaderDashboardTheme 
} from './types';

/**
 * Layout variants for different header presentations
 */
export const layoutVariants: Record<HeaderDashboardVariant, any> = {
  default: {
    container: 'flex items-center justify-between',
    left: 'flex items-center space-x-4',
    center: 'flex-1 flex items-center justify-center px-8',
    right: 'flex items-center space-x-3',
    mobile: 'lg:hidden'
  },
  
  compact: {
    container: 'flex items-center justify-between',
    left: 'flex items-center space-x-2',
    center: 'flex-1 flex items-center justify-center px-4',
    right: 'flex items-center space-x-2',
    mobile: 'lg:hidden'
  },
  
  sidebar: {
    container: 'flex items-center',
    left: 'flex items-center space-x-4 flex-shrink-0',
    center: 'flex-1 flex items-center px-8',
    right: 'flex items-center space-x-3 ml-auto',
    mobile: 'lg:hidden'
  },
  
  minimal: {
    container: 'flex items-center justify-between',
    left: 'flex items-center space-x-6',
    center: 'hidden',
    right: 'flex items-center space-x-4',
    mobile: 'lg:hidden'
  },
  
  enterprise: {
    container: 'flex flex-col',
    topBar: 'flex items-center justify-between py-2 border-b',
    mainBar: 'flex items-center justify-between py-3',
    left: 'flex items-center space-x-4',
    center: 'flex-1 flex items-center justify-center px-8',
    right: 'flex items-center space-x-4',
    mobile: 'lg:hidden'
  }
};

/**
 * Style variants for different visual presentations
 */
export const styleVariants: Record<HeaderDashboardStyle, any> = {
  light: {
    background: 'bg-white',
    text: 'text-gray-900',
    textMuted: 'text-gray-600',
    border: 'border-gray-200',
    hover: 'hover:bg-gray-50',
    active: 'bg-gray-100',
    badge: 'bg-red-500 text-white',
    input: 'bg-gray-50 border-gray-200 text-gray-900 placeholder-gray-400'
  },
  
  dark: {
    background: 'bg-gray-900',
    text: 'text-white',
    textMuted: 'text-gray-400',
    border: 'border-gray-700',
    hover: 'hover:bg-gray-800',
    active: 'bg-gray-800',
    badge: 'bg-red-600 text-white',
    input: 'bg-gray-800 border-gray-700 text-white placeholder-gray-500'
  },
  
  colored: {
    background: 'bg-gradient-to-r from-blue-600 to-blue-700',
    text: 'text-white',
    textMuted: 'text-blue-100',
    border: 'border-blue-500',
    hover: 'hover:bg-white/10',
    active: 'bg-white/20',
    badge: 'bg-red-500 text-white',
    input: 'bg-white/10 border-white/20 text-white placeholder-white/60'
  },
  
  glass: {
    background: 'bg-white/10 backdrop-blur-lg',
    text: 'text-gray-900',
    textMuted: 'text-gray-600',
    border: 'border-white/20',
    hover: 'hover:bg-white/20',
    active: 'bg-white/30',
    badge: 'bg-red-500 text-white',
    input: 'bg-white/20 border-white/30 text-gray-900 placeholder-gray-500'
  },
  
  flat: {
    background: 'bg-gray-50',
    text: 'text-gray-900',
    textMuted: 'text-gray-600',
    border: 'border-transparent',
    hover: 'hover:bg-gray-100',
    active: 'bg-gray-200',
    badge: 'bg-blue-600 text-white',
    input: 'bg-white border-gray-300 text-gray-900 placeholder-gray-400'
  }
};

/**
 * Theme color schemes
 */
export const themeColors: Record<HeaderDashboardTheme, any> = {
  default: {
    primary: 'blue',
    accent: 'bg-blue-600 text-white hover:bg-blue-700',
    icon: 'text-gray-600',
    success: 'text-green-600',
    warning: 'text-yellow-600',
    error: 'text-red-600'
  },
  
  blue: {
    primary: 'blue',
    accent: 'bg-blue-600 text-white hover:bg-blue-700',
    icon: 'text-blue-600',
    success: 'text-green-600',
    warning: 'text-yellow-600',
    error: 'text-red-600'
  },
  
  green: {
    primary: 'green',
    accent: 'bg-green-600 text-white hover:bg-green-700',
    icon: 'text-green-600',
    success: 'text-green-600',
    warning: 'text-yellow-600',
    error: 'text-red-600'
  },
  
  purple: {
    primary: 'purple',
    accent: 'bg-purple-600 text-white hover:bg-purple-700',
    icon: 'text-purple-600',
    success: 'text-green-600',
    warning: 'text-yellow-600',
    error: 'text-red-600'
  },
  
  custom: {
    primary: 'indigo',
    accent: 'bg-indigo-600 text-white hover:bg-indigo-700',
    icon: 'text-indigo-600',
    success: 'text-emerald-600',
    warning: 'text-amber-600',
    error: 'text-rose-600'
  }
};

/**
 * Sidebar toggle styles
 */
export const sidebarToggleStyles = {
  default: 'p-2 rounded-lg hover:bg-gray-100 transition-colors',
  compact: 'p-1 rounded hover:bg-gray-100 transition-colors',
  colored: 'p-2 rounded-lg hover:bg-white/10 transition-colors'
};

/**
 * User menu styles
 */
export const userMenuStyles = {
  container: 'relative group',
  trigger: 'flex items-center space-x-3 p-2 rounded-lg hover:bg-gray-50 transition-colors cursor-pointer',
  avatar: 'w-8 h-8 rounded-full',
  status: {
    online: 'bg-green-500',
    away: 'bg-yellow-500',
    busy: 'bg-red-500',
    offline: 'bg-gray-400'
  },
  dropdown: 'absolute top-full right-0 mt-2 w-64 bg-white rounded-lg shadow-xl border border-gray-200 opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all',
  menuItem: 'block px-4 py-2 hover:bg-gray-50 transition-colors'
};

/**
 * Notification styles
 */
export const notificationStyles = {
  button: 'relative p-2 rounded-lg hover:bg-gray-50 transition-colors',
  badge: 'absolute -top-1 -right-1 bg-red-500 text-white text-xs font-bold rounded-full w-5 h-5 flex items-center justify-center',
  dropdown: 'absolute top-full right-0 mt-2 w-96 bg-white rounded-lg shadow-xl border border-gray-200',
  header: 'px-4 py-3 border-b border-gray-200 flex items-center justify-between',
  item: 'px-4 py-3 hover:bg-gray-50 transition-colors border-b border-gray-100 last:border-0',
  unread: 'bg-blue-50',
  type: {
    info: 'text-blue-600',
    success: 'text-green-600',
    warning: 'text-yellow-600',
    error: 'text-red-600'
  }
};

/**
 * Search styles
 */
export const searchStyles = {
  container: 'relative flex-1 max-w-md',
  input: 'w-full px-4 py-2 pl-10 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 transition-all',
  icon: 'absolute left-3 top-1/2 -translate-y-1/2 text-gray-400',
  shortcut: 'absolute right-3 top-1/2 -translate-y-1/2 text-xs text-gray-400',
  dropdown: 'absolute top-full left-0 right-0 mt-2 bg-white rounded-lg shadow-xl border border-gray-200 max-h-96 overflow-y-auto'
};

/**
 * Quick action styles
 */
export const quickActionStyles = {
  button: 'relative p-2 rounded-lg transition-all hover:bg-gray-50',
  icon: 'text-xl',
  badge: 'absolute -top-1 -right-1 bg-blue-600 text-white text-xs font-bold rounded-full min-w-[20px] h-5 px-1 flex items-center justify-center',
  tooltip: 'absolute top-full left-1/2 -translate-x-1/2 mt-2 px-2 py-1 bg-gray-900 text-white text-xs rounded whitespace-nowrap'
};

/**
 * Breadcrumb styles
 */
export const breadcrumbStyles = {
  container: 'flex items-center space-x-2 text-sm',
  item: 'flex items-center space-x-1 text-gray-600 hover:text-gray-900 transition-colors',
  active: 'text-gray-900 font-medium',
  separator: 'text-gray-400',
  icon: 'w-4 h-4'
};

/**
 * Page title styles
 */
export const pageTitleStyles = {
  container: 'flex items-center space-x-3',
  icon: 'text-2xl',
  title: 'text-xl font-semibold',
  subtitle: 'text-sm text-gray-600'
};

/**
 * Apps menu styles
 */
export const appsMenuStyles = {
  button: 'p-2 rounded-lg hover:bg-gray-50 transition-colors',
  dropdown: 'absolute top-full right-0 mt-2 w-80 bg-white rounded-lg shadow-xl border border-gray-200 p-4',
  grid: 'grid grid-cols-3 gap-3',
  app: 'flex flex-col items-center justify-center p-3 rounded-lg hover:bg-gray-50 transition-colors cursor-pointer',
  appIcon: 'text-2xl mb-1',
  appName: 'text-xs text-gray-700'
};

/**
 * Messages styles
 */
export const messagesStyles = {
  button: 'relative p-2 rounded-lg hover:bg-gray-50 transition-colors',
  badge: 'absolute -top-1 -right-1 bg-blue-600 text-white text-xs font-bold rounded-full w-5 h-5 flex items-center justify-center',
  dropdown: 'absolute top-full right-0 mt-2 w-96 bg-white rounded-lg shadow-xl border border-gray-200',
  item: 'flex items-start space-x-3 px-4 py-3 hover:bg-gray-50 transition-colors border-b border-gray-100 last:border-0',
  avatar: 'w-10 h-10 rounded-full flex-shrink-0',
  unread: 'font-semibold'
};

/**
 * Tasks styles
 */
export const tasksStyles = {
  button: 'relative p-2 rounded-lg hover:bg-gray-50 transition-colors',
  badge: 'absolute -top-1 -right-1 bg-purple-600 text-white text-xs font-bold rounded-full w-5 h-5 flex items-center justify-center',
  dropdown: 'absolute top-full right-0 mt-2 w-80 bg-white rounded-lg shadow-xl border border-gray-200',
  item: 'px-4 py-3 hover:bg-gray-50 transition-colors border-b border-gray-100 last:border-0',
  priority: {
    low: 'text-gray-500',
    medium: 'text-yellow-600',
    high: 'text-red-600'
  },
  completed: 'line-through text-gray-400'
};

/**
 * Settings menu styles
 */
export const settingsStyles = {
  button: 'p-2 rounded-lg hover:bg-gray-50 transition-colors',
  dropdown: 'absolute top-full right-0 mt-2 w-56 bg-white rounded-lg shadow-xl border border-gray-200',
  item: 'block px-4 py-2 hover:bg-gray-50 transition-colors'
};

/**
 * Mobile menu styles
 */
export const mobileMenuStyles = {
  slide: {
    container: 'fixed inset-y-0 left-0 w-80 bg-white shadow-2xl z-50 transform -translate-x-full transition-transform duration-300',
    content: 'h-full p-6 space-y-4',
    item: 'block py-2 text-gray-700 hover:text-gray-900 transition-colors'
  },
  dropdown: {
    container: 'absolute top-full left-0 right-0 bg-white shadow-xl border-t border-gray-200',
    content: 'p-4 space-y-3',
    item: 'block py-2 text-gray-700 hover:text-gray-900 transition-colors'
  },
  overlay: {
    container: 'fixed inset-0 bg-white z-50 transform scale-0 transition-transform duration-300 origin-top',
    content: 'p-8 space-y-4',
    item: 'block py-3 text-lg text-gray-700 hover:text-gray-900 transition-colors'
  }
};

/**
 * Padding styles
 */
export const paddingStyles = {
  tight: 'py-2',
  normal: 'py-3',
  spacious: 'py-4'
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