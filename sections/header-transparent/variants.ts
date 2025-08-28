/**
 * @fileoverview Header Transparent component variants configuration
 * Styling variants for transparent and glassmorphism header
 */

import { 
  HeaderTransparentVariant, 
  HeaderTransparentStyle, 
  HeaderTransparentTheme 
} from './types';

/**
 * Layout variants for different header presentations
 */
export const layoutVariants: Record<HeaderTransparentVariant, any> = {
  default: {
    container: 'flex items-center justify-between',
    logo: 'flex-shrink-0',
    navigation: 'hidden lg:flex items-center space-x-8 mx-auto',
    actions: 'hidden lg:flex items-center space-x-4',
    mobile: 'lg:hidden'
  },
  
  hero: {
    container: 'flex items-center justify-between',
    logo: 'flex-shrink-0 z-10',
    navigation: 'hidden lg:flex items-center space-x-10 flex-1 justify-center',
    actions: 'hidden lg:flex items-center space-x-6',
    mobile: 'lg:hidden'
  },
  
  video: {
    container: 'flex items-center justify-between relative z-10',
    logo: 'flex-shrink-0',
    navigation: 'hidden lg:flex items-center space-x-8 mx-auto',
    actions: 'hidden lg:flex items-center space-x-4',
    mobile: 'lg:hidden'
  },
  
  parallax: {
    container: 'flex items-center justify-between',
    logo: 'flex-shrink-0',
    navigation: 'hidden lg:flex items-center space-x-12 mx-auto',
    actions: 'hidden lg:flex items-center space-x-6',
    mobile: 'lg:hidden'
  },
  
  fullscreen: {
    container: 'flex flex-col lg:flex-row items-center justify-between h-full',
    logo: 'mb-8 lg:mb-0',
    navigation: 'hidden lg:flex flex-col lg:flex-row items-center space-y-4 lg:space-y-0 lg:space-x-8',
    actions: 'hidden lg:flex items-center space-x-4 mt-8 lg:mt-0',
    mobile: 'lg:hidden'
  }
};

/**
 * Style variants for different glass effects
 */
export const styleVariants: Record<HeaderTransparentStyle, any> = {
  glass: {
    background: 'bg-white/10 backdrop-blur-md',
    border: 'border border-white/20',
    navItem: 'text-white/90 hover:text-white transition-colors duration-300',
    navItemActive: 'text-white font-medium',
    ctaButton: 'bg-white/20 backdrop-blur-md text-white border border-white/30 hover:bg-white/30 transition-all duration-300',
    logo: 'text-white drop-shadow-lg'
  },
  
  frosted: {
    background: 'bg-white/5 backdrop-blur-xl backdrop-saturate-150',
    border: 'border border-white/10',
    navItem: 'text-white/80 hover:text-white transition-all duration-300',
    navItemActive: 'text-white drop-shadow-lg',
    ctaButton: 'bg-white/15 backdrop-blur-lg text-white hover:bg-white/25 transition-all duration-300 shadow-lg',
    logo: 'text-white drop-shadow-2xl'
  },
  
  crystal: {
    background: 'bg-gradient-to-r from-white/5 to-white/10 backdrop-blur-sm',
    border: 'border border-white/30',
    navItem: 'text-white hover:text-white/90 transition-colors duration-200',
    navItemActive: 'text-white font-semibold',
    ctaButton: 'bg-gradient-to-r from-white/20 to-white/30 text-white hover:from-white/30 hover:to-white/40 transition-all duration-300',
    logo: 'text-white'
  },
  
  blur: {
    background: 'backdrop-blur-lg',
    border: '',
    navItem: 'text-white/70 hover:text-white transition-colors duration-300',
    navItemActive: 'text-white',
    ctaButton: 'text-white border border-white/50 hover:bg-white/10 transition-all duration-300',
    logo: 'text-white'
  },
  
  clear: {
    background: 'bg-transparent',
    border: '',
    navItem: 'text-white/90 hover:text-white transition-opacity duration-300',
    navItemActive: 'text-white',
    ctaButton: 'bg-white text-gray-900 hover:bg-gray-100 transition-colors duration-300',
    logo: 'text-white'
  }
};

/**
 * Theme variants for different text colors
 */
export const themeVariants: Record<HeaderTransparentTheme, any> = {
  auto: {
    text: 'text-white dark:text-white',
    textMuted: 'text-white/70 dark:text-white/70',
    accent: 'text-white dark:text-white'
  },
  
  light: {
    text: 'text-white',
    textMuted: 'text-white/70',
    accent: 'text-white'
  },
  
  dark: {
    text: 'text-gray-900',
    textMuted: 'text-gray-700',
    accent: 'text-gray-900'
  },
  
  adaptive: {
    text: 'text-white mix-blend-difference',
    textMuted: 'text-white/80 mix-blend-difference',
    accent: 'text-white mix-blend-difference'
  },
  
  custom: {
    text: 'text-white',
    textMuted: 'text-white/60',
    accent: 'text-blue-300'
  }
};

/**
 * Glass blur intensities
 */
export const blurIntensities = {
  light: 'backdrop-blur-sm',
  medium: 'backdrop-blur-md',
  heavy: 'backdrop-blur-lg',
  ultra: 'backdrop-blur-3xl'
};

/**
 * Typography styles
 */
export const typographyStyles = {
  font: {
    sans: 'font-sans',
    serif: 'font-serif',
    modern: 'font-modern',
    elegant: 'font-elegant'
  },
  size: {
    small: 'text-sm',
    medium: 'text-base',
    large: 'text-lg'
  },
  weight: {
    light: 'font-light',
    normal: 'font-normal',
    medium: 'font-medium',
    bold: 'font-bold'
  },
  letterSpacing: {
    normal: 'tracking-normal',
    wide: 'tracking-wide',
    wider: 'tracking-wider'
  }
};

/**
 * CTA button styles
 */
export const ctaStyles = {
  glass: 'bg-white/20 backdrop-blur-md text-white border border-white/30 px-6 py-2.5 hover:bg-white/30 transition-all duration-300',
  outline: 'border border-white text-white px-6 py-2.5 hover:bg-white hover:text-gray-900 transition-all duration-300',
  glow: 'bg-white/20 text-white px-6 py-2.5 shadow-[0_0_20px_rgba(255,255,255,0.3)] hover:shadow-[0_0_30px_rgba(255,255,255,0.5)] transition-all duration-300',
  solid: 'bg-white text-gray-900 px-6 py-2.5 hover:bg-gray-100 transition-colors duration-300',
  gradient: 'bg-gradient-to-r from-white/20 to-white/10 text-white px-6 py-2.5 hover:from-white/30 hover:to-white/20 transition-all duration-300'
};

/**
 * Hover effects
 */
export const hoverEffects = {
  glow: 'hover:drop-shadow-[0_0_10px_rgba(255,255,255,0.5)] transition-all duration-300',
  blur: 'hover:backdrop-blur-xl transition-all duration-300',
  fade: 'hover:opacity-80 transition-opacity duration-300',
  underline: 'hover:underline underline-offset-4 decoration-1'
};

/**
 * Padding styles
 */
export const paddingStyles = {
  tight: 'py-3',
  normal: 'py-5',
  spacious: 'py-8'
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
 * Mobile menu styles
 */
export const mobileMenuStyles = {
  slide: {
    container: 'fixed inset-y-0 right-0 w-80 bg-black/90 backdrop-blur-xl shadow-2xl z-50 transform translate-x-full transition-transform duration-300',
    content: 'h-full p-8 space-y-6',
    navItem: 'block text-white/90 hover:text-white py-3 transition-colors'
  },
  fullscreen: {
    container: 'fixed inset-0 bg-black/95 backdrop-blur-2xl z-50 transform scale-0 transition-transform duration-500 origin-center',
    content: 'flex flex-col items-center justify-center h-full space-y-8',
    navItem: 'text-4xl text-white/90 hover:text-white transition-all duration-300'
  },
  overlay: {
    container: 'fixed inset-0 bg-white/10 backdrop-blur-2xl z-50 opacity-0 pointer-events-none transition-opacity duration-500',
    content: 'flex flex-col items-center justify-center h-full space-y-6',
    navItem: 'text-2xl text-white hover:text-white/80 transition-colors duration-300'
  }
};

/**
 * Scroll styles
 */
export const scrollStyles = {
  default: {
    scrolled: 'bg-white/95 backdrop-blur-lg shadow-lg',
    text: 'text-gray-900',
    border: 'border-b border-gray-200'
  },
  dark: {
    scrolled: 'bg-gray-900/95 backdrop-blur-lg shadow-lg',
    text: 'text-white',
    border: 'border-b border-gray-800'
  },
  glass: {
    scrolled: 'bg-white/20 backdrop-blur-xl shadow-lg',
    text: 'text-white',
    border: 'border-b border-white/20'
  }
};

/**
 * Animation styles
 */
export const animationStyles = {
  fade: 'animate-fade-in',
  slide: 'animate-slide-down',
  blur: 'animate-blur-in',
  scale: 'animate-scale-in'
};

/**
 * Effect styles
 */
export const effectStyles = {
  parallax: 'transform-gpu',
  fadeIn: 'opacity-0 animate-fade-in',
  floatingNav: 'hover:-translate-y-1 transition-transform duration-300',
  glowOnHover: 'hover:drop-shadow-[0_0_20px_rgba(255,255,255,0.5)]',
  magneticButtons: 'magnetic-button'
};

/**
 * Overlay styles
 */
export const overlayStyles = {
  solid: 'bg-black/20',
  gradient: 'bg-gradient-to-b from-black/50 to-transparent',
  radial: 'bg-radial-gradient from-black/30 to-transparent',
  mesh: 'bg-mesh-gradient'
};

/**
 * Background patterns
 */
export const backgroundPatterns = {
  dots: 'bg-dot-pattern',
  grid: 'bg-grid-pattern',
  lines: 'bg-line-pattern',
  mesh: 'bg-mesh-pattern'
};

/**
 * Search styles
 */
export const searchStyles = {
  glass: 'bg-white/10 backdrop-blur-md text-white placeholder-white/50 border border-white/20 px-4 py-2 rounded-lg focus:outline-none focus:bg-white/20 transition-all',
  clear: 'bg-transparent text-white placeholder-white/50 border-b border-white/30 px-0 py-2 focus:outline-none focus:border-white transition-colors'
};

/**
 * Social link styles
 */
export const socialStyles = {
  default: 'text-white/70 hover:text-white transition-colors duration-300',
  glow: 'text-white/70 hover:text-white hover:drop-shadow-[0_0_10px_currentColor] transition-all duration-300',
  glass: 'bg-white/10 text-white p-2 rounded-lg hover:bg-white/20 transition-all duration-300'
};

/**
 * Logo adaptive styles
 */
export const logoAdaptiveStyles = {
  light: 'text-white drop-shadow-lg',
  dark: 'text-gray-900 drop-shadow-sm',
  auto: 'text-white dark:text-gray-900',
  adaptive: 'mix-blend-difference'
};