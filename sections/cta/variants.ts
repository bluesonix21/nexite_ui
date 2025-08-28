/**
 * @fileoverview CTA component variants configuration
 * Professional styling variants for call-to-action sections
 */

import { 
  CTAVariants, 
  CTAVariant, 
  CTAStyle, 
  CTATheme,
  CTASize
} from './types';

/**
 * Layout variants for different CTA presentation styles
 */
export const layoutVariants: Record<CTAVariant, any> = {
  banner: {
    container: 'py-12 px-4 sm:px-6 lg:px-8',
    content: 'max-w-4xl mx-auto text-center',
    header: 'mb-8',
    actions: 'flex flex-col sm:flex-row items-center justify-center gap-4 mt-8',
    background: 'relative overflow-hidden'
  },
  
  hero: {
    container: 'py-20 px-4 sm:px-6 lg:px-8 min-h-[60vh] flex items-center',
    content: 'max-w-5xl mx-auto text-center',
    header: 'mb-12',
    actions: 'flex flex-col sm:flex-row items-center justify-center gap-6 mt-12',
    background: 'relative overflow-hidden',
    image: 'absolute inset-0 -z-10'
  },
  
  card: {
    container: 'py-16 px-4 sm:px-6 lg:px-8',
    content: 'max-w-2xl mx-auto bg-background border rounded-2xl p-8 text-center shadow-lg',
    header: 'mb-6',
    actions: 'flex flex-col sm:flex-row items-center justify-center gap-4 mt-6',
    background: 'relative'
  },
  
  minimal: {
    container: 'py-12 px-4 sm:px-6 lg:px-8',
    content: 'max-w-3xl mx-auto text-center',
    header: 'mb-6',
    actions: 'flex items-center justify-center gap-4 mt-6',
    background: 'relative'
  },
  
  split: {
    container: 'py-16 px-4 sm:px-6 lg:px-8',
    content: 'max-w-6xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-12 items-center',
    header: 'mb-8',
    actions: 'flex flex-col sm:flex-row gap-4 mt-8',
    image: 'order-first lg:order-last',
    background: 'relative'
  },
  
  centered: {
    container: 'py-20 px-4 sm:px-6 lg:px-8 min-h-[50vh] flex items-center justify-center',
    content: 'max-w-4xl mx-auto text-center',
    header: 'mb-10',
    actions: 'flex flex-col sm:flex-row items-center justify-center gap-6 mt-10',
    background: 'relative'
  },
  
  sidebar: {
    container: 'py-8 px-4 sm:px-6 lg:px-8',
    content: 'max-w-sm mx-auto text-center bg-background border rounded-xl p-6 shadow-md',
    header: 'mb-4',
    actions: 'flex flex-col gap-3 mt-4',
    background: 'relative'
  },
  
  sticky: {
    container: 'fixed bottom-4 right-4 z-50 max-w-sm',
    content: 'bg-background border rounded-xl p-4 shadow-2xl',
    header: 'mb-3',
    actions: 'flex gap-2 mt-3',
    background: 'relative backdrop-blur-sm'
  },
  
  inline: {
    container: 'py-8 px-6',
    content: 'max-w-4xl mx-auto text-center',
    header: 'mb-4',
    actions: 'flex items-center justify-center gap-4 mt-4',
    background: 'relative'
  },
  
  overlay: {
    container: 'fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/50 backdrop-blur-sm',
    content: 'max-w-lg w-full bg-background border rounded-2xl p-8 text-center shadow-2xl',
    header: 'mb-6',
    actions: 'flex flex-col sm:flex-row gap-4 mt-6',
    background: 'relative'
  }
};

/**
 * Style variants for different visual presentations
 */
export const styleVariants: Record<CTAStyle, any> = {
  modern: {
    container: 'bg-background',
    content: 'relative',
    title: 'text-foreground font-bold tracking-tight',
    subtitle: 'text-muted-foreground font-medium',
    description: 'text-muted-foreground leading-relaxed',
    button: 'font-semibold transition-all duration-200 hover:scale-105',
    background: 'bg-gradient-to-br from-primary/5 to-secondary/5'
  },
  
  classic: {
    container: 'bg-slate-50',
    content: 'relative',
    title: 'text-slate-900 font-bold',
    subtitle: 'text-slate-700 font-medium',
    description: 'text-slate-600 leading-relaxed',
    button: 'font-semibold shadow-md hover:shadow-lg transition-shadow',
    background: 'bg-white border border-slate-200'
  },
  
  minimal: {
    container: 'bg-background',
    content: 'relative',
    title: 'text-foreground font-semibold',
    subtitle: 'text-muted-foreground',
    description: 'text-muted-foreground leading-relaxed',
    button: 'font-medium transition-colors',
    background: 'border-t border-border'
  },
  
  corporate: {
    container: 'bg-slate-100',
    content: 'relative',
    title: 'text-slate-900 font-bold',
    subtitle: 'text-slate-700 font-semibold',
    description: 'text-slate-600 leading-relaxed',
    button: 'font-semibold uppercase tracking-wide text-sm',
    background: 'bg-white border border-slate-300 shadow-sm'
  },
  
  creative: {
    container: 'bg-gradient-to-br from-purple-50 via-white to-blue-50',
    content: 'relative',
    title: 'text-transparent bg-gradient-to-r from-purple-600 to-blue-600 bg-clip-text font-bold',
    subtitle: 'text-gray-700 font-medium',
    description: 'text-gray-600 leading-relaxed',
    button: 'font-semibold bg-gradient-to-r hover:scale-105 transition-transform',
    background: 'bg-white/80 backdrop-blur-sm border border-white/50 shadow-xl'
  },
  
  gradient: {
    container: 'bg-gradient-to-br from-primary to-secondary',
    content: 'relative',
    title: 'text-white font-bold',
    subtitle: 'text-white/90 font-medium',
    description: 'text-white/80 leading-relaxed',
    button: 'font-semibold bg-white text-primary hover:bg-white/90 transition-colors',
    background: 'relative overflow-hidden'
  },
  
  glassmorphism: {
    container: 'bg-background',
    content: 'relative',
    title: 'text-foreground font-bold',
    subtitle: 'text-muted-foreground font-medium',
    description: 'text-muted-foreground leading-relaxed',
    button: 'font-semibold backdrop-blur-md bg-white/20 border border-white/30 hover:bg-white/30 transition-colors',
    background: 'bg-white/10 backdrop-blur-md border border-white/20 shadow-xl'
  },
  
  neumorphism: {
    container: 'bg-gray-100',
    content: 'relative',
    title: 'text-gray-800 font-bold',
    subtitle: 'text-gray-600 font-medium',
    description: 'text-gray-600 leading-relaxed',
    button: 'font-semibold bg-gray-100 shadow-inner hover:shadow-lg transition-shadow',
    background: 'bg-gray-100 shadow-[inset_20px_20px_60px_#bebebe,inset_-20px_-20px_60px_#ffffff] border-none'
  }
};

/**
 * Theme variants for different color schemes
 */
export const themeVariants: Record<CTATheme, any> = {
  light: {
    container: 'bg-white text-gray-900',
    content: 'bg-white',
    title: 'text-gray-900',
    subtitle: 'text-gray-700',
    description: 'text-gray-600',
    button: 'bg-blue-600 hover:bg-blue-700 text-white',
    border: 'border-gray-200',
    background: 'bg-white'
  },
  
  dark: {
    container: 'bg-gray-900 text-white',
    content: 'bg-gray-800',
    title: 'text-white',
    subtitle: 'text-gray-300',
    description: 'text-gray-400',
    button: 'bg-blue-500 hover:bg-blue-600 text-white',
    border: 'border-gray-700',
    background: 'bg-gray-800'
  },
  
  neutral: {
    container: 'bg-gray-50 text-gray-900',
    content: 'bg-white',
    title: 'text-gray-900',
    subtitle: 'text-gray-700',
    description: 'text-gray-600',
    button: 'bg-gray-800 hover:bg-gray-900 text-white',
    border: 'border-gray-300',
    background: 'bg-white'
  },
  
  primary: {
    container: 'bg-primary/5 text-foreground',
    content: 'bg-background',
    title: 'text-foreground',
    subtitle: 'text-muted-foreground',
    description: 'text-muted-foreground',
    button: 'bg-primary hover:bg-primary/90 text-primary-foreground',
    border: 'border-primary/20',
    background: 'bg-background'
  },
  
  secondary: {
    container: 'bg-secondary/5 text-foreground',
    content: 'bg-background',
    title: 'text-foreground',
    subtitle: 'text-muted-foreground',
    description: 'text-muted-foreground',
    button: 'bg-secondary hover:bg-secondary/90 text-secondary-foreground',
    border: 'border-secondary/20',
    background: 'bg-background'
  },
  
  success: {
    container: 'bg-green-50 text-green-900',
    content: 'bg-white',
    title: 'text-green-900',
    subtitle: 'text-green-700',
    description: 'text-green-600',
    button: 'bg-green-600 hover:bg-green-700 text-white',
    border: 'border-green-200',
    background: 'bg-white'
  },
  
  warning: {
    container: 'bg-orange-50 text-orange-900',
    content: 'bg-white',
    title: 'text-orange-900',
    subtitle: 'text-orange-700',
    description: 'text-orange-600',
    button: 'bg-orange-600 hover:bg-orange-700 text-white',
    border: 'border-orange-200',
    background: 'bg-white'
  },
  
  danger: {
    container: 'bg-red-50 text-red-900',
    content: 'bg-white',
    title: 'text-red-900',
    subtitle: 'text-red-700',
    description: 'text-red-600',
    button: 'bg-red-600 hover:bg-red-700 text-white',
    border: 'border-red-200',
    background: 'bg-white'
  }
};

/**
 * Size variants for different scales
 */
export const sizeVariants: Record<CTASize, any> = {
  sm: {
    container: 'py-8 px-4',
    content: 'max-w-2xl',
    title: 'text-2xl sm:text-3xl',
    subtitle: 'text-base',
    description: 'text-sm',
    button: 'px-4 py-2 text-sm',
    spacing: 'space-y-4'
  },
  
  md: {
    container: 'py-12 px-4',
    content: 'max-w-4xl',
    title: 'text-3xl sm:text-4xl',
    subtitle: 'text-lg',
    description: 'text-base',
    button: 'px-6 py-3 text-base',
    spacing: 'space-y-6'
  },
  
  lg: {
    container: 'py-16 px-4',
    content: 'max-w-5xl',
    title: 'text-4xl sm:text-5xl',
    subtitle: 'text-xl',
    description: 'text-lg',
    button: 'px-8 py-4 text-lg',
    spacing: 'space-y-8'
  },
  
  xl: {
    container: 'py-20 px-4',
    content: 'max-w-6xl',
    title: 'text-5xl sm:text-6xl',
    subtitle: 'text-2xl',
    description: 'text-xl',
    button: 'px-10 py-5 text-xl',
    spacing: 'space-y-10'
  }
};

/**
 * Spacing variants
 */
export const spacingVariants = {
  tight: {
    section: 'py-8',
    content: 'space-y-4',
    actions: 'mt-4 gap-2'
  },
  normal: {
    section: 'py-12',
    content: 'space-y-6',
    actions: 'mt-6 gap-4'
  },
  relaxed: {
    section: 'py-16',
    content: 'space-y-8',
    actions: 'mt-8 gap-6'
  },
  loose: {
    section: 'py-20',
    content: 'space-y-10',
    actions: 'mt-10 gap-8'
  }
};

/**
 * Button variant styles
 */
export const buttonVariants = {
  primary: {
    base: 'inline-flex items-center justify-center rounded-lg font-semibold transition-all duration-200 focus:outline-none focus:ring-2 focus:ring-offset-2',
    variant: 'bg-primary text-primary-foreground hover:bg-primary/90 focus:ring-primary',
    disabled: 'opacity-50 cursor-not-allowed'
  },
  
  secondary: {
    base: 'inline-flex items-center justify-center rounded-lg font-semibold transition-all duration-200 focus:outline-none focus:ring-2 focus:ring-offset-2',
    variant: 'bg-secondary text-secondary-foreground hover:bg-secondary/90 focus:ring-secondary',
    disabled: 'opacity-50 cursor-not-allowed'
  },
  
  outline: {
    base: 'inline-flex items-center justify-center rounded-lg font-semibold transition-all duration-200 focus:outline-none focus:ring-2 focus:ring-offset-2 border-2',
    variant: 'border-primary text-primary hover:bg-primary hover:text-primary-foreground focus:ring-primary',
    disabled: 'opacity-50 cursor-not-allowed'
  },
  
  ghost: {
    base: 'inline-flex items-center justify-center rounded-lg font-semibold transition-all duration-200 focus:outline-none focus:ring-2 focus:ring-offset-2',
    variant: 'text-primary hover:bg-primary/10 focus:ring-primary',
    disabled: 'opacity-50 cursor-not-allowed'
  },
  
  link: {
    base: 'inline-flex items-center justify-center font-semibold transition-all duration-200 focus:outline-none focus:ring-2 focus:ring-offset-2 rounded',
    variant: 'text-primary hover:text-primary/80 underline-offset-4 hover:underline focus:ring-primary',
    disabled: 'opacity-50 cursor-not-allowed'
  }
};

/**
 * Button size styles
 */
export const buttonSizes = {
  sm: 'px-3 py-1.5 text-sm',
  md: 'px-4 py-2 text-base',
  lg: 'px-6 py-3 text-lg',
  xl: 'px-8 py-4 text-xl'
};

/**
 * Badge variant styles
 */
export const badgeVariants = {
  default: 'bg-gray-100 text-gray-800 border border-gray-200',
  secondary: 'bg-gray-800 text-white',
  success: 'bg-green-100 text-green-800 border border-green-200',
  warning: 'bg-orange-100 text-orange-800 border border-orange-200',
  danger: 'bg-red-100 text-red-800 border border-red-200',
  info: 'bg-blue-100 text-blue-800 border border-blue-200'
};

/**
 * Social proof variants
 */
export const socialProofVariants = {
  customers: 'flex items-center justify-center space-x-2 text-muted-foreground text-sm',
  reviews: 'flex items-center justify-center space-x-2 text-muted-foreground text-sm',
  logos: 'flex items-center justify-center space-x-8 opacity-60 grayscale hover:grayscale-0 transition-all',
  avatars: 'flex items-center justify-center -space-x-2',
  rating: 'flex items-center justify-center space-x-2 text-muted-foreground text-sm'
};

/**
 * Animation variants
 */
export const animationVariants = {
  fadeIn: 'animate-fade-in',
  slideUp: 'animate-slide-up',
  slideDown: 'animate-slide-down',
  scaleIn: 'animate-scale-in',
  none: ''
};

/**
 * Responsive breakpoints for CTA layouts
 */
export const responsiveBreakpoints = {
  mobile: 'max-w-sm mx-auto',
  tablet: 'max-w-2xl mx-auto',
  desktop: 'max-w-4xl mx-auto',
  wide: 'max-w-6xl mx-auto'
};

/**
 * Complete variants configuration export
 */
export const ctaVariants: CTAVariants = {
  layout: layoutVariants,
  style: styleVariants,
  theme: themeVariants,
  size: sizeVariants,
  spacing: spacingVariants
};