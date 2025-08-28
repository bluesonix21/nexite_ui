/**
 * @fileoverview Header Modern component variants configuration
 * Styling variants for modern, clean header with announcement bar and gradient CTAs
 */

import { 
  HeaderModernVariant, 
  HeaderModernStyle, 
  HeaderModernTheme 
} from './types';

/**
 * Layout variants for different header presentations
 */
export const layoutVariants: Record<HeaderModernVariant, any> = {
  default: {
    container: 'w-full',
    wrapper: 'flex items-center justify-between',
    navigation: 'hidden md:flex items-center space-x-8',
    logo: 'flex items-center',
    actions: 'flex items-center space-x-4',
    mobile: 'md:hidden'
  },
  
  centered: {
    container: 'w-full',
    wrapper: 'flex flex-col items-center space-y-4 md:space-y-0 md:flex-row md:justify-between',
    navigation: 'hidden md:flex items-center justify-center flex-1 space-x-8',
    logo: 'flex items-center',
    actions: 'flex items-center space-x-4',
    mobile: 'md:hidden'
  },
  
  split: {
    container: 'w-full',
    wrapper: 'grid grid-cols-3 items-center',
    navigation: 'hidden md:flex items-center justify-start space-x-6',
    logo: 'flex items-center justify-center',
    actions: 'flex items-center justify-end space-x-4',
    mobile: 'md:hidden'
  },
  
  minimal: {
    container: 'w-full',
    wrapper: 'flex items-center justify-between',
    navigation: 'hidden md:flex items-center space-x-6',
    logo: 'flex items-center',
    actions: 'flex items-center space-x-3',
    mobile: 'md:hidden'
  },
  
  bold: {
    container: 'w-full',
    wrapper: 'flex items-center justify-between',
    navigation: 'hidden lg:flex items-center space-x-10',
    logo: 'flex items-center',
    actions: 'flex items-center space-x-5',
    mobile: 'lg:hidden'
  }
};

/**
 * Style variants for different visual presentations
 */
export const styleVariants: Record<HeaderModernStyle, any> = {
  clean: {
    container: 'bg-white',
    announcement: 'bg-gradient-to-r from-purple-600 to-blue-600 text-white',
    announcementBadge: 'bg-white/20 text-white',
    header: 'border-b border-gray-100',
    logo: 'text-gray-900 font-bold',
    navItem: 'text-gray-700 hover:text-purple-600 transition-colors duration-200 font-medium',
    navItemActive: 'text-purple-600 font-semibold',
    authLink: 'text-gray-700 hover:text-purple-600 transition-colors duration-200 font-medium',
    ctaButton: 'bg-gradient-to-r from-purple-600 to-blue-600 text-white hover:from-purple-700 hover:to-blue-700 shadow-lg shadow-purple-500/25',
    mobileButton: 'text-gray-700 hover:bg-gray-100'
  },
  
  gradient: {
    container: 'bg-gradient-to-br from-white via-purple-50/30 to-blue-50/30',
    announcement: 'bg-gradient-to-r from-purple-600 via-pink-600 to-blue-600 text-white',
    announcementBadge: 'bg-white/25 text-white',
    header: 'border-b border-purple-100/50',
    logo: 'bg-gradient-to-r from-purple-600 to-blue-600 bg-clip-text text-transparent font-bold',
    navItem: 'text-gray-700 hover:text-purple-600 transition-all duration-200 font-medium',
    navItemActive: 'text-purple-600 font-semibold',
    authLink: 'text-gray-700 hover:text-purple-600 transition-colors duration-200 font-medium',
    ctaButton: 'bg-gradient-to-r from-purple-600 to-blue-600 text-white hover:from-purple-700 hover:to-blue-700 shadow-xl shadow-purple-500/30',
    mobileButton: 'text-gray-700 hover:bg-purple-100/50'
  },
  
  glassmorphism: {
    container: 'bg-white/80 backdrop-blur-xl',
    announcement: 'bg-gradient-to-r from-purple-600/90 to-blue-600/90 text-white backdrop-blur-sm',
    announcementBadge: 'bg-white/30 text-white backdrop-blur-sm',
    header: 'border-b border-white/20',
    logo: 'text-gray-900 font-bold',
    navItem: 'text-gray-700 hover:text-purple-600 transition-colors duration-200 font-medium',
    navItemActive: 'text-purple-600 font-semibold',
    authLink: 'text-gray-700 hover:text-purple-600 transition-colors duration-200 font-medium',
    ctaButton: 'bg-gradient-to-r from-purple-600 to-blue-600 text-white hover:from-purple-700 hover:to-blue-700 shadow-lg shadow-purple-500/25 backdrop-blur-sm',
    mobileButton: 'text-gray-700 hover:bg-white/50'
  },
  
  shadow: {
    container: 'bg-white shadow-sm',
    announcement: 'bg-gradient-to-r from-purple-600 to-blue-600 text-white shadow-md',
    announcementBadge: 'bg-white/20 text-white',
    header: 'shadow-lg',
    logo: 'text-gray-900 font-bold drop-shadow-sm',
    navItem: 'text-gray-700 hover:text-purple-600 transition-colors duration-200 font-medium',
    navItemActive: 'text-purple-600 font-semibold',
    authLink: 'text-gray-700 hover:text-purple-600 transition-colors duration-200 font-medium',
    ctaButton: 'bg-gradient-to-r from-purple-600 to-blue-600 text-white hover:from-purple-700 hover:to-blue-700 shadow-xl shadow-purple-500/40',
    mobileButton: 'text-gray-700 hover:bg-gray-100 hover:shadow-sm'
  },
  
  flat: {
    container: 'bg-white',
    announcement: 'bg-purple-600 text-white',
    announcementBadge: 'bg-purple-700 text-white',
    header: 'border-b-2 border-gray-100',
    logo: 'text-gray-900 font-bold',
    navItem: 'text-gray-600 hover:text-purple-600 transition-colors duration-200 font-medium',
    navItemActive: 'text-purple-600 font-semibold',
    authLink: 'text-gray-600 hover:text-purple-600 transition-colors duration-200 font-medium',
    ctaButton: 'bg-purple-600 text-white hover:bg-purple-700',
    mobileButton: 'text-gray-700 hover:bg-gray-100'
  }
};

/**
 * Theme variants for different color schemes
 */
export const themeVariants: Record<HeaderModernTheme, any> = {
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
  
  auto: {
    background: 'bg-white dark:bg-gray-900',
    text: 'text-gray-900 dark:text-white',
    textMuted: 'text-gray-600 dark:text-gray-300',
    border: 'border-gray-200 dark:border-gray-800',
    hover: 'hover:bg-gray-50 dark:hover:bg-gray-800'
  }
};

/**
 * Animation configurations
 */
export const animationStyles = {
  fadeIn: 'animate-in fade-in duration-300',
  slideDown: 'animate-in slide-in-from-top-2 duration-300',
  slideUp: 'animate-in slide-in-from-bottom-2 duration-300',
  scaleIn: 'animate-in zoom-in-95 duration-200',
  pulse: 'animate-pulse'
};

/**
 * Mobile menu styles
 */
export const mobileMenuStyles = {
  slide: {
    container: 'fixed inset-y-0 right-0 w-80 bg-white shadow-xl z-50 transform transition-transform duration-300',
    overlay: 'fixed inset-0 bg-black/50 z-40',
    content: 'h-full overflow-y-auto p-6'
  },
  dropdown: {
    container: 'absolute top-full left-0 right-0 bg-white border-t border-gray-200 shadow-lg z-50',
    content: 'p-6 space-y-4'
  },
  fullscreen: {
    container: 'fixed inset-0 bg-white z-50',
    content: 'h-full flex flex-col justify-center items-center p-8 space-y-6'
  }
};

/**
 * Button styles
 */
export const buttonStyles = {
  gradient: 'bg-gradient-to-r from-purple-600 to-blue-600 text-white hover:from-purple-700 hover:to-blue-700',
  solid: 'bg-purple-600 text-white hover:bg-purple-700',
  outline: 'border-2 border-purple-600 text-purple-600 hover:bg-purple-600 hover:text-white',
  ghost: 'text-purple-600 hover:bg-purple-50'
};

/**
 * Badge styles
 */
export const badgeStyles = {
  new: 'bg-green-100 text-green-800',
  hot: 'bg-red-100 text-red-800',
  beta: 'bg-blue-100 text-blue-800',
  pro: 'bg-purple-100 text-purple-800'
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
    loose: 'py-6'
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