/**
 * @fileoverview Header Creative component variants configuration
 * Styling variants for creative agency header with animations
 */

import { 
  HeaderCreativeVariant, 
  HeaderCreativeStyle, 
  HeaderCreativeTheme 
} from './types';

/**
 * Layout variants for different header presentations
 */
export const layoutVariants: Record<HeaderCreativeVariant, any> = {
  default: {
    container: 'flex items-center justify-between',
    logo: 'flex-shrink-0',
    navigation: 'hidden lg:flex items-center space-x-8 mx-auto',
    cta: 'hidden lg:block flex-shrink-0',
    mobile: 'lg:hidden'
  },
  
  playful: {
    container: 'flex items-center justify-between relative',
    logo: 'flex-shrink-0 z-10',
    navigation: 'hidden lg:flex items-center gap-6 absolute left-1/2 -translate-x-1/2',
    cta: 'hidden lg:block flex-shrink-0 z-10',
    mobile: 'lg:hidden z-10'
  },
  
  artistic: {
    container: 'grid grid-cols-3 items-center',
    logo: 'justify-self-start',
    navigation: 'hidden lg:flex items-center justify-center gap-8',
    cta: 'hidden lg:block justify-self-end',
    mobile: 'lg:hidden justify-self-end'
  },
  
  experimental: {
    container: 'flex flex-col lg:flex-row items-center lg:justify-between gap-4',
    logo: 'order-2 lg:order-1',
    navigation: 'hidden lg:flex items-center gap-4 lg:gap-10 order-1 lg:order-2',
    cta: 'hidden lg:block order-3',
    mobile: 'lg:hidden order-3'
  },
  
  minimalist: {
    container: 'flex items-center justify-between',
    logo: 'flex-shrink-0',
    navigation: 'hidden lg:flex items-center gap-12 ml-auto mr-12',
    cta: 'hidden',
    mobile: 'lg:hidden'
  }
};

/**
 * Style variants for different visual presentations
 */
export const styleVariants: Record<HeaderCreativeStyle, any> = {
  vibrant: {
    logo: 'text-transparent bg-clip-text bg-gradient-to-r from-purple-600 to-pink-600 font-black',
    navItem: 'text-gray-700 hover:text-transparent hover:bg-clip-text hover:bg-gradient-to-r hover:from-purple-600 hover:to-pink-600 transition-all duration-300 font-medium',
    navItemActive: 'text-transparent bg-clip-text bg-gradient-to-r from-purple-600 to-pink-600 font-bold',
    ctaButton: 'bg-gradient-to-r from-purple-600 to-pink-600 text-white hover:from-purple-700 hover:to-pink-700 shadow-lg hover:shadow-xl transform hover:scale-105 transition-all duration-300',
    border: 'border-gradient-to-r from-purple-200 to-pink-200',
    mobileButton: 'text-purple-600'
  },
  
  neon: {
    logo: 'text-cyan-400 font-black drop-shadow-[0_0_15px_rgba(34,211,238,0.8)] animate-pulse',
    navItem: 'text-gray-300 hover:text-cyan-400 hover:drop-shadow-[0_0_10px_rgba(34,211,238,0.6)] transition-all duration-300 font-medium',
    navItemActive: 'text-cyan-400 drop-shadow-[0_0_10px_rgba(34,211,238,0.6)]',
    ctaButton: 'border-2 border-cyan-400 text-cyan-400 hover:bg-cyan-400 hover:text-gray-900 shadow-[0_0_20px_rgba(34,211,238,0.4)] hover:shadow-[0_0_30px_rgba(34,211,238,0.6)] transition-all duration-300',
    border: 'border-gray-800 shadow-[0_0_10px_rgba(34,211,238,0.2)]',
    mobileButton: 'text-cyan-400'
  },
  
  pastel: {
    logo: 'text-purple-400 font-bold',
    navItem: 'text-gray-600 hover:text-purple-400 hover:bg-purple-50 px-3 py-1 rounded-full transition-all duration-300',
    navItemActive: 'text-purple-600 bg-purple-100 px-3 py-1 rounded-full',
    ctaButton: 'bg-gradient-to-r from-purple-300 to-pink-300 text-white hover:from-purple-400 hover:to-pink-400 rounded-full shadow-md hover:shadow-lg transition-all duration-300',
    border: 'border-purple-100',
    mobileButton: 'text-purple-400'
  },
  
  monochrome: {
    logo: 'text-black font-black mix-blend-difference',
    navItem: 'text-gray-600 hover:text-black hover:bg-gray-100 px-2 py-1 transition-all duration-300 font-medium',
    navItemActive: 'text-black bg-gray-200 px-2 py-1',
    ctaButton: 'bg-black text-white hover:bg-white hover:text-black border-2 border-black transition-all duration-300',
    border: 'border-black',
    mobileButton: 'text-black'
  },
  
  gradient: {
    logo: 'text-transparent bg-clip-text bg-gradient-to-r from-blue-600 via-purple-600 to-pink-600 font-black animate-gradient',
    navItem: 'text-gray-700 hover:text-transparent hover:bg-clip-text hover:bg-gradient-to-r hover:from-blue-600 hover:to-purple-600 transition-all duration-500 font-medium',
    navItemActive: 'text-transparent bg-clip-text bg-gradient-to-r from-blue-600 to-purple-600',
    ctaButton: 'bg-gradient-to-r from-blue-600 via-purple-600 to-pink-600 text-white hover:shadow-2xl transform hover:-translate-y-1 transition-all duration-300 animate-gradient bg-size-200',
    border: 'border-transparent bg-gradient-to-r from-blue-200 via-purple-200 to-pink-200',
    mobileButton: 'text-purple-600'
  }
};

/**
 * Theme variants for different color schemes
 */
export const themeVariants: Record<HeaderCreativeTheme, any> = {
  light: {
    background: 'bg-white',
    text: 'text-gray-900',
    textMuted: 'text-gray-600',
    overlay: 'bg-white/95 backdrop-blur-lg'
  },
  
  dark: {
    background: 'bg-gray-900',
    text: 'text-white',
    textMuted: 'text-gray-300',
    overlay: 'bg-gray-900/95 backdrop-blur-lg'
  },
  
  colorful: {
    background: 'bg-gradient-to-br from-purple-50 via-pink-50 to-blue-50',
    text: 'text-gray-900',
    textMuted: 'text-gray-700',
    overlay: 'bg-white/90 backdrop-blur-xl'
  },
  
  dynamic: {
    background: 'bg-white dark:bg-gray-900',
    text: 'text-gray-900 dark:text-white',
    textMuted: 'text-gray-600 dark:text-gray-300',
    overlay: 'bg-white/95 dark:bg-gray-900/95 backdrop-blur-lg'
  },
  
  custom: {
    background: 'bg-gradient-to-r from-indigo-50 to-purple-50',
    text: 'text-gray-900',
    textMuted: 'text-gray-600',
    overlay: 'bg-white/90 backdrop-blur-lg'
  }
};

/**
 * Animation styles
 */
export const animationStyles = {
  logo: {
    bounce: 'animate-bounce',
    rotate: 'animate-spin-slow',
    pulse: 'animate-pulse',
    morph: 'animate-morph',
    glitch: 'animate-glitch'
  },
  
  hover: {
    underline: 'hover:underline underline-offset-8 decoration-wavy decoration-2',
    background: 'hover:bg-gradient-to-r hover:from-purple-100 hover:to-pink-100',
    scale: 'hover:scale-110 transform transition-transform',
    rotate: 'hover:rotate-3 transform transition-transform',
    shake: 'hover:animate-shake'
  },
  
  cta: {
    pulse: 'animate-pulse',
    glow: 'animate-glow',
    bounce: 'animate-bounce',
    shake: 'animate-shake',
    morph: 'animate-morph'
  },
  
  background: {
    gradient: 'animate-gradient-x',
    particles: 'particles-bg',
    waves: 'waves-bg',
    geometric: 'geometric-bg',
    blob: 'blob-bg'
  },
  
  text: {
    typewriter: 'animate-typewriter',
    scramble: 'animate-scramble',
    fade: 'animate-fade-in',
    slide: 'animate-slide-up',
    glitch: 'animate-text-glitch'
  }
};

/**
 * Typography styles
 */
export const typographyStyles = {
  font: {
    playful: 'font-comic',
    modern: 'font-sans',
    artistic: 'font-display',
    bold: 'font-black',
    handwritten: 'font-handwritten'
  },
  
  size: {
    small: 'text-sm',
    medium: 'text-base',
    large: 'text-lg',
    huge: 'text-2xl'
  },
  
  weight: {
    light: 'font-light',
    normal: 'font-normal',
    bold: 'font-bold',
    black: 'font-black'
  },
  
  transform: {
    none: '',
    uppercase: 'uppercase',
    lowercase: 'lowercase',
    capitalize: 'capitalize'
  }
};

/**
 * Mobile menu styles
 */
export const mobileMenuStyles = {
  fullscreen: {
    container: 'fixed inset-0 bg-gradient-to-br from-purple-600 to-pink-600 z-50 transform scale-0 transition-transform duration-500 origin-top-right',
    content: 'flex flex-col items-center justify-center h-full space-y-8',
    navItem: 'text-4xl text-white font-bold hover:scale-110 transform transition-transform'
  },
  
  slide: {
    container: 'fixed inset-y-0 right-0 w-80 bg-white shadow-2xl z-50 transform translate-x-full transition-transform duration-300',
    content: 'h-full p-8 space-y-6',
    navItem: 'block text-lg font-medium text-gray-700 hover:text-purple-600'
  },
  
  circular: {
    container: 'fixed top-4 right-4 w-64 h-64 bg-gradient-to-br from-purple-500 to-pink-500 rounded-full z-50 transform scale-0 transition-transform duration-500',
    content: 'flex flex-col items-center justify-center h-full space-y-4',
    navItem: 'text-white font-medium hover:scale-110 transform transition-transform'
  },
  
  creative: {
    container: 'fixed inset-0 bg-black/95 z-50 opacity-0 pointer-events-none transition-opacity duration-500',
    content: 'flex flex-col items-center justify-center h-full space-y-12',
    navItem: 'text-5xl text-transparent bg-clip-text bg-gradient-to-r from-purple-400 to-pink-400 font-black hover:from-purple-300 hover:to-pink-300 transition-all'
  }
};

/**
 * CTA button styles
 */
export const ctaStyles = {
  gradient: 'bg-gradient-to-r from-purple-600 to-pink-600 text-white px-6 py-3 rounded-full',
  neon: 'border-2 border-cyan-400 text-cyan-400 px-6 py-3 shadow-neon',
  glass: 'bg-white/10 backdrop-blur-md border border-white/20 text-white px-6 py-3 rounded-lg',
  solid: 'bg-purple-600 text-white px-6 py-3 rounded-lg',
  outline: 'border-2 border-purple-600 text-purple-600 px-6 py-3 rounded-lg'
};

/**
 * Border styles
 */
export const borderStyles = {
  solid: 'border-b border-gray-200',
  dashed: 'border-b-2 border-dashed border-gray-300',
  animated: 'border-b-2 border-gradient-animate',
  gradient: 'border-b-2 border-transparent bg-gradient-to-r from-purple-200 to-pink-200'
};

/**
 * Padding styles
 */
export const paddingStyles = {
  tight: 'py-2',
  normal: 'py-4',
  loose: 'py-6'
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
 * Fun element styles
 */
export const funElementStyles = {
  emojiRain: 'emoji-rain',
  confetti: 'confetti-container',
  particleBg: 'particle-background',
  cursorTrail: 'cursor-trail',
  magneticHover: 'magnetic-hover'
};

/**
 * Color animations
 */
export const colorAnimations = {
  rainbow: 'animate-rainbow',
  gradient: 'animate-gradient',
  pulse: 'animate-color-pulse',
  shift: 'animate-color-shift'
};

/**
 * Badge styles
 */
export const badgeStyles = {
  default: 'px-2 py-0.5 text-xs rounded-full',
  animated: 'px-2 py-0.5 text-xs rounded-full animate-pulse',
  gradient: 'px-2 py-0.5 text-xs rounded-full bg-gradient-to-r from-purple-500 to-pink-500 text-white'
};