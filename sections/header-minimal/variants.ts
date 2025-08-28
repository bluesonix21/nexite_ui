/**
 * @fileoverview Header Minimal component variants configuration
 * Styling variants for clean minimalist header
 */

import { 
  HeaderMinimalVariant, 
  HeaderMinimalStyle, 
  HeaderMinimalTheme 
} from './types';

/**
 * Layout variants for different header presentations
 */
export const layoutVariants: Record<HeaderMinimalVariant, any> = {
  default: {
    container: 'flex items-center justify-between',
    logo: 'flex-shrink-0',
    navigation: 'hidden md:flex items-center justify-center flex-1',
    cta: 'hidden md:block flex-shrink-0',
    mobile: 'md:hidden'
  },
  
  centered: {
    container: 'flex flex-col items-center space-y-4',
    logo: 'order-1',
    navigation: 'order-2 flex items-center',
    cta: 'order-3',
    mobile: 'hidden'
  },
  
  split: {
    container: 'flex items-center justify-between',
    logo: 'flex-shrink-0',
    navigation: 'hidden md:flex items-center space-x-8 ml-auto mr-8',
    cta: 'hidden',
    mobile: 'md:hidden'
  },
  
  inline: {
    container: 'flex items-center space-x-8',
    logo: 'flex-shrink-0',
    navigation: 'hidden md:flex items-center space-x-6',
    cta: 'hidden md:block ml-auto',
    mobile: 'md:hidden ml-auto'
  },
  
  stacked: {
    container: 'space-y-4',
    logo: 'flex justify-center',
    navigation: 'flex items-center justify-center space-x-8 border-t pt-4',
    cta: 'hidden',
    mobile: 'hidden'
  }
};

/**
 * Style variants for different visual presentations
 */
export const styleVariants: Record<HeaderMinimalStyle, any> = {
  clean: {
    logo: 'text-gray-900 font-light',
    navItem: 'text-gray-600 hover:text-gray-900 transition-colors duration-200',
    navItemActive: 'text-gray-900',
    ctaText: 'text-gray-900 hover:opacity-70',
    ctaOutline: 'border border-gray-900 text-gray-900 hover:bg-gray-900 hover:text-white',
    ctaSolid: 'bg-gray-900 text-white hover:bg-gray-800',
    border: 'border-gray-200',
    mobileButton: 'text-gray-900'
  },
  
  modern: {
    logo: 'text-gray-900 font-medium',
    navItem: 'text-gray-500 hover:text-gray-900 transition-all duration-300',
    navItemActive: 'text-gray-900 font-medium',
    ctaText: 'text-gray-900 hover:opacity-60',
    ctaOutline: 'border border-gray-300 text-gray-700 hover:border-gray-900 hover:text-gray-900',
    ctaSolid: 'bg-black text-white hover:bg-gray-900',
    border: 'border-gray-100',
    mobileButton: 'text-gray-700'
  },
  
  classic: {
    logo: 'text-gray-800 font-normal',
    navItem: 'text-gray-600 hover:text-gray-800 transition-colors duration-150',
    navItemActive: 'text-gray-800 border-b-2 border-gray-800',
    ctaText: 'text-gray-800 underline hover:no-underline',
    ctaOutline: 'border-2 border-gray-800 text-gray-800 hover:bg-gray-800 hover:text-white',
    ctaSolid: 'bg-gray-800 text-white hover:bg-gray-700',
    border: 'border-gray-300',
    mobileButton: 'text-gray-800'
  },
  
  bold: {
    logo: 'text-black font-bold',
    navItem: 'text-gray-700 font-medium hover:text-black transition-colors duration-200',
    navItemActive: 'text-black font-bold',
    ctaText: 'text-black font-bold hover:underline',
    ctaOutline: 'border-2 border-black text-black hover:bg-black hover:text-white',
    ctaSolid: 'bg-black text-white hover:bg-gray-900',
    border: 'border-black',
    mobileButton: 'text-black'
  },
  
  elegant: {
    logo: 'text-gray-700 font-light tracking-wider',
    navItem: 'text-gray-500 hover:text-gray-700 transition-all duration-500 text-sm tracking-wide',
    navItemActive: 'text-gray-700',
    ctaText: 'text-gray-700 hover:text-gray-900',
    ctaOutline: 'border border-gray-400 text-gray-600 hover:border-gray-700 hover:text-gray-700',
    ctaSolid: 'bg-gray-700 text-white hover:bg-gray-600',
    border: 'border-gray-200',
    mobileButton: 'text-gray-600'
  }
};

/**
 * Theme variants for different color schemes
 */
export const themeVariants: Record<HeaderMinimalTheme, any> = {
  light: {
    background: 'bg-white',
    text: 'text-gray-900',
    textMuted: 'text-gray-600',
    border: 'border-gray-200'
  },
  
  dark: {
    background: 'bg-gray-900',
    text: 'text-white',
    textMuted: 'text-gray-300',
    border: 'border-gray-700'
  },
  
  transparent: {
    background: 'bg-transparent',
    text: 'text-gray-900',
    textMuted: 'text-gray-700',
    border: 'border-transparent'
  },
  
  monochrome: {
    background: 'bg-white',
    text: 'text-black',
    textMuted: 'text-gray-800',
    border: 'border-black'
  },
  
  auto: {
    background: 'bg-white dark:bg-gray-900',
    text: 'text-gray-900 dark:text-white',
    textMuted: 'text-gray-600 dark:text-gray-300',
    border: 'border-gray-200 dark:border-gray-700'
  }
};

/**
 * Padding configurations
 */
export const paddingStyles = {
  none: 'py-0',
  tight: 'py-3',
  normal: 'py-4',
  loose: 'py-6'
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

/**
 * Typography configurations
 */
export const typographyStyles = {
  weight: {
    light: 'font-light',
    normal: 'font-normal',
    medium: 'font-medium',
    bold: 'font-bold'
  },
  letterSpacing: {
    tight: 'tracking-tight',
    normal: 'tracking-normal',
    wide: 'tracking-wide'
  },
  textTransform: {
    none: '',
    uppercase: 'uppercase',
    lowercase: 'lowercase',
    capitalize: 'capitalize'
  }
};

/**
 * Animation styles
 */
export const animationStyles = {
  hover: {
    none: '',
    underline: 'hover:underline underline-offset-4',
    fade: 'hover:opacity-70',
    scale: 'hover:scale-105'
  },
  transition: {
    instant: '',
    fast: 'transition-all duration-150',
    normal: 'transition-all duration-300',
    slow: 'transition-all duration-500'
  }
};

/**
 * Spacing configurations
 */
export const spacingStyles = {
  navItems: {
    tight: 'space-x-4',
    normal: 'space-x-6',
    loose: 'space-x-8'
  },
  sections: {
    tight: 'space-x-4',
    normal: 'space-x-8',
    loose: 'space-x-12'
  }
};

/**
 * Mobile menu styles
 */
export const mobileMenuStyles = {
  slide: {
    container: 'fixed inset-y-0 right-0 w-64 bg-white shadow-2xl z-50 transform translate-x-full transition-transform duration-300',
    overlay: 'fixed inset-0 bg-black/20 z-40',
    content: 'h-full flex flex-col p-6'
  },
  
  fade: {
    container: 'fixed inset-0 bg-white z-50 opacity-0 pointer-events-none transition-opacity duration-300',
    content: 'h-full flex flex-col items-center justify-center space-y-8'
  },
  
  minimal: {
    container: 'absolute top-full left-0 right-0 bg-white border-b mt-px',
    content: 'p-4 space-y-4'
  }
};

/**
 * Border styles
 */
export const borderStyles = {
  solid: 'border-solid',
  dashed: 'border-dashed',
  dotted: 'border-dotted'
};

/**
 * CTA button styles
 */
export const ctaStyles = {
  size: {
    small: 'px-3 py-1.5 text-xs',
    medium: 'px-4 py-2 text-sm',
    large: 'px-6 py-3 text-base'
  }
};

/**
 * Logo size styles
 */
export const logoSizes = {
  small: 'text-lg',
  medium: 'text-xl',
  large: 'text-2xl'
};

/**
 * Navigation item styles
 */
export const navItemStyles = {
  normal: '',
  underline: 'relative after:absolute after:bottom-0 after:left-0 after:w-0 after:h-px after:bg-current hover:after:w-full after:transition-all',
  dot: 'relative after:absolute after:-bottom-2 after:left-1/2 after:-translate-x-1/2 after:w-1 after:h-1 after:bg-current after:rounded-full after:opacity-0 hover:after:opacity-100 after:transition-opacity'
};