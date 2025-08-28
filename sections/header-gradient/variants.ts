/**
 * @fileoverview Header Gradient component variants configuration
 * Styling variants for gradient and color transition header
 */

import { 
  HeaderGradientVariant, 
  HeaderGradientStyle, 
  HeaderGradientTheme 
} from './types';

/**
 * Layout variants for different header presentations
 */
export const layoutVariants: Record<HeaderGradientVariant, any> = {
  default: {
    container: 'flex items-center justify-between',
    logo: 'flex-shrink-0',
    navigation: 'hidden lg:flex items-center space-x-8 mx-auto',
    actions: 'hidden lg:flex items-center space-x-4',
    mobile: 'lg:hidden'
  },
  
  vibrant: {
    container: 'flex items-center justify-between',
    logo: 'flex-shrink-0 z-10',
    navigation: 'hidden lg:flex items-center space-x-10 flex-1 justify-center',
    actions: 'hidden lg:flex items-center space-x-6',
    mobile: 'lg:hidden'
  },
  
  subtle: {
    container: 'flex items-center justify-between',
    logo: 'flex-shrink-0',
    navigation: 'hidden lg:flex items-center space-x-12 mx-auto',
    actions: 'hidden lg:flex items-center space-x-4',
    mobile: 'lg:hidden'
  },
  
  mesh: {
    container: 'flex items-center justify-between relative',
    logo: 'flex-shrink-0 relative z-10',
    navigation: 'hidden lg:flex items-center space-x-8 mx-auto relative z-10',
    actions: 'hidden lg:flex items-center space-x-4 relative z-10',
    mobile: 'lg:hidden relative z-10'
  },
  
  animated: {
    container: 'flex items-center justify-between',
    logo: 'flex-shrink-0',
    navigation: 'hidden lg:flex items-center space-x-8 mx-auto',
    actions: 'hidden lg:flex items-center space-x-4',
    mobile: 'lg:hidden'
  }
};

/**
 * Gradient style configurations
 */
export const gradientStyles: Record<HeaderGradientStyle, any> = {
  linear: {
    background: 'bg-gradient-to-r',
    text: 'bg-gradient-to-r bg-clip-text text-transparent',
    border: 'border-gradient-to-r',
    button: 'bg-gradient-to-r'
  },
  
  radial: {
    background: 'bg-gradient-radial',
    text: 'bg-gradient-radial bg-clip-text text-transparent',
    border: 'border-gradient-radial',
    button: 'bg-gradient-radial'
  },
  
  conic: {
    background: 'bg-gradient-conic',
    text: 'bg-gradient-conic bg-clip-text text-transparent',
    border: 'border-gradient-conic',
    button: 'bg-gradient-conic'
  },
  
  mesh: {
    background: 'bg-mesh-gradient',
    text: 'text-white',
    border: '',
    button: 'bg-gradient-to-r'
  },
  
  aurora: {
    background: 'bg-aurora-gradient',
    text: 'text-white',
    border: '',
    button: 'bg-gradient-to-br'
  }
};

/**
 * Theme color schemes
 */
export const themeColors: Record<HeaderGradientTheme, any> = {
  sunset: {
    primary: ['from-orange-400', 'via-pink-500', 'to-purple-600'],
    secondary: ['from-yellow-400', 'via-red-500', 'to-pink-600'],
    accent: ['from-amber-400', 'to-orange-600'],
    text: 'text-white',
    navItem: 'text-white/90 hover:text-white',
    ctaButton: 'from-orange-500 to-pink-600 text-white hover:from-orange-400 hover:to-pink-500'
  },
  
  ocean: {
    primary: ['from-cyan-400', 'via-blue-500', 'to-indigo-600'],
    secondary: ['from-teal-400', 'via-blue-600', 'to-purple-600'],
    accent: ['from-blue-400', 'to-cyan-600'],
    text: 'text-white',
    navItem: 'text-white/90 hover:text-white',
    ctaButton: 'from-blue-500 to-indigo-600 text-white hover:from-blue-400 hover:to-indigo-500'
  },
  
  forest: {
    primary: ['from-green-400', 'via-emerald-500', 'to-teal-600'],
    secondary: ['from-lime-400', 'via-green-500', 'to-emerald-600'],
    accent: ['from-green-400', 'to-emerald-600'],
    text: 'text-white',
    navItem: 'text-white/90 hover:text-white',
    ctaButton: 'from-green-500 to-emerald-600 text-white hover:from-green-400 hover:to-emerald-500'
  },
  
  cosmic: {
    primary: ['from-purple-400', 'via-pink-500', 'to-indigo-600'],
    secondary: ['from-violet-400', 'via-purple-500', 'to-pink-600'],
    accent: ['from-purple-400', 'to-pink-600'],
    text: 'text-white',
    navItem: 'text-white/90 hover:text-white',
    ctaButton: 'from-purple-500 to-pink-600 text-white hover:from-purple-400 hover:to-pink-500'
  },
  
  custom: {
    primary: ['from-gray-700', 'via-gray-900', 'to-black'],
    secondary: ['from-gray-600', 'via-gray-800', 'to-gray-900'],
    accent: ['from-blue-500', 'to-purple-600'],
    text: 'text-white',
    navItem: 'text-gray-300 hover:text-white',
    ctaButton: 'from-blue-500 to-purple-600 text-white hover:from-blue-400 hover:to-purple-500'
  }
};

/**
 * Typography styles
 */
export const typographyStyles = {
  font: {
    sans: 'font-sans',
    serif: 'font-serif',
    mono: 'font-mono',
    display: 'font-display'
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
  }
};

/**
 * CTA button styles with gradients
 */
export const ctaStyles = {
  gradient: 'bg-gradient-to-r px-6 py-3 rounded-lg font-medium shadow-lg hover:shadow-xl transform hover:scale-105 transition-all duration-300',
  outline: 'border-2 border-white text-white px-6 py-3 rounded-lg font-medium hover:bg-white/10 transition-all duration-300',
  solid: 'bg-white text-gray-900 px-6 py-3 rounded-lg font-medium hover:bg-gray-100 transition-all duration-300',
  animated: 'bg-gradient-to-r px-6 py-3 rounded-lg font-medium animate-gradient-x shadow-lg hover:shadow-xl',
  holographic: 'bg-gradient-to-br px-6 py-3 rounded-lg font-medium holographic-effect shadow-xl'
};

/**
 * Hover effects
 */
export const hoverEffects = {
  gradient: 'hover:bg-gradient-to-r hover:from-white/10 hover:to-white/20 hover:backdrop-blur-sm transition-all duration-300',
  glow: 'hover:drop-shadow-[0_0_20px_rgba(255,255,255,0.5)] transition-all duration-300',
  shift: 'hover:bg-gradient-to-l transition-all duration-500',
  underline: 'hover:underline underline-offset-4 decoration-2 decoration-white/50'
};

/**
 * Animation styles
 */
export const animationStyles = {
  shimmer: 'animate-shimmer',
  glow: 'animate-glow',
  pulse: 'animate-pulse',
  flow: 'animate-gradient-x',
  shift: 'animate-gradient-shift',
  fade: 'animate-fade-in',
  slide: 'animate-slide-down',
  scale: 'animate-scale-in',
  blur: 'animate-blur-in'
};

/**
 * Badge styles
 */
export const badgeStyles = {
  default: 'px-2 py-1 text-xs font-semibold rounded-full',
  gradient: 'bg-gradient-to-r from-yellow-400 to-orange-500 text-white',
  animated: 'animate-pulse'
};

/**
 * Padding styles
 */
export const paddingStyles = {
  tight: 'py-3',
  normal: 'py-4',
  spacious: 'py-6'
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
    container: 'fixed inset-y-0 right-0 w-80 bg-gradient-to-b from-gray-900 to-black shadow-2xl z-50 transform translate-x-full transition-transform duration-300',
    content: 'h-full p-8 space-y-6',
    navItem: 'block text-white/90 hover:text-white py-3 transition-colors'
  },
  fullscreen: {
    container: 'fixed inset-0 bg-gradient-to-br from-purple-900 via-pink-900 to-indigo-900 z-50 transform scale-0 transition-transform duration-500 origin-center',
    content: 'flex flex-col items-center justify-center h-full space-y-8',
    navItem: 'text-4xl text-white/90 hover:text-white transition-all duration-300'
  },
  overlay: {
    container: 'fixed inset-0 bg-gradient-to-b from-black/95 to-gray-900/95 backdrop-blur-xl z-50 opacity-0 pointer-events-none transition-opacity duration-500',
    content: 'flex flex-col items-center justify-center h-full space-y-6',
    navItem: 'text-2xl text-white hover:text-transparent hover:bg-gradient-to-r hover:from-purple-400 hover:to-pink-400 hover:bg-clip-text transition-all duration-300'
  }
};

/**
 * Announcement styles
 */
export const announcementStyles = {
  default: 'py-2 text-center text-sm',
  gradient: 'bg-gradient-to-r text-white font-medium'
};

/**
 * Search styles
 */
export const searchStyles = {
  default: 'bg-white/10 backdrop-blur-md text-white placeholder-white/50 px-4 py-2 rounded-lg border border-white/20 focus:outline-none focus:border-white/40 transition-all',
  gradient: 'bg-gradient-to-r from-white/10 to-white/5 backdrop-blur-md text-white placeholder-white/50 px-4 py-2 rounded-lg border border-white/20 focus:outline-none focus:border-white/40 transition-all'
};

/**
 * Effect styles
 */
export const effectStyles = {
  parallax: 'transform-gpu',
  noise: 'noise-overlay',
  blur: 'backdrop-blur-sm',
  glow: 'drop-shadow-[0_0_30px_rgba(255,255,255,0.3)]',
  particles: 'particle-background'
};

/**
 * Mesh gradient configurations
 */
export const meshGradients = {
  default: {
    colors: ['#ff0080', '#7928ca', '#ff4d6d', '#4361ee', '#3a0ca3'],
    blur: 150,
    opacity: 0.6
  },
  vibrant: {
    colors: ['#f72585', '#7209b7', '#3a0ca3', '#4361ee', '#4cc9f0'],
    blur: 200,
    opacity: 0.7
  },
  subtle: {
    colors: ['#6366f1', '#8b5cf6', '#ec4899', '#f43f5e', '#f97316'],
    blur: 250,
    opacity: 0.4
  }
};

/**
 * Aurora gradient animations
 */
export const auroraGradients = {
  default: 'aurora-gradient-default',
  vibrant: 'aurora-gradient-vibrant',
  subtle: 'aurora-gradient-subtle'
};

/**
 * Gradient animation speeds
 */
export const animationSpeeds = {
  slow: 'animation-duration-slow',
  medium: 'animation-duration-medium',
  fast: 'animation-duration-fast'
};