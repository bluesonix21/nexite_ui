/**
 * @fileoverview Header Elegant component variants configuration
 * Styling variants for elegant and sophisticated header
 */

import { 
  HeaderElegantVariant, 
  HeaderElegantStyle, 
  HeaderElegantTheme 
} from './types';

/**
 * Layout variants for different header presentations
 */
export const layoutVariants: Record<HeaderElegantVariant, any> = {
  default: {
    container: 'flex items-center justify-between',
    logo: 'flex-shrink-0',
    navigation: 'hidden lg:flex items-center space-x-10 mx-auto',
    actions: 'hidden lg:flex items-center space-x-6',
    mobile: 'lg:hidden'
  },
  
  luxury: {
    container: 'flex flex-col',
    topBar: 'flex items-center justify-between py-2 border-b border-gray-200',
    mainBar: 'flex items-center justify-between py-4',
    logo: 'flex-shrink-0 text-center lg:text-left',
    navigation: 'hidden lg:flex items-center justify-center space-x-12 flex-1',
    actions: 'hidden lg:flex items-center space-x-4',
    mobile: 'lg:hidden'
  },
  
  fashion: {
    container: 'flex items-center justify-between',
    logo: 'absolute left-1/2 transform -translate-x-1/2 z-10',
    navigation: 'hidden lg:flex items-center space-x-8',
    actions: 'hidden lg:flex items-center space-x-4 ml-auto',
    mobile: 'lg:hidden'
  },
  
  jewelry: {
    container: 'flex flex-col',
    announcement: 'text-center py-2 text-xs',
    mainBar: 'flex items-center justify-between py-6',
    logo: 'flex-shrink-0',
    navigation: 'hidden lg:flex items-center space-x-10 mx-auto',
    actions: 'hidden lg:flex items-center space-x-6',
    mobile: 'lg:hidden'
  },
  
  hotel: {
    container: 'flex items-center justify-between',
    logo: 'flex-shrink-0',
    navigation: 'hidden lg:flex items-center space-x-8 ml-12',
    actions: 'hidden lg:flex items-center space-x-4 ml-auto',
    mobile: 'lg:hidden'
  }
};

/**
 * Style variants for different visual presentations
 */
export const styleVariants: Record<HeaderElegantStyle, any> = {
  classic: {
    background: 'bg-white',
    logo: 'text-gray-900 font-serif text-2xl tracking-wide',
    navItem: 'text-gray-700 hover:text-gray-900 transition-colors duration-300 text-sm tracking-wider uppercase',
    navItemActive: 'text-gray-900 font-medium',
    ctaButton: 'bg-gray-900 text-white hover:bg-gray-800 px-6 py-3 text-sm tracking-wider uppercase transition-colors',
    border: 'border-gray-200',
    accent: 'text-gray-900'
  },
  
  modern: {
    background: 'bg-white',
    logo: 'text-gray-900 font-light text-3xl tracking-widest',
    navItem: 'text-gray-600 hover:text-gray-900 transition-all duration-300 font-light tracking-wide',
    navItemActive: 'text-gray-900 border-b-2 border-gray-900',
    ctaButton: 'bg-transparent border border-gray-900 text-gray-900 hover:bg-gray-900 hover:text-white px-8 py-3 transition-all duration-300',
    border: 'border-gray-100',
    accent: 'text-gray-900'
  },
  
  luxury: {
    background: 'bg-black',
    logo: 'text-gold-500 font-serif text-3xl tracking-[0.3em] uppercase',
    navItem: 'text-gray-400 hover:text-gold-500 transition-colors duration-300 text-xs tracking-[0.2em] uppercase',
    navItemActive: 'text-gold-500',
    ctaButton: 'bg-gold-500 text-black hover:bg-gold-400 px-8 py-3 text-xs tracking-[0.2em] uppercase transition-all',
    border: 'border-gray-800',
    accent: 'text-gold-500'
  },
  
  minimal: {
    background: 'bg-white',
    logo: 'text-gray-900 font-sans font-light text-xl',
    navItem: 'text-gray-500 hover:text-gray-900 transition-colors duration-200 text-sm',
    navItemActive: 'text-gray-900',
    ctaButton: 'text-gray-900 hover:opacity-70 transition-opacity',
    border: 'border-gray-100',
    accent: 'text-gray-900'
  },
  
  opulent: {
    background: 'bg-gradient-to-r from-gray-900 via-gray-800 to-gray-900',
    logo: 'text-transparent bg-clip-text bg-gradient-to-r from-gold-400 to-gold-600 font-serif text-3xl tracking-widest',
    navItem: 'text-gray-300 hover:text-gold-400 transition-all duration-300 text-sm tracking-widest uppercase',
    navItemActive: 'text-gold-400 drop-shadow-[0_0_10px_rgba(251,191,36,0.5)]',
    ctaButton: 'bg-gradient-to-r from-gold-400 to-gold-600 text-gray-900 hover:from-gold-500 hover:to-gold-700 px-8 py-3 text-sm tracking-widest uppercase font-medium transition-all shadow-lg hover:shadow-xl',
    border: 'border-gold-500/20',
    accent: 'text-gold-400'
  }
};

/**
 * Theme variants for different color schemes
 */
export const themeVariants: Record<HeaderElegantTheme, any> = {
  light: {
    wrapper: 'bg-white text-gray-900',
    overlay: 'bg-white/95 backdrop-blur-lg',
    text: 'text-gray-900',
    textMuted: 'text-gray-600',
    accent: 'text-gray-900'
  },
  
  dark: {
    wrapper: 'bg-gray-900 text-white',
    overlay: 'bg-gray-900/95 backdrop-blur-lg',
    text: 'text-white',
    textMuted: 'text-gray-400',
    accent: 'text-white'
  },
  
  cream: {
    wrapper: 'bg-cream-50 text-gray-900',
    overlay: 'bg-cream-50/95 backdrop-blur-lg',
    text: 'text-gray-900',
    textMuted: 'text-gray-700',
    accent: 'text-gray-900'
  },
  
  gold: {
    wrapper: 'bg-gray-900 text-gold-400',
    overlay: 'bg-gray-900/95 backdrop-blur-lg',
    text: 'text-gold-400',
    textMuted: 'text-gold-600',
    accent: 'text-gold-300'
  },
  
  custom: {
    wrapper: 'bg-gradient-to-b from-gray-50 to-white text-gray-900',
    overlay: 'bg-white/90 backdrop-blur-xl',
    text: 'text-gray-900',
    textMuted: 'text-gray-600',
    accent: 'text-gray-900'
  }
};

/**
 * Typography styles
 */
export const typographyStyles = {
  font: {
    serif: 'font-serif',
    sans: 'font-sans',
    script: 'font-script',
    display: 'font-display'
  },
  letterSpacing: {
    normal: 'tracking-normal',
    wide: 'tracking-wide',
    wider: 'tracking-wider',
    widest: 'tracking-widest'
  },
  weight: {
    light: 'font-light',
    normal: 'font-normal',
    medium: 'font-medium',
    semibold: 'font-semibold'
  },
  transform: {
    none: '',
    uppercase: 'uppercase',
    capitalize: 'capitalize'
  }
};

/**
 * Logo styles
 */
export const logoStyles = {
  serif: 'font-serif tracking-wide',
  script: 'font-script italic',
  modern: 'font-sans font-light tracking-widest',
  classic: 'font-serif font-normal',
  minimal: 'font-sans font-light'
};

/**
 * CTA button styles
 */
export const ctaStyles = {
  elegant: 'bg-gray-900 text-white px-6 py-3 hover:bg-gray-800 transition-all duration-300',
  luxury: 'bg-gold-500 text-gray-900 px-8 py-3 hover:bg-gold-400 transition-all duration-300 shadow-lg',
  minimal: 'border border-gray-900 text-gray-900 px-6 py-2 hover:bg-gray-900 hover:text-white transition-all duration-300',
  outlined: 'border border-current px-6 py-3 hover:bg-current hover:text-white transition-all duration-300',
  gold: 'bg-gradient-to-r from-gold-400 to-gold-600 text-gray-900 px-8 py-3 hover:from-gold-500 hover:to-gold-700 transition-all duration-300 shadow-xl'
};

/**
 * Hover effects
 */
export const hoverEffects = {
  underline: 'hover:border-b-2 border-current transition-all duration-300',
  fade: 'hover:opacity-70 transition-opacity duration-300',
  reveal: 'relative overflow-hidden hover:after:translate-x-0 after:content-[""] after:absolute after:bottom-0 after:left-0 after:w-full after:h-0.5 after:bg-current after:transform after:-translate-x-full after:transition-transform after:duration-300',
  elegant: 'hover:transform hover:-translate-y-0.5 transition-all duration-300'
};

/**
 * Border styles
 */
export const borderStyles = {
  solid: 'border-b border-gray-200',
  double: 'border-b-4 border-double border-gray-300',
  elegant: 'border-b border-gray-200 shadow-sm'
};

/**
 * Padding styles
 */
export const paddingStyles = {
  tight: 'py-3',
  normal: 'py-4',
  spacious: 'py-6',
  luxury: 'py-8'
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
 * Announcement bar styles
 */
export const announcementStyles = {
  elegant: 'bg-gray-50 text-gray-700 py-2 text-center text-sm',
  luxury: 'bg-black text-gold-400 py-3 text-center text-xs tracking-widest uppercase',
  minimal: 'bg-transparent text-gray-600 py-2 text-center text-xs'
};

/**
 * Mobile menu styles
 */
export const mobileMenuStyles = {
  slide: {
    container: 'fixed inset-y-0 right-0 w-80 bg-white shadow-2xl z-50 transform translate-x-full transition-transform duration-500',
    content: 'h-full p-8 space-y-6',
    navItem: 'block text-gray-700 hover:text-gray-900 py-3 border-b border-gray-100 transition-colors'
  },
  fullscreen: {
    container: 'fixed inset-0 bg-white z-50 transform scale-0 transition-transform duration-500 origin-center',
    content: 'flex flex-col items-center justify-center h-full space-y-8',
    navItem: 'text-3xl text-gray-900 hover:opacity-70 transition-opacity'
  },
  elegant: {
    container: 'fixed inset-0 bg-white/95 backdrop-blur-xl z-50 opacity-0 pointer-events-none transition-opacity duration-500',
    content: 'flex flex-col items-center justify-center h-full space-y-6',
    navItem: 'text-2xl text-gray-900 tracking-widest uppercase hover:text-gold-500 transition-colors'
  }
};

/**
 * Search styles
 */
export const searchStyles = {
  elegant: {
    container: 'relative',
    input: 'bg-gray-50 text-gray-900 placeholder-gray-400 px-4 py-2 rounded-none border border-gray-200 focus:outline-none focus:border-gray-400 transition-colors',
    button: 'absolute right-3 top-1/2 -translate-y-1/2 text-gray-400 hover:text-gray-600'
  },
  minimal: {
    container: 'relative',
    input: 'bg-transparent text-gray-900 placeholder-gray-400 px-0 py-2 border-b border-gray-200 focus:outline-none focus:border-gray-400 transition-colors',
    button: 'absolute right-0 top-1/2 -translate-y-1/2 text-gray-400 hover:text-gray-600'
  }
};

/**
 * Action button styles
 */
export const actionStyles = {
  icon: 'text-gray-600 hover:text-gray-900 transition-colors',
  badge: 'absolute -top-1 -right-1 bg-gray-900 text-white text-xs rounded-full w-5 h-5 flex items-center justify-center',
  dropdown: 'absolute top-full right-0 mt-2 w-64 bg-white shadow-xl border border-gray-200'
};

/**
 * Mega menu styles
 */
export const megaMenuStyles = {
  container: 'absolute top-full left-0 w-full bg-white shadow-xl border-t border-gray-200 opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all duration-300',
  content: 'max-w-7xl mx-auto px-8 py-12 grid grid-cols-4 gap-8',
  column: 'space-y-4',
  columnTitle: 'text-sm font-medium text-gray-900 tracking-wider uppercase mb-4',
  item: 'block text-gray-600 hover:text-gray-900 py-1 transition-colors',
  featured: 'col-span-2 bg-gray-50 p-8 rounded-lg'
};

/**
 * Animation styles
 */
export const animationStyles = {
  fade: 'animate-fade-in',
  slide: 'animate-slide-down',
  reveal: 'animate-reveal',
  shimmer: 'animate-shimmer',
  glow: 'animate-glow'
};

/**
 * Accent styles
 */
export const accentStyles = {
  decorativeLine: 'after:content-[""] after:absolute after:bottom-0 after:left-1/2 after:-translate-x-1/2 after:w-16 after:h-px after:bg-gold-500',
  goldAccents: 'accent-gold-500',
  ornaments: 'before:content-["❦"] before:text-gold-500 before:mr-2 after:content-["❦"] after:text-gold-500 after:ml-2',
  patterns: 'bg-pattern-elegant'
};