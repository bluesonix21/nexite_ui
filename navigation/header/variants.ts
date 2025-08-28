/**
 * @fileoverview Header component variants configuration
 * Professional styling variants for navigation headers and menus
 */

import { 
  HeaderVariants, 
  HeaderVariant, 
  HeaderStyle, 
  HeaderTheme
} from './types';

/**
 * Layout variants for different header presentation styles
 */
export const layoutVariants: Record<HeaderVariant, any> = {
  standard: {
    container: 'w-full bg-background border-b border-border',
    inner: 'max-w-7xl mx-auto px-4 sm:px-6 lg:px-8',
    logo: 'flex items-center',
    nav: 'hidden md:flex items-center space-x-8',
    cta: 'hidden md:flex items-center space-x-4',
    mobile: 'md:hidden flex items-center'
  },
  
  centered: {
    container: 'w-full bg-background border-b border-border',
    inner: 'max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-3 items-center',
    logo: 'flex justify-center',
    nav: 'hidden md:flex items-center justify-start space-x-6',
    cta: 'hidden md:flex items-center justify-end space-x-4',
    mobile: 'md:hidden flex items-center justify-end'
  },
  
  minimal: {
    container: 'w-full bg-transparent',
    inner: 'max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-4',
    logo: 'flex items-center',
    nav: 'hidden md:flex items-center space-x-12 mx-auto',
    cta: 'hidden md:flex items-center space-x-6',
    mobile: 'md:hidden flex items-center'
  },
  
  mega: {
    container: 'w-full bg-background shadow-sm',
    inner: 'max-w-7xl mx-auto px-4 sm:px-6 lg:px-8',
    logo: 'flex items-center',
    nav: 'hidden lg:flex items-center space-x-8',
    cta: 'hidden md:flex items-center space-x-4',
    mobile: 'lg:hidden flex items-center'
  },
  
  sidebar: {
    container: 'fixed inset-y-0 left-0 w-64 bg-background border-r border-border z-50',
    inner: 'flex flex-col h-full',
    logo: 'flex items-center p-6 border-b border-border',
    nav: 'flex-1 overflow-y-auto py-6 px-3',
    cta: 'p-6 border-t border-border',
    mobile: 'lg:hidden p-4 border-b border-border'
  },
  
  split: {
    container: 'w-full bg-background border-b border-border',
    inner: 'max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex justify-between items-center',
    logo: 'flex items-center',
    nav: 'hidden md:flex items-center space-x-8 mx-8 flex-1',
    cta: 'flex items-center space-x-4',
    mobile: 'md:hidden flex items-center'
  },
  
  transparent: {
    container: 'w-full bg-transparent absolute top-0 left-0 right-0 z-50',
    inner: 'max-w-7xl mx-auto px-4 sm:px-6 lg:px-8',
    logo: 'flex items-center',
    nav: 'hidden md:flex items-center space-x-8',
    cta: 'hidden md:flex items-center space-x-4',
    mobile: 'md:hidden flex items-center'
  },
  
  sticky: {
    container: 'sticky top-0 w-full bg-background/95 backdrop-blur-lg border-b border-border/50 z-50',
    inner: 'max-w-7xl mx-auto px-4 sm:px-6 lg:px-8',
    logo: 'flex items-center',
    nav: 'hidden md:flex items-center space-x-8',
    cta: 'hidden md:flex items-center space-x-4',
    mobile: 'md:hidden flex items-center'
  },
  
  compact: {
    container: 'w-full bg-background border-b border-border',
    inner: 'max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-2',
    logo: 'flex items-center',
    nav: 'hidden md:flex items-center space-x-6',
    cta: 'hidden md:flex items-center space-x-3',
    mobile: 'md:hidden flex items-center'
  },
  
  extended: {
    container: 'w-full bg-background border-b border-border',
    inner: 'max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6',
    logo: 'flex items-center',
    nav: 'hidden md:flex items-center space-x-10',
    cta: 'hidden md:flex items-center space-x-6',
    mobile: 'md:hidden flex items-center'
  }
};

/**
 * Style variants for different visual presentations
 */
export const styleVariants: Record<HeaderStyle, any> = {
  modern: {
    container: 'transition-all duration-300',
    logo: 'font-bold text-xl text-foreground hover:text-primary transition-colors',
    nav: 'space-x-8',
    navItem: 'text-muted-foreground hover:text-foreground transition-colors font-medium relative group',
    cta: 'bg-primary text-primary-foreground hover:bg-primary/90 transition-colors rounded-lg px-4 py-2 font-medium',
    mobile: 'p-2 text-muted-foreground hover:text-foreground hover:bg-accent rounded-lg transition-colors',
    border: 'border-border'
  },
  
  classic: {
    container: 'shadow-sm',
    logo: 'font-serif text-2xl text-gray-900 hover:text-blue-600 transition-colors',
    nav: 'space-x-6',
    navItem: 'text-gray-700 hover:text-gray-900 transition-colors font-medium border-b-2 border-transparent hover:border-blue-500',
    cta: 'bg-blue-600 text-white hover:bg-blue-700 transition-colors rounded px-4 py-2 font-semibold',
    mobile: 'p-2 text-gray-600 hover:text-gray-900 hover:bg-gray-100 rounded transition-colors',
    border: 'border-gray-200'
  },
  
  minimal: {
    container: 'border-0',
    logo: 'font-light text-xl text-foreground',
    nav: 'space-x-12',
    navItem: 'text-muted-foreground hover:text-foreground transition-colors font-light tracking-wide',
    cta: 'text-foreground hover:text-primary transition-colors font-light underline-offset-4 hover:underline',
    mobile: 'p-2 text-muted-foreground hover:text-foreground transition-colors',
    border: 'border-transparent'
  },
  
  corporate: {
    container: 'shadow-md bg-white',
    logo: 'font-bold text-xl text-gray-900',
    nav: 'space-x-8',
    navItem: 'text-gray-700 hover:text-gray-900 transition-colors font-medium uppercase text-sm tracking-wider',
    cta: 'bg-gray-900 text-white hover:bg-gray-800 transition-colors rounded px-6 py-2 font-semibold uppercase text-sm tracking-wider',
    mobile: 'p-2 text-gray-600 hover:text-gray-900 hover:bg-gray-50 rounded transition-colors',
    border: 'border-gray-300'
  },
  
  creative: {
    container: 'bg-gradient-to-r from-purple-50 via-white to-blue-50 border-0',
    logo: 'font-black text-xl bg-gradient-to-r from-purple-600 to-blue-600 bg-clip-text text-transparent',
    nav: 'space-x-8',
    navItem: 'text-gray-700 hover:text-purple-600 transition-colors font-semibold relative group',
    cta: 'bg-gradient-to-r from-purple-500 to-blue-500 text-white hover:from-purple-600 hover:to-blue-600 transition-all rounded-full px-6 py-2 font-bold shadow-lg',
    mobile: 'p-2 text-gray-600 hover:text-purple-600 hover:bg-purple-50 rounded-lg transition-colors',
    border: 'border-transparent'
  },
  
  tech: {
    container: 'bg-black/5 backdrop-blur border-gray-200/20',
    logo: 'font-mono text-xl text-foreground font-bold tracking-tighter',
    nav: 'space-x-6',
    navItem: 'text-muted-foreground hover:text-foreground transition-colors font-mono text-sm tracking-wide relative group',
    cta: 'bg-foreground text-background hover:bg-foreground/90 transition-colors rounded px-4 py-2 font-mono text-sm font-bold tracking-wide',
    mobile: 'p-2 text-muted-foreground hover:text-foreground hover:bg-accent/50 rounded transition-colors',
    border: 'border-border/50'
  },
  
  elegant: {
    container: 'bg-white/95 backdrop-blur shadow-sm',
    logo: 'font-serif text-2xl text-gray-900 italic',
    nav: 'space-x-10',
    navItem: 'text-gray-600 hover:text-gray-900 transition-colors font-light tracking-wide relative group',
    cta: 'text-gray-900 hover:text-gray-600 transition-colors font-light border border-gray-300 hover:border-gray-900 rounded px-6 py-2 tracking-wide',
    mobile: 'p-2 text-gray-600 hover:text-gray-900 hover:bg-gray-50 rounded transition-colors',
    border: 'border-gray-100'
  },
  
  bold: {
    container: 'bg-foreground text-background shadow-xl',
    logo: 'font-black text-2xl text-background',
    nav: 'space-x-8',
    navItem: 'text-background/80 hover:text-background transition-colors font-bold uppercase text-sm tracking-widest',
    cta: 'bg-background text-foreground hover:bg-background/90 transition-colors rounded px-6 py-3 font-black uppercase text-sm tracking-widest',
    mobile: 'p-2 text-background/80 hover:text-background hover:bg-background/10 rounded transition-colors',
    border: 'border-background/20'
  }
};

/**
 * Theme variants for different color schemes
 */
export const themeVariants: Record<HeaderTheme, any> = {
  light: {
    container: 'bg-white text-gray-900',
    background: 'bg-white',
    text: 'text-gray-900',
    accent: 'text-blue-600',
    border: 'border-gray-200',
    shadow: 'shadow-sm'
  },
  
  dark: {
    container: 'bg-gray-900 text-white',
    background: 'bg-gray-900',
    text: 'text-white',
    accent: 'text-blue-400',
    border: 'border-gray-700',
    shadow: 'shadow-lg'
  },
  
  primary: {
    container: 'bg-primary text-primary-foreground',
    background: 'bg-primary',
    text: 'text-primary-foreground',
    accent: 'text-primary-foreground/80',
    border: 'border-primary-foreground/20',
    shadow: 'shadow-lg'
  },
  
  neutral: {
    container: 'bg-gray-50 text-gray-900',
    background: 'bg-gray-50',
    text: 'text-gray-900',
    accent: 'text-gray-600',
    border: 'border-gray-300',
    shadow: 'shadow-sm'
  },
  
  gradient: {
    container: 'bg-gradient-to-r from-blue-600 via-purple-600 to-blue-800 text-white',
    background: 'bg-gradient-to-r from-blue-600 via-purple-600 to-blue-800',
    text: 'text-white',
    accent: 'text-blue-100',
    border: 'border-white/20',
    shadow: 'shadow-xl'
  },
  
  glass: {
    container: 'bg-white/10 backdrop-blur-lg text-foreground border-white/20',
    background: 'bg-white/10 backdrop-blur-lg',
    text: 'text-foreground',
    accent: 'text-primary',
    border: 'border-white/20',
    shadow: 'shadow-lg'
  },
  
  bordered: {
    container: 'bg-background text-foreground border-2 border-primary',
    background: 'bg-background',
    text: 'text-foreground',
    accent: 'text-primary',
    border: 'border-primary',
    shadow: 'shadow-none'
  },
  
  shadow: {
    container: 'bg-background text-foreground',
    background: 'bg-background',
    text: 'text-foreground',
    accent: 'text-primary',
    border: 'border-transparent',
    shadow: 'shadow-2xl'
  }
};

/**
 * Spacing variants
 */
export const spacingVariants = {
  tight: {
    x: 'px-4',
    y: 'py-2',
    nav: 'space-x-4',
    cta: 'space-x-2'
  },
  normal: {
    x: 'px-4 sm:px-6 lg:px-8',
    y: 'py-4',
    nav: 'space-x-8',
    cta: 'space-x-4'
  },
  relaxed: {
    x: 'px-6 sm:px-8 lg:px-12',
    y: 'py-6',
    nav: 'space-x-10',
    cta: 'space-x-6'
  },
  loose: {
    x: 'px-8 sm:px-12 lg:px-16',
    y: 'py-8',
    nav: 'space-x-12',
    cta: 'space-x-8'
  }
};

/**
 * Height variants
 */
export const heightVariants = {
  sm: 'h-12',
  md: 'h-16',
  lg: 'h-20',
  xl: 'h-24'
};

/**
 * Logo size variants
 */
export const logoVariants = {
  sm: 'h-6 w-auto',
  md: 'h-8 w-auto',
  lg: 'h-10 w-auto',
  xl: 'h-12 w-auto'
};

/**
 * Mobile menu animation variants
 */
export const mobileMenuVariants = {
  overlay: {
    container: 'fixed inset-0 z-50',
    backdrop: 'fixed inset-0 bg-black/50 transition-opacity',
    menu: 'fixed inset-y-0 right-0 max-w-sm w-full bg-background shadow-xl transform transition-transform translate-x-0'
  },
  
  slide: {
    container: 'fixed inset-0 z-50',
    backdrop: 'fixed inset-0 bg-black/30 transition-opacity',
    menu: 'fixed top-0 right-0 h-full w-80 bg-background shadow-2xl transform transition-transform translate-x-0'
  },
  
  push: {
    container: 'relative z-50',
    backdrop: 'hidden',
    menu: 'w-full bg-background border-t border-border transform transition-all'
  },
  
  drawer: {
    container: 'fixed inset-0 z-50',
    backdrop: 'fixed inset-0 bg-black/40 transition-opacity',
    menu: 'fixed bottom-0 left-0 right-0 bg-background rounded-t-2xl shadow-2xl transform transition-transform translate-y-0'
  }
};

/**
 * Navigation item states
 */
export const navItemStates = {
  default: 'text-muted-foreground hover:text-foreground transition-colors',
  active: 'text-foreground font-semibold',
  disabled: 'text-muted-foreground/50 cursor-not-allowed',
  featured: 'text-primary font-semibold bg-primary/10 px-3 py-1 rounded-full'
};

/**
 * CTA button variants
 */
export const ctaVariants = {
  primary: 'bg-primary text-primary-foreground hover:bg-primary/90 transition-colors',
  secondary: 'bg-secondary text-secondary-foreground hover:bg-secondary/90 transition-colors',
  outline: 'border border-input bg-background hover:bg-accent hover:text-accent-foreground transition-colors',
  ghost: 'hover:bg-accent hover:text-accent-foreground transition-colors'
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