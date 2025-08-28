/**
 * @fileoverview CTA Banner variants configuration
 * Style presets and layout configurations for call-to-action banners
 */

import { CTABannerVariants, CTALayout, CTAStyle, CTASize } from './types';

/**
 * Layout variants for different CTA banner presentations
 */
export const layoutVariants: Record<CTALayout, any> = {
  horizontal: {
    container: 'flex flex-col lg:flex-row items-center gap-8 lg:gap-12',
    content: 'flex-1 text-center lg:text-left',
    media: 'flex-1 lg:order-last',
    buttons: 'flex flex-col sm:flex-row gap-4 justify-center lg:justify-start',
    socialProof: 'mt-6 flex flex-wrap items-center gap-4 justify-center lg:justify-start'
  },
  
  vertical: {
    container: 'flex flex-col items-center text-center space-y-8',
    content: 'w-full max-w-3xl',
    media: 'w-full max-w-2xl',
    buttons: 'flex flex-col sm:flex-row gap-4 justify-center',
    socialProof: 'flex flex-wrap items-center gap-4 justify-center'
  },
  
  centered: {
    container: 'flex flex-col items-center justify-center text-center space-y-6',
    content: 'max-w-2xl',
    media: 'max-w-lg',
    buttons: 'flex flex-col sm:flex-row gap-4 justify-center',
    socialProof: 'flex flex-wrap items-center gap-4 justify-center'
  },
  
  split: {
    container: 'grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-12 items-center',
    content: 'space-y-6',
    media: 'relative',
    buttons: 'flex flex-col sm:flex-row gap-4',
    socialProof: 'flex flex-wrap items-center gap-4'
  },
  
  overlay: {
    container: 'relative flex items-center justify-center min-h-[400px] lg:min-h-[500px]',
    content: 'relative z-10 text-center text-white space-y-6 max-w-3xl',
    media: 'absolute inset-0 w-full h-full object-cover',
    buttons: 'flex flex-col sm:flex-row gap-4 justify-center',
    socialProof: 'flex flex-wrap items-center gap-4 justify-center',
    overlay: 'absolute inset-0 bg-black bg-opacity-40'
  },
  
  minimal: {
    container: 'text-center space-y-6',
    content: 'max-w-2xl mx-auto',
    media: 'hidden',
    buttons: 'flex flex-col sm:flex-row gap-4 justify-center',
    socialProof: 'flex flex-wrap items-center gap-4 justify-center text-sm'
  },
  
  card: {
    container: 'bg-white dark:bg-gray-800 rounded-2xl shadow-xl border border-gray-200 dark:border-gray-700 p-8 lg:p-12 text-center space-y-8',
    content: 'space-y-6',
    media: 'max-w-md mx-auto',
    buttons: 'flex flex-col sm:flex-row gap-4 justify-center',
    socialProof: 'flex flex-wrap items-center gap-4 justify-center pt-6 border-t border-gray-200 dark:border-gray-700'
  },
  
  'full-width': {
    container: 'w-full',
    content: 'text-center space-y-6 max-w-4xl mx-auto',
    media: 'w-full max-w-3xl mx-auto',
    buttons: 'flex flex-col sm:flex-row gap-4 justify-center',
    socialProof: 'flex flex-wrap items-center gap-6 justify-center'
  }
};

/**
 * Style variants for visual appearance
 */
export const styleVariants: Record<CTAStyle, any> = {
  modern: {
    container: 'bg-white dark:bg-gray-900 text-gray-900 dark:text-white',
    headline: 'text-gray-900 dark:text-white font-bold tracking-tight',
    subheading: 'text-blue-600 dark:text-blue-400 font-semibold',
    description: 'text-gray-600 dark:text-gray-400 leading-relaxed',
    primaryButton: 'bg-blue-600 hover:bg-blue-700 text-white font-semibold rounded-lg shadow-lg hover:shadow-xl transition-all duration-200',
    secondaryButton: 'bg-gray-100 dark:bg-gray-800 hover:bg-gray-200 dark:hover:bg-gray-700 text-gray-900 dark:text-white font-medium rounded-lg border border-gray-300 dark:border-gray-600 transition-all duration-200',
    border: 'border-gray-200 dark:border-gray-700',
    shadow: 'shadow-xl',
    media: 'rounded-xl shadow-lg'
  },
  
  minimal: {
    container: 'bg-transparent text-gray-900 dark:text-white',
    headline: 'text-gray-900 dark:text-white font-bold',
    subheading: 'text-gray-600 dark:text-gray-400 font-medium',
    description: 'text-gray-600 dark:text-gray-400',
    primaryButton: 'bg-gray-900 dark:bg-white hover:bg-gray-800 dark:hover:bg-gray-100 text-white dark:text-gray-900 font-medium rounded transition-colors duration-200',
    secondaryButton: 'border border-gray-300 dark:border-gray-600 text-gray-700 dark:text-gray-300 hover:bg-gray-50 dark:hover:bg-gray-800 font-medium rounded transition-colors duration-200',
    border: 'border-gray-200 dark:border-gray-700',
    shadow: 'shadow-none',
    media: 'rounded-lg'
  },
  
  bold: {
    container: 'bg-gradient-to-br from-purple-600 to-blue-600 text-white',
    headline: 'text-white font-black tracking-tight',
    subheading: 'text-purple-200 font-bold uppercase tracking-wider',
    description: 'text-purple-100 leading-relaxed',
    primaryButton: 'bg-white text-purple-600 hover:bg-gray-100 font-bold rounded-lg shadow-2xl hover:shadow-3xl transform hover:-translate-y-1 transition-all duration-200',
    secondaryButton: 'border-2 border-white text-white hover:bg-white hover:text-purple-600 font-bold rounded-lg transition-all duration-200',
    border: 'border-purple-300',
    shadow: 'shadow-2xl',
    media: 'rounded-xl shadow-2xl'
  },
  
  gradient: {
    container: 'bg-gradient-to-r from-pink-500 via-purple-500 to-indigo-500 text-white',
    headline: 'text-white font-bold tracking-tight',
    subheading: 'text-pink-200 font-semibold',
    description: 'text-pink-100 leading-relaxed',
    primaryButton: 'bg-white text-purple-600 hover:bg-gray-100 font-semibold rounded-lg shadow-xl hover:shadow-2xl transition-all duration-200',
    secondaryButton: 'bg-white bg-opacity-20 backdrop-blur text-white hover:bg-opacity-30 font-medium rounded-lg border border-white border-opacity-30 transition-all duration-200',
    border: 'border-pink-300',
    shadow: 'shadow-2xl',
    media: 'rounded-xl shadow-xl'
  },
  
  outlined: {
    container: 'bg-white dark:bg-gray-900 border-2 border-gray-200 dark:border-gray-700 text-gray-900 dark:text-white',
    headline: 'text-gray-900 dark:text-white font-bold',
    subheading: 'text-blue-600 dark:text-blue-400 font-semibold',
    description: 'text-gray-600 dark:text-gray-400',
    primaryButton: 'border-2 border-blue-600 bg-blue-600 text-white hover:bg-blue-700 hover:border-blue-700 font-semibold rounded-lg transition-all duration-200',
    secondaryButton: 'border-2 border-gray-300 dark:border-gray-600 text-gray-700 dark:text-gray-300 hover:bg-gray-50 dark:hover:bg-gray-800 font-medium rounded-lg transition-all duration-200',
    border: 'border-gray-300 dark:border-gray-600',
    shadow: 'shadow-lg',
    media: 'rounded-lg border-2 border-gray-200 dark:border-gray-700'
  },
  
  filled: {
    container: 'bg-gray-100 dark:bg-gray-800 text-gray-900 dark:text-white',
    headline: 'text-gray-900 dark:text-white font-bold',
    subheading: 'text-blue-600 dark:text-blue-400 font-semibold',
    description: 'text-gray-700 dark:text-gray-300',
    primaryButton: 'bg-blue-600 hover:bg-blue-700 text-white font-semibold rounded-lg shadow-md hover:shadow-lg transition-all duration-200',
    secondaryButton: 'bg-white dark:bg-gray-700 hover:bg-gray-50 dark:hover:bg-gray-600 text-gray-900 dark:text-white font-medium rounded-lg shadow-sm transition-all duration-200',
    border: 'border-gray-300 dark:border-gray-600',
    shadow: 'shadow-md',
    media: 'rounded-lg shadow-md'
  },
  
  glassmorphic: {
    container: 'backdrop-blur-xl bg-white bg-opacity-20 dark:bg-gray-800 dark:bg-opacity-20 border border-white border-opacity-30 dark:border-gray-700 dark:border-opacity-30 text-gray-900 dark:text-white',
    headline: 'text-gray-900 dark:text-white font-bold',
    subheading: 'text-blue-600 dark:text-blue-400 font-semibold',
    description: 'text-gray-700 dark:text-gray-300',
    primaryButton: 'backdrop-blur bg-blue-600 bg-opacity-80 hover:bg-opacity-90 text-white font-semibold rounded-lg transition-all duration-200',
    secondaryButton: 'backdrop-blur bg-white bg-opacity-20 dark:bg-gray-800 dark:bg-opacity-20 hover:bg-opacity-30 dark:hover:bg-opacity-30 text-gray-900 dark:text-white font-medium rounded-lg border border-white border-opacity-30 dark:border-gray-600 dark:border-opacity-30 transition-all duration-200',
    border: 'border-white border-opacity-30 dark:border-gray-600 dark:border-opacity-30',
    shadow: 'shadow-xl',
    media: 'rounded-lg backdrop-blur bg-white bg-opacity-10 dark:bg-gray-800 dark:bg-opacity-10'
  },
  
  neumorphic: {
    container: 'bg-gray-100 dark:bg-gray-800 text-gray-900 dark:text-white shadow-[20px_20px_60px_#bebebe,-20px_-20px_60px_#ffffff] dark:shadow-[20px_20px_60px_#1a1a1a,-20px_-20px_60px_#2a2a2a]',
    headline: 'text-gray-900 dark:text-white font-bold',
    subheading: 'text-blue-600 dark:text-blue-400 font-semibold',
    description: 'text-gray-600 dark:text-gray-400',
    primaryButton: 'bg-gray-100 dark:bg-gray-800 text-blue-600 dark:text-blue-400 font-semibold rounded-lg shadow-[inset_8px_8px_16px_#bebebe,inset_-8px_-8px_16px_#ffffff] dark:shadow-[inset_8px_8px_16px_#1a1a1a,inset_-8px_-8px_16px_#2a2a2a] hover:shadow-[inset_12px_12px_20px_#bebebe,inset_-12px_-12px_20px_#ffffff] dark:hover:shadow-[inset_12px_12px_20px_#1a1a1a,inset_-12px_-12px_20px_#2a2a2a] transition-all duration-200',
    secondaryButton: 'bg-gray-100 dark:bg-gray-800 text-gray-700 dark:text-gray-300 font-medium rounded-lg shadow-[8px_8px_16px_#bebebe,-8px_-8px_16px_#ffffff] dark:shadow-[8px_8px_16px_#1a1a1a,-8px_-8px_16px_#2a2a2a] hover:shadow-[12px_12px_20px_#bebebe,-12px_-12px_20px_#ffffff] dark:hover:shadow-[12px_12px_20px_#1a1a1a,-12px_-12px_20px_#2a2a2a] transition-all duration-200',
    border: 'border-none',
    shadow: 'shadow-[20px_20px_60px_#bebebe,-20px_-20px_60px_#ffffff] dark:shadow-[20px_20px_60px_#1a1a1a,-20px_-20px_60px_#2a2a2a]',
    media: 'rounded-lg shadow-[12px_12px_24px_#bebebe,-12px_-12px_24px_#ffffff] dark:shadow-[12px_12px_24px_#1a1a1a,-12px_-12px_24px_#2a2a2a]'
  }
};

/**
 * Size variants
 */
export const sizeVariants: Record<CTASize, any> = {
  sm: {
    container: 'py-8 px-4',
    headline: 'text-2xl lg:text-3xl',
    subheading: 'text-sm lg:text-base',
    description: 'text-sm lg:text-base',
    button: 'px-4 py-2 text-sm',
    spacing: 'space-y-4',
    gap: 'gap-3',
    media: 'max-h-48'
  },
  
  md: {
    container: 'py-12 px-6',
    headline: 'text-3xl lg:text-4xl',
    subheading: 'text-base lg:text-lg',
    description: 'text-base lg:text-lg',
    button: 'px-6 py-3 text-base',
    spacing: 'space-y-6',
    gap: 'gap-4',
    media: 'max-h-64'
  },
  
  lg: {
    container: 'py-16 px-8',
    headline: 'text-4xl lg:text-5xl xl:text-6xl',
    subheading: 'text-lg lg:text-xl',
    description: 'text-lg lg:text-xl',
    button: 'px-8 py-4 text-lg',
    spacing: 'space-y-8',
    gap: 'gap-6',
    media: 'max-h-80'
  },
  
  xl: {
    container: 'py-20 px-12',
    headline: 'text-5xl lg:text-6xl xl:text-7xl',
    subheading: 'text-xl lg:text-2xl',
    description: 'text-xl lg:text-2xl',
    button: 'px-10 py-5 text-xl',
    spacing: 'space-y-12',
    gap: 'gap-8',
    media: 'max-h-96'
  }
};

/**
 * Button style configurations
 */
export const buttonStyles = {
  primary: {
    modern: 'bg-blue-600 hover:bg-blue-700 text-white font-semibold shadow-lg hover:shadow-xl transition-all duration-200',
    minimal: 'bg-gray-900 dark:bg-white hover:bg-gray-800 dark:hover:bg-gray-100 text-white dark:text-gray-900 font-medium transition-colors duration-200',
    bold: 'bg-white text-purple-600 hover:bg-gray-100 font-bold shadow-2xl hover:shadow-3xl transform hover:-translate-y-1 transition-all duration-200',
    gradient: 'bg-white text-purple-600 hover:bg-gray-100 font-semibold shadow-xl hover:shadow-2xl transition-all duration-200',
    outlined: 'border-2 border-blue-600 bg-blue-600 text-white hover:bg-blue-700 hover:border-blue-700 font-semibold transition-all duration-200',
    filled: 'bg-blue-600 hover:bg-blue-700 text-white font-semibold shadow-md hover:shadow-lg transition-all duration-200',
    glassmorphic: 'backdrop-blur bg-blue-600 bg-opacity-80 hover:bg-opacity-90 text-white font-semibold transition-all duration-200',
    neumorphic: 'bg-gray-100 dark:bg-gray-800 text-blue-600 dark:text-blue-400 font-semibold shadow-[inset_8px_8px_16px_#bebebe,inset_-8px_-8px_16px_#ffffff] dark:shadow-[inset_8px_8px_16px_#1a1a1a,inset_-8px_-8px_16px_#2a2a2a] hover:shadow-[inset_12px_12px_20px_#bebebe,inset_-12px_-12px_20px_#ffffff] dark:hover:shadow-[inset_12px_12px_20px_#1a1a1a,inset_-12px_-12px_20px_#2a2a2a] transition-all duration-200'
  },
  secondary: {
    modern: 'bg-gray-100 dark:bg-gray-800 hover:bg-gray-200 dark:hover:bg-gray-700 text-gray-900 dark:text-white font-medium border border-gray-300 dark:border-gray-600 transition-all duration-200',
    minimal: 'border border-gray-300 dark:border-gray-600 text-gray-700 dark:text-gray-300 hover:bg-gray-50 dark:hover:bg-gray-800 font-medium transition-colors duration-200',
    bold: 'border-2 border-white text-white hover:bg-white hover:text-purple-600 font-bold transition-all duration-200',
    gradient: 'bg-white bg-opacity-20 backdrop-blur text-white hover:bg-opacity-30 font-medium border border-white border-opacity-30 transition-all duration-200',
    outlined: 'border-2 border-gray-300 dark:border-gray-600 text-gray-700 dark:text-gray-300 hover:bg-gray-50 dark:hover:bg-gray-800 font-medium transition-all duration-200',
    filled: 'bg-white dark:bg-gray-700 hover:bg-gray-50 dark:hover:bg-gray-600 text-gray-900 dark:text-white font-medium shadow-sm transition-all duration-200',
    glassmorphic: 'backdrop-blur bg-white bg-opacity-20 dark:bg-gray-800 dark:bg-opacity-20 hover:bg-opacity-30 dark:hover:bg-opacity-30 text-gray-900 dark:text-white font-medium border border-white border-opacity-30 dark:border-gray-600 dark:border-opacity-30 transition-all duration-200',
    neumorphic: 'bg-gray-100 dark:bg-gray-800 text-gray-700 dark:text-gray-300 font-medium shadow-[8px_8px_16px_#bebebe,-8px_-8px_16px_#ffffff] dark:shadow-[8px_8px_16px_#1a1a1a,-8px_-8px_16px_#2a2a2a] hover:shadow-[12px_12px_20px_#bebebe,-12px_-12px_20px_#ffffff] dark:hover:shadow-[12px_12px_20px_#1a1a1a,-12px_-12px_20px_#2a2a2a] transition-all duration-200'
  },
  outline: {
    modern: 'border-2 border-blue-600 text-blue-600 hover:bg-blue-600 hover:text-white font-semibold transition-all duration-200',
    minimal: 'border border-gray-900 dark:border-white text-gray-900 dark:text-white hover:bg-gray-900 dark:hover:bg-white hover:text-white dark:hover:text-gray-900 font-medium transition-all duration-200',
    bold: 'border-2 border-white text-white hover:bg-white hover:text-purple-600 font-bold transition-all duration-200',
    gradient: 'border-2 border-white text-white hover:bg-white hover:text-purple-600 font-semibold transition-all duration-200',
    outlined: 'border-2 border-blue-600 text-blue-600 hover:bg-blue-600 hover:text-white font-semibold transition-all duration-200',
    filled: 'border-2 border-blue-600 text-blue-600 hover:bg-blue-600 hover:text-white font-medium transition-all duration-200',
    glassmorphic: 'border-2 border-white border-opacity-50 text-white hover:bg-white hover:bg-opacity-20 font-medium transition-all duration-200',
    neumorphic: 'border-2 border-gray-400 dark:border-gray-500 text-gray-700 dark:text-gray-300 hover:bg-gray-200 dark:hover:bg-gray-700 font-medium transition-all duration-200'
  },
  ghost: {
    modern: 'text-blue-600 hover:bg-blue-50 dark:hover:bg-blue-900/20 font-medium transition-all duration-200',
    minimal: 'text-gray-700 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-gray-800 font-medium transition-all duration-200',
    bold: 'text-white hover:bg-white hover:bg-opacity-20 font-bold transition-all duration-200',
    gradient: 'text-white hover:bg-white hover:bg-opacity-20 font-medium transition-all duration-200',
    outlined: 'text-blue-600 hover:bg-blue-50 dark:hover:bg-blue-900/20 font-medium transition-all duration-200',
    filled: 'text-blue-600 hover:bg-blue-50 dark:hover:bg-blue-900/20 font-medium transition-all duration-200',
    glassmorphic: 'text-white hover:bg-white hover:bg-opacity-10 font-medium transition-all duration-200',
    neumorphic: 'text-gray-700 dark:text-gray-300 hover:bg-gray-200 dark:hover:bg-gray-700 font-medium transition-all duration-200'
  },
  link: {
    modern: 'text-blue-600 hover:text-blue-700 underline underline-offset-4 font-medium transition-colors duration-200',
    minimal: 'text-gray-700 dark:text-gray-300 hover:text-gray-900 dark:hover:text-white underline underline-offset-4 font-medium transition-colors duration-200',
    bold: 'text-white hover:text-purple-200 underline underline-offset-4 font-bold transition-colors duration-200',
    gradient: 'text-white hover:text-pink-200 underline underline-offset-4 font-medium transition-colors duration-200',
    outlined: 'text-blue-600 hover:text-blue-700 underline underline-offset-4 font-medium transition-colors duration-200',
    filled: 'text-blue-600 hover:text-blue-700 underline underline-offset-4 font-medium transition-colors duration-200',
    glassmorphic: 'text-white hover:text-gray-200 underline underline-offset-4 font-medium transition-colors duration-200',
    neumorphic: 'text-gray-700 dark:text-gray-300 hover:text-gray-900 dark:hover:text-white underline underline-offset-4 font-medium transition-colors duration-200'
  }
};

/**
 * Social proof style configurations
 */
export const socialProofStyles = {
  testimonial: 'bg-white dark:bg-gray-800 rounded-lg p-4 shadow-md border border-gray-200 dark:border-gray-700',
  rating: 'flex items-center gap-2',
  users: 'flex items-center gap-2 text-sm font-medium',
  companies: 'flex flex-wrap items-center gap-4 opacity-60 hover:opacity-80 transition-opacity',
  features: 'grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3',
  badges: 'flex flex-wrap items-center gap-3'
};

/**
 * Animation presets
 */
export const animationPresets = {
  fade: 'animate-fade-in',
  slide: 'animate-slide-up',
  zoom: 'animate-zoom-in',
  bounce: 'animate-bounce-in'
};

/**
 * Border radius classes
 */
export const borderRadiusClasses = {
  none: 'rounded-none',
  sm: 'rounded-sm',
  md: 'rounded-md',
  lg: 'rounded-lg',
  xl: 'rounded-xl',
  full: 'rounded-full'
};

/**
 * Shadow classes
 */
export const shadowClasses = {
  none: 'shadow-none',
  sm: 'shadow-sm',
  md: 'shadow-md',
  lg: 'shadow-lg',
  xl: 'shadow-xl',
  '2xl': 'shadow-2xl'
};

/**
 * Padding presets
 */
export const paddingPresets = {
  none: '',
  sm: 'py-8 px-4',
  md: 'py-12 px-6',
  lg: 'py-16 px-8',
  xl: 'py-20 px-12'
};

/**
 * Max width classes
 */
export const maxWidthClasses = {
  sm: 'max-w-4xl',
  md: 'max-w-5xl',
  lg: 'max-w-6xl',
  xl: 'max-w-7xl',
  '2xl': 'max-w-[1536px]',
  full: 'max-w-full'
};

/**
 * Text alignment classes
 */
export const textAlignClasses = {
  left: 'text-left',
  center: 'text-center',
  right: 'text-right'
};

/**
 * Content alignment classes
 */
export const contentAlignClasses = {
  start: 'items-start justify-start',
  center: 'items-center justify-center',
  end: 'items-end justify-end'
};

/**
 * Urgency element styles
 */
export const urgencyStyles = {
  countdown: 'bg-red-100 dark:bg-red-900/20 text-red-800 dark:text-red-400 px-4 py-2 rounded-lg font-mono text-sm',
  'limited-spots': 'bg-orange-100 dark:bg-orange-900/20 text-orange-800 dark:text-orange-400 px-3 py-1 rounded-full text-sm font-medium',
  'limited-time': 'bg-yellow-100 dark:bg-yellow-900/20 text-yellow-800 dark:text-yellow-400 px-3 py-1 rounded-full text-sm font-medium',
  'stock-counter': 'bg-green-100 dark:bg-green-900/20 text-green-800 dark:text-green-400 px-3 py-1 rounded-full text-sm font-medium',
  visitors: 'bg-blue-100 dark:bg-blue-900/20 text-blue-800 dark:text-blue-400 px-3 py-1 rounded-full text-sm font-medium'
};

/**
 * Complete variants export
 */
export const ctaBannerVariants: CTABannerVariants = {
  layout: layoutVariants,
  style: styleVariants,
  size: sizeVariants
};