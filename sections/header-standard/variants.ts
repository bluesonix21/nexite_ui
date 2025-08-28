/**
 * @fileoverview Header component variants configuration
 * Professional styling variants for modern navigation headers with mega menus, responsive design, and rich features
 */

import { 
  HeaderVariants, 
  HeaderVariant, 
  HeaderStyle, 
  HeaderTheme 
} from './types';

/**
 * Layout variants for different header presentations
 */
export const layoutVariants: Record<HeaderVariant, any> = {
  standard: {
    container: 'w-full bg-background border-b border-border',
    wrapper: 'max-w-7xl mx-auto px-4 sm:px-6 lg:px-8',
    navigation: 'flex items-center justify-between h-16',
    logo: 'flex items-center',
    menu: 'hidden md:flex items-center space-x-8',
    mobile: 'md:hidden'
  },
  
  minimal: {
    container: 'w-full bg-transparent',
    wrapper: 'max-w-6xl mx-auto px-4 sm:px-6 lg:px-8',
    navigation: 'flex items-center justify-between h-12 py-4',
    logo: 'flex items-center',
    menu: 'hidden md:flex items-center space-x-6 text-sm',
    mobile: 'md:hidden'
  },
  
  mega: {
    container: 'w-full bg-background border-b border-border shadow-sm',
    wrapper: 'max-w-7xl mx-auto',
    navigation: 'flex items-center justify-between h-20 px-4 sm:px-6 lg:px-8',
    logo: 'flex items-center',
    menu: 'hidden lg:flex items-center space-x-8',
    mobile: 'lg:hidden'
  },
  
  sidebar: {
    container: 'fixed top-0 left-0 h-full w-64 bg-background border-r border-border shadow-lg z-50',
    wrapper: 'h-full flex flex-col',
    navigation: 'p-6',
    logo: 'flex items-center mb-8',
    menu: 'flex flex-col space-y-2',
    mobile: 'block'
  },
  
  centered: {
    container: 'w-full bg-background border-b border-border',
    wrapper: 'max-w-7xl mx-auto px-4 sm:px-6 lg:px-8',
    navigation: 'flex flex-col items-center py-6 space-y-4',
    logo: 'flex items-center',
    menu: 'flex items-center space-x-8',
    mobile: 'hidden md:flex'
  },
  
  split: {
    container: 'w-full bg-background border-b border-border',
    wrapper: 'max-w-7xl mx-auto px-4 sm:px-6 lg:px-8',
    navigation: 'flex items-center justify-between h-16',
    logo: 'flex items-center',
    menu: 'hidden md:flex items-center justify-center flex-1 space-x-8',
    mobile: 'md:hidden'
  },
  
  overlay: {
    container: 'absolute top-0 left-0 w-full z-50 bg-background/95 backdrop-blur-md',
    wrapper: 'max-w-7xl mx-auto px-4 sm:px-6 lg:px-8',
    navigation: 'flex items-center justify-between h-16',
    logo: 'flex items-center',
    menu: 'hidden md:flex items-center space-x-8',
    mobile: 'md:hidden'
  },
  
  floating: {
    container: 'fixed top-4 left-1/2 transform -translate-x-1/2 z-50 bg-background/95 backdrop-blur-md rounded-full border border-border shadow-lg',
    wrapper: 'px-6 py-3',
    navigation: 'flex items-center space-x-8',
    logo: 'flex items-center',
    menu: 'hidden md:flex items-center space-x-6',
    mobile: 'md:hidden'
  },
  
  sticky: {
    container: 'sticky top-0 w-full bg-background/95 backdrop-blur-md border-b border-border z-40 transition-all duration-300',
    wrapper: 'max-w-7xl mx-auto px-4 sm:px-6 lg:px-8',
    navigation: 'flex items-center justify-between h-16',
    logo: 'flex items-center',
    menu: 'hidden md:flex items-center space-x-8',
    mobile: 'md:hidden'
  },
  
  transparent: {
    container: 'absolute top-0 left-0 w-full z-50 bg-transparent',
    wrapper: 'max-w-7xl mx-auto px-4 sm:px-6 lg:px-8',
    navigation: 'flex items-center justify-between h-20',
    logo: 'flex items-center',
    menu: 'hidden md:flex items-center space-x-8',
    mobile: 'md:hidden'
  }
};

/**
 * Style variants for different visual presentations
 */
export const styleVariants: Record<HeaderStyle, any> = {
  modern: {
    container: 'bg-white/95 backdrop-blur-lg border-gray-200/50',
    navigation: 'font-medium',
    logo: 'text-xl font-bold text-gray-900',
    menu: 'text-gray-700 hover:text-gray-900 transition-colors duration-200',
    item: 'px-3 py-2 rounded-lg hover:bg-gray-100 transition-all duration-200',
    button: 'bg-blue-600 text-white px-6 py-2 rounded-lg hover:bg-blue-700 transition-colors duration-200 font-medium',
    mobile: 'bg-white border-t border-gray-200'
  },
  
  classic: {
    container: 'bg-white border-gray-300',
    navigation: 'font-normal',
    logo: 'text-2xl font-serif font-bold text-gray-900',
    menu: 'text-gray-600 hover:text-gray-900 transition-colors duration-300',
    item: 'px-4 py-2 hover:bg-gray-50 transition-colors duration-300',
    button: 'bg-gray-900 text-white px-8 py-3 hover:bg-gray-800 transition-colors duration-300',
    mobile: 'bg-white border-t border-gray-300'
  },
  
  minimal: {
    container: 'bg-transparent',
    navigation: 'font-light',
    logo: 'text-lg font-light text-gray-900',
    menu: 'text-gray-600 hover:text-gray-900 transition-colors duration-200',
    item: 'px-2 py-1 hover:text-gray-900 transition-colors duration-200',
    button: 'text-gray-900 border border-gray-300 px-4 py-2 hover:bg-gray-50 transition-colors duration-200',
    mobile: 'bg-white/95 backdrop-blur-sm'
  },
  
  corporate: {
    container: 'bg-white border-gray-200 shadow-sm',
    navigation: 'font-semibold',
    logo: 'text-xl font-bold text-blue-900',
    menu: 'text-blue-800 hover:text-blue-900 transition-colors duration-200',
    item: 'px-4 py-2 rounded hover:bg-blue-50 transition-all duration-200',
    button: 'bg-blue-600 text-white px-8 py-3 rounded hover:bg-blue-700 transition-colors duration-200 font-semibold',
    mobile: 'bg-white border-t border-gray-200'
  },
  
  creative: {
    container: 'bg-gradient-to-r from-purple-50 via-pink-50 to-orange-50 border-purple-200/50',
    navigation: 'font-medium',
    logo: 'text-xl font-bold bg-gradient-to-r from-purple-600 to-pink-600 bg-clip-text text-transparent',
    menu: 'text-gray-700 hover:text-purple-600 transition-colors duration-200',
    item: 'px-3 py-2 rounded-full hover:bg-white/80 hover:shadow-sm transition-all duration-200',
    button: 'bg-gradient-to-r from-purple-500 to-pink-500 text-white px-6 py-2 rounded-full hover:from-purple-600 hover:to-pink-600 transition-all duration-200 font-medium',
    mobile: 'bg-white/95 backdrop-blur-sm border-t border-purple-200'
  },
  
  tech: {
    container: 'bg-gray-900/95 backdrop-blur-md border-gray-800',
    navigation: 'font-mono font-medium',
    logo: 'text-xl font-mono font-bold text-cyan-400',
    menu: 'text-gray-300 hover:text-cyan-400 transition-colors duration-200',
    item: 'px-3 py-2 rounded hover:bg-gray-800 transition-all duration-200',
    button: 'bg-cyan-500 text-gray-900 px-6 py-2 rounded hover:bg-cyan-400 transition-colors duration-200 font-mono font-medium',
    mobile: 'bg-gray-900 border-t border-gray-800'
  },
  
  elegant: {
    container: 'bg-white/98 backdrop-blur-sm border-stone-200',
    navigation: 'font-light tracking-wide',
    logo: 'text-2xl font-serif font-light text-stone-900',
    menu: 'text-stone-700 hover:text-stone-900 transition-colors duration-300',
    item: 'px-4 py-2 hover:bg-stone-50 transition-all duration-300',
    button: 'bg-stone-900 text-white px-8 py-3 hover:bg-stone-800 transition-colors duration-300 font-light tracking-wide',
    mobile: 'bg-white border-t border-stone-200'
  },
  
  playful: {
    container: 'bg-gradient-to-r from-yellow-100 via-pink-100 to-blue-100 border-colorful/30',
    navigation: 'font-bold',
    logo: 'text-xl font-black text-gray-900',
    menu: 'text-gray-700 hover:text-gray-900 transition-colors duration-200',
    item: 'px-3 py-2 rounded-xl hover:bg-white/70 hover:shadow-sm transition-all duration-200',
    button: 'bg-gradient-to-r from-yellow-400 via-pink-400 to-blue-400 text-white px-6 py-2 rounded-xl hover:shadow-lg transition-all duration-200 font-bold',
    mobile: 'bg-white/95 backdrop-blur-sm border-t border-colorful/30'
  },
  
  industrial: {
    container: 'bg-zinc-900 border-zinc-800',
    navigation: 'font-bold uppercase tracking-wider text-sm',
    logo: 'text-xl font-bold text-orange-500 uppercase tracking-wider',
    menu: 'text-zinc-400 hover:text-orange-500 transition-colors duration-200',
    item: 'px-3 py-2 hover:bg-zinc-800 transition-colors duration-200',
    button: 'bg-orange-500 text-zinc-900 px-6 py-2 hover:bg-orange-400 transition-colors duration-200 font-bold uppercase tracking-wide',
    mobile: 'bg-zinc-900 border-t border-zinc-800'
  },
  
  academic: {
    container: 'bg-blue-50 border-blue-200',
    navigation: 'font-medium',
    logo: 'text-xl font-serif font-bold text-blue-900',
    menu: 'text-blue-800 hover:text-blue-900 transition-colors duration-200',
    item: 'px-4 py-2 rounded hover:bg-blue-100 transition-all duration-200',
    button: 'bg-blue-700 text-white px-8 py-3 rounded hover:bg-blue-800 transition-colors duration-200 font-medium',
    mobile: 'bg-blue-50 border-t border-blue-200'
  }
};

/**
 * Theme variants for different color schemes
 */
export const themeVariants: Record<HeaderTheme, any> = {
  light: {
    container: 'bg-white text-gray-900 border-gray-200',
    background: 'bg-white',
    text: 'text-gray-900',
    accent: 'text-blue-600',
    border: 'border-gray-200',
    hover: 'hover:bg-gray-50'
  },
  
  dark: {
    container: 'bg-gray-900 text-white border-gray-800',
    background: 'bg-gray-900',
    text: 'text-white',
    accent: 'text-blue-400',
    border: 'border-gray-800',
    hover: 'hover:bg-gray-800'
  },
  
  primary: {
    container: 'bg-primary/5 text-foreground border-primary/20',
    background: 'bg-primary/5',
    text: 'text-foreground',
    accent: 'text-primary',
    border: 'border-primary/20',
    hover: 'hover:bg-primary/10'
  },
  
  neutral: {
    container: 'bg-gray-100 text-gray-800 border-gray-300',
    background: 'bg-gray-100',
    text: 'text-gray-800',
    accent: 'text-gray-600',
    border: 'border-gray-300',
    hover: 'hover:bg-gray-200'
  },
  
  transparent: {
    container: 'bg-transparent text-white border-transparent',
    background: 'bg-transparent',
    text: 'text-white',
    accent: 'text-white',
    border: 'border-transparent',
    hover: 'hover:bg-white/10'
  },
  
  gradient: {
    container: 'bg-gradient-to-r from-indigo-500 via-purple-500 to-pink-500 text-white border-transparent',
    background: 'bg-gradient-to-r from-indigo-500 via-purple-500 to-pink-500',
    text: 'text-white',
    accent: 'text-white',
    border: 'border-transparent',
    hover: 'hover:bg-white/10'
  },
  
  glass: {
    container: 'bg-white/20 backdrop-blur-lg text-gray-900 border-white/30',
    background: 'bg-white/20 backdrop-blur-lg',
    text: 'text-gray-900',
    accent: 'text-blue-600',
    border: 'border-white/30',
    hover: 'hover:bg-white/30'
  },
  
  solid: {
    container: 'bg-gray-800 text-white border-gray-700',
    background: 'bg-gray-800',
    text: 'text-white',
    accent: 'text-blue-400',
    border: 'border-gray-700',
    hover: 'hover:bg-gray-700'
  }
};

/**
 * Spacing variants
 */
export const spacingVariants = {
  tight: {
    horizontal: 'px-2 sm:px-4',
    vertical: 'py-2',
    menu: 'space-x-2',
    content: 'space-x-2'
  },
  normal: {
    horizontal: 'px-4 sm:px-6 lg:px-8',
    vertical: 'py-4',
    menu: 'space-x-8',
    content: 'space-x-6'
  },
  relaxed: {
    horizontal: 'px-6 sm:px-8 lg:px-12',
    vertical: 'py-6',
    menu: 'space-x-12',
    content: 'space-x-8'
  },
  loose: {
    horizontal: 'px-8 sm:px-12 lg:px-16',
    vertical: 'py-8',
    menu: 'space-x-16',
    content: 'space-x-12'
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
  slideInLeft: 'animate-in slide-in-from-left-8 duration-300',
  slideInRight: 'animate-in slide-in-from-right-8 duration-300'
};

/**
 * Mobile menu configurations
 */
export const mobileMenuStyles = {
  drawer: {
    container: 'fixed inset-y-0 left-0 w-64 bg-background border-r border-border shadow-xl z-50 transform transition-transform duration-300',
    overlay: 'fixed inset-0 bg-black/50 z-40',
    content: 'h-full overflow-y-auto p-6',
    header: 'flex items-center justify-between mb-8',
    navigation: 'space-y-4'
  },
  dropdown: {
    container: 'absolute top-full left-0 right-0 bg-background border-t border-border shadow-lg z-50',
    content: 'p-6',
    navigation: 'space-y-4'
  },
  fullscreen: {
    container: 'fixed inset-0 bg-background z-50',
    content: 'h-full flex flex-col justify-center items-center p-8',
    header: 'absolute top-8 left-8 right-8 flex items-center justify-between',
    navigation: 'space-y-8 text-center'
  },
  overlay: {
    container: 'fixed inset-0 bg-background/95 backdrop-blur-lg z-50',
    content: 'h-full flex flex-col justify-center items-center p-8',
    header: 'absolute top-8 left-8 right-8 flex items-center justify-between',
    navigation: 'space-y-6 text-center'
  }
};

/**
 * Button variant styles
 */
export const buttonStyles = {
  primary: 'bg-primary text-primary-foreground hover:bg-primary/90 transition-colors duration-200',
  secondary: 'bg-secondary text-secondary-foreground hover:bg-secondary/80 transition-colors duration-200',
  outline: 'border border-border bg-transparent hover:bg-accent hover:text-accent-foreground transition-colors duration-200',
  ghost: 'bg-transparent hover:bg-accent hover:text-accent-foreground transition-colors duration-200',
  link: 'text-primary underline-offset-4 hover:underline'
};

/**
 * Logo size configurations
 */
export const logoSizes = {
  small: 'h-6',
  medium: 'h-8',
  large: 'h-10',
  xlarge: 'h-12'
};

/**
 * Navigation item styles
 */
export const navigationItemStyles = {
  default: 'text-foreground hover:text-accent transition-colors duration-200',
  active: 'text-accent font-medium',
  disabled: 'text-muted-foreground cursor-not-allowed',
  highlighted: 'text-accent font-semibold',
  badge: 'relative inline-flex items-center'
};

/**
 * Mega menu styles
 */
export const megaMenuStyles = {
  container: 'absolute top-full left-0 w-full bg-background border-t border-border shadow-lg z-50',
  wrapper: 'max-w-7xl mx-auto p-8',
  grid: 'grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-8',
  column: 'space-y-4',
  title: 'font-semibold text-foreground mb-4',
  item: 'text-sm text-muted-foreground hover:text-foreground transition-colors duration-200',
  featured: 'bg-accent/10 rounded-lg p-6 space-y-4'
};

/**
 * Complete variants configuration export
 */
export const headerVariants: HeaderVariants = {
  layout: layoutVariants,
  style: styleVariants,
  theme: themeVariants,
  spacing: spacingVariants
};