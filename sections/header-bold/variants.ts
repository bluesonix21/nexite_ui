/**
 * @fileoverview Header Bold component variants configuration
 * Styling variants for bold and impactful header
 */

import { 
  HeaderBoldVariant, 
  HeaderBoldStyle, 
  HeaderBoldTheme 
} from './types';

/**
 * Layout variants for different header presentations
 */
export const layoutVariants: Record<HeaderBoldVariant, any> = {
  default: {
    container: 'flex items-center justify-between',
    logo: 'flex-shrink-0',
    navigation: 'hidden lg:flex items-center space-x-8 ml-12',
    actions: 'hidden lg:flex items-center space-x-6',
    mobile: 'lg:hidden'
  },
  
  sports: {
    container: 'flex items-center justify-between',
    logo: 'flex-shrink-0 flex items-center space-x-4',
    navigation: 'hidden lg:flex items-center space-x-10 mx-auto',
    actions: 'hidden lg:flex items-center space-x-4',
    mobile: 'lg:hidden'
  },
  
  gaming: {
    container: 'flex items-center justify-between',
    logo: 'flex-shrink-0',
    navigation: 'hidden lg:flex items-center space-x-6 ml-8',
    actions: 'hidden lg:flex items-center space-x-4 ml-auto',
    mobile: 'lg:hidden'
  },
  
  fitness: {
    container: 'flex items-center justify-between',
    logo: 'flex-shrink-0 flex items-center',
    navigation: 'hidden lg:flex items-center space-x-8 flex-1 justify-center',
    actions: 'hidden lg:flex items-center space-x-4',
    mobile: 'lg:hidden'
  },
  
  action: {
    container: 'flex items-center justify-between relative',
    logo: 'flex-shrink-0 z-10',
    navigation: 'hidden lg:flex items-center space-x-12 absolute left-1/2 -translate-x-1/2',
    actions: 'hidden lg:flex items-center space-x-4 z-10',
    mobile: 'lg:hidden z-10'
  }
};

/**
 * Style variants for different visual presentations
 */
export const styleVariants: Record<HeaderBoldStyle, any> = {
  impact: {
    background: 'bg-black',
    logo: 'text-white font-black text-4xl uppercase tracking-tight',
    navItem: 'text-white font-bold text-lg uppercase hover:text-yellow-400 transition-colors duration-200',
    navItemActive: 'text-yellow-400 font-black',
    ctaButton: 'bg-yellow-400 text-black font-black px-8 py-4 text-lg uppercase hover:bg-yellow-300 transform hover:scale-105 transition-all duration-200 shadow-lg',
    border: 'border-yellow-400',
    accent: 'text-yellow-400'
  },
  
  gradient: {
    background: 'bg-gradient-to-r from-purple-600 via-pink-600 to-red-600',
    logo: 'text-white font-black text-3xl drop-shadow-lg',
    navItem: 'text-white font-bold hover:text-yellow-300 transition-all duration-200 drop-shadow',
    navItemActive: 'text-yellow-300 drop-shadow-lg',
    ctaButton: 'bg-white text-purple-600 font-black px-8 py-4 hover:bg-yellow-300 hover:text-black transform hover:scale-110 transition-all duration-200 shadow-xl',
    border: 'border-white/20',
    accent: 'text-yellow-300'
  },
  
  neon: {
    background: 'bg-gray-950',
    logo: 'text-cyan-400 font-black text-3xl uppercase neon-glow animate-pulse',
    navItem: 'text-cyan-300 font-bold uppercase hover:text-white hover:neon-glow transition-all duration-200',
    navItemActive: 'text-white neon-glow',
    ctaButton: 'bg-cyan-400 text-gray-950 font-black px-8 py-4 uppercase neon-box-shadow hover:bg-white transform hover:scale-105 transition-all duration-200',
    border: 'border-cyan-400/50',
    accent: 'text-cyan-400'
  },
  
  solid: {
    background: 'bg-red-600',
    logo: 'text-white font-black text-3xl',
    navItem: 'text-white font-bold hover:text-yellow-300 transition-colors duration-200',
    navItemActive: 'text-yellow-300 font-black',
    ctaButton: 'bg-yellow-400 text-red-600 font-black px-8 py-4 hover:bg-white transform hover:scale-105 transition-all duration-200 shadow-lg',
    border: 'border-red-700',
    accent: 'text-yellow-400'
  },
  
  explosive: {
    background: 'bg-gradient-to-br from-orange-500 via-red-600 to-yellow-500',
    logo: 'text-white font-black text-4xl uppercase transform rotate-[-2deg] drop-shadow-lg',
    navItem: 'text-white font-black uppercase hover:text-black hover:bg-yellow-400 px-2 py-1 transition-all duration-200',
    navItemActive: 'text-black bg-yellow-400 px-2 py-1',
    ctaButton: 'bg-black text-yellow-400 font-black px-10 py-5 text-xl uppercase transform hover:rotate-[2deg] hover:scale-110 transition-all duration-200 shadow-2xl',
    border: 'border-black',
    accent: 'text-black'
  }
};

/**
 * Theme variants for different color schemes
 */
export const themeVariants: Record<HeaderBoldTheme, any> = {
  dark: {
    wrapper: 'bg-gray-900 text-white',
    overlay: 'bg-gray-900/95 backdrop-blur-lg',
    text: 'text-white',
    textMuted: 'text-gray-300',
    accent: 'text-yellow-400'
  },
  
  light: {
    wrapper: 'bg-white text-gray-900',
    overlay: 'bg-white/95 backdrop-blur-lg',
    text: 'text-gray-900',
    textMuted: 'text-gray-600',
    accent: 'text-red-600'
  },
  
  vibrant: {
    wrapper: 'bg-gradient-to-r from-purple-600 to-pink-600 text-white',
    overlay: 'bg-gradient-to-r from-purple-600/95 to-pink-600/95 backdrop-blur-lg',
    text: 'text-white',
    textMuted: 'text-white/80',
    accent: 'text-yellow-300'
  },
  
  contrast: {
    wrapper: 'bg-black text-white',
    overlay: 'bg-black/95 backdrop-blur-lg',
    text: 'text-white',
    textMuted: 'text-gray-400',
    accent: 'text-yellow-400'
  },
  
  custom: {
    wrapper: 'bg-gradient-to-r from-blue-900 to-purple-900 text-white',
    overlay: 'bg-gradient-to-r from-blue-900/95 to-purple-900/95 backdrop-blur-lg',
    text: 'text-white',
    textMuted: 'text-blue-200',
    accent: 'text-cyan-400'
  }
};

/**
 * Typography styles
 */
export const typographyStyles = {
  font: {
    impact: 'font-impact',
    bold: 'font-bold',
    black: 'font-black',
    sport: 'font-sport'
  },
  size: {
    normal: 'text-base',
    large: 'text-lg',
    huge: 'text-xl'
  },
  transform: {
    none: '',
    uppercase: 'uppercase',
    capitalize: 'capitalize'
  },
  weight: {
    bold: 'font-bold',
    black: 'font-black',
    heavy: 'font-black'
  }
};

/**
 * Logo styles
 */
export const logoStyles = {
  text: '',
  badge: 'px-4 py-2 bg-current text-white font-black rounded-lg',
  stamp: 'px-6 py-3 border-4 border-current font-black transform rotate-[-5deg]',
  impact: 'font-black italic transform skew-x-[-10deg]',
  explosive: 'font-black transform rotate-[-3deg] scale-110'
};

/**
 * CTA button styles
 */
export const ctaStyles = {
  impact: 'bg-yellow-400 text-black font-black px-8 py-4 uppercase transform hover:scale-110 transition-all shadow-xl',
  gradient: 'bg-gradient-to-r from-yellow-400 to-orange-500 text-white font-black px-8 py-4 uppercase hover:from-yellow-300 hover:to-orange-400 transition-all shadow-xl',
  neon: 'bg-transparent border-2 border-cyan-400 text-cyan-400 font-black px-8 py-4 uppercase neon-box-shadow hover:bg-cyan-400 hover:text-black transition-all',
  solid: 'bg-red-600 text-white font-black px-8 py-4 uppercase hover:bg-red-700 transition-all shadow-lg',
  explosive: 'bg-gradient-to-br from-red-500 via-orange-500 to-yellow-500 text-white font-black px-10 py-5 uppercase transform hover:scale-125 hover:rotate-[5deg] transition-all shadow-2xl'
};

/**
 * Hover effects
 */
export const hoverEffects = {
  punch: 'hover:transform hover:scale-125 hover:rotate-[-5deg] transition-all duration-200',
  expand: 'hover:transform hover:scale-110 transition-transform duration-200',
  shake: 'hover:animate-shake',
  glow: 'hover:drop-shadow-[0_0_20px_currentColor] transition-all duration-200',
  underline: 'hover:underline decoration-4 underline-offset-8 decoration-current'
};

/**
 * Border styles
 */
export const borderStyles = {
  solid: 'border-b-4 border-current',
  thick: 'border-b-8 border-current',
  gradient: 'border-b-4 border-gradient-to-r from-yellow-400 to-red-600'
};

/**
 * Padding styles
 */
export const paddingStyles = {
  tight: 'py-2',
  normal: 'py-4',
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
 * Promo banner styles
 */
export const promoStyles = {
  gradient: 'bg-gradient-to-r from-red-600 to-orange-600 text-white py-3',
  solid: 'bg-yellow-400 text-black py-3',
  pattern: 'bg-black text-yellow-400 py-3 bg-pattern-diagonal'
};

/**
 * Badge styles
 */
export const badgeStyles = {
  hot: 'bg-red-600 text-white px-2 py-1 text-xs font-black uppercase animate-pulse',
  new: 'bg-green-500 text-white px-2 py-1 text-xs font-black uppercase',
  sale: 'bg-yellow-400 text-black px-2 py-1 text-xs font-black uppercase',
  limited: 'bg-purple-600 text-white px-2 py-1 text-xs font-black uppercase animate-bounce'
};

/**
 * Mobile menu styles
 */
export const mobileMenuStyles = {
  slide: {
    container: 'fixed inset-y-0 right-0 w-80 bg-black shadow-2xl z-50 transform translate-x-full transition-transform duration-300',
    content: 'h-full p-8 space-y-6',
    navItem: 'block text-white font-bold text-lg uppercase py-3 border-b border-gray-800 hover:text-yellow-400 transition-colors'
  },
  fullscreen: {
    container: 'fixed inset-0 bg-gradient-to-br from-red-600 to-orange-600 z-50 transform scale-0 transition-transform duration-500 origin-center',
    content: 'flex flex-col items-center justify-center h-full space-y-8',
    navItem: 'text-5xl text-white font-black uppercase hover:text-yellow-300 transform hover:scale-110 transition-all'
  },
  push: {
    container: 'fixed inset-y-0 left-0 w-full bg-black z-50 transform -translate-x-full transition-transform duration-500',
    content: 'h-full p-12 flex flex-col justify-center space-y-8',
    navItem: 'text-4xl text-white font-black uppercase hover:text-yellow-400 hover:translate-x-4 transition-all'
  }
};

/**
 * Animation styles
 */
export const animationStyles = {
  slam: 'animate-slam',
  bounce: 'animate-bounce',
  shake: 'animate-shake',
  pulse: 'animate-pulse',
  slide: 'animate-slide-in',
  fade: 'animate-fade-in',
  glow: 'animate-glow'
};

/**
 * Effect styles
 */
export const effectStyles = {
  shadow: 'drop-shadow-2xl',
  glow: 'drop-shadow-[0_0_30px_rgba(255,255,0,0.5)]',
  gradient: 'bg-gradient-to-r',
  pattern: 'bg-pattern-bold',
  particles: 'particle-explosion'
};

/**
 * Urgency styles
 */
export const urgencyStyles = {
  stock: 'text-red-600 font-black animate-pulse',
  viewers: 'text-orange-600 font-bold',
  sale: 'text-yellow-400 font-black text-xl animate-bounce'
};

/**
 * Action styles
 */
export const actionStyles = {
  search: {
    bold: 'bg-black text-white placeholder-gray-500 px-4 py-3 font-bold border-2 border-yellow-400 focus:outline-none focus:border-white',
    minimal: 'bg-transparent text-current placeholder-gray-500 px-4 py-2 border-b-2 border-current focus:outline-none'
  },
  cart: {
    bold: 'relative bg-yellow-400 text-black p-3 font-black hover:bg-white transition-colors',
    minimal: 'relative text-current hover:text-yellow-400 transition-colors'
  },
  menu: {
    hamburger: 'space-y-2',
    dots: 'space-y-1',
    bold: 'space-y-3'
  }
};