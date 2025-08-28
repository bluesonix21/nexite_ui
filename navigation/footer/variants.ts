/**
 * @fileoverview Footer component variants configuration
 * Professional styling variants for footer sections and layouts
 */

import { 
  FooterVariants, 
  FooterVariant, 
  FooterStyle, 
  FooterTheme
} from './types';

/**
 * Layout variants for different footer presentation styles
 */
export const layoutVariants: Record<FooterVariant, any> = {
  standard: {
    container: 'bg-background border-t border-border',
    sections: 'grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 mb-8',
    section: 'space-y-4',
    bottom: 'border-t border-border pt-8 flex flex-col md:flex-row md:items-center md:justify-between space-y-4 md:space-y-0',
    copyright: 'text-sm text-muted-foreground'
  },
  
  minimal: {
    container: 'bg-background border-t border-border',
    sections: 'flex flex-col md:flex-row md:items-center md:justify-between space-y-6 md:space-y-0 mb-6',
    section: 'space-y-2',
    bottom: 'border-t border-border pt-6 text-center',
    copyright: 'text-xs text-muted-foreground'
  },
  
  centered: {
    container: 'bg-background border-t border-border text-center',
    sections: 'max-w-2xl mx-auto space-y-8 mb-8',
    section: 'space-y-4',
    bottom: 'border-t border-border pt-8',
    copyright: 'text-sm text-muted-foreground'
  },
  
  split: {
    container: 'bg-background border-t border-border',
    sections: 'grid grid-cols-1 lg:grid-cols-2 gap-12 mb-8',
    section: 'space-y-4',
    bottom: 'border-t border-border pt-8 flex flex-col md:flex-row md:items-center md:justify-between space-y-4 md:space-y-0',
    copyright: 'text-sm text-muted-foreground'
  },
  
  stacked: {
    container: 'bg-background border-t border-border',
    sections: 'space-y-12 mb-12',
    section: 'max-w-4xl mx-auto grid grid-cols-1 md:grid-cols-3 gap-8',
    bottom: 'border-t border-border pt-8 text-center',
    copyright: 'text-sm text-muted-foreground'
  },
  
  sidebar: {
    container: 'bg-background border-t border-border',
    sections: 'grid grid-cols-1 lg:grid-cols-3 gap-8 mb-8',
    section: 'lg:col-span-1 space-y-4',
    bottom: 'border-t border-border pt-8 flex flex-col md:flex-row md:items-center md:justify-between space-y-4 md:space-y-0',
    copyright: 'text-sm text-muted-foreground'
  },
  
  newsletter: {
    container: 'bg-background border-t border-border',
    sections: 'max-w-4xl mx-auto text-center space-y-8 mb-12',
    section: 'space-y-6',
    bottom: 'border-t border-border pt-8 grid grid-cols-1 md:grid-cols-3 gap-8 text-center md:text-left',
    copyright: 'text-sm text-muted-foreground md:col-span-3 text-center pt-8 border-t border-border'
  },
  
  compact: {
    container: 'bg-background border-t border-border py-4',
    sections: 'flex flex-col md:flex-row md:items-center md:justify-between space-y-4 md:space-y-0',
    section: 'flex items-center space-x-6',
    bottom: 'hidden',
    copyright: 'text-xs text-muted-foreground'
  },
  
  extended: {
    container: 'bg-background border-t border-border',
    sections: 'grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-8 mb-12',
    section: 'space-y-4',
    bottom: 'space-y-8',
    copyright: 'text-sm text-muted-foreground text-center pt-8 border-t border-border'
  },
  
  creative: {
    container: 'bg-gradient-to-br from-primary/5 via-background to-secondary/5 border-t border-border',
    sections: 'grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 mb-8',
    section: 'space-y-4 p-6 bg-background/50 backdrop-blur-sm rounded-xl border border-border/50',
    bottom: 'border-t border-border pt-8 flex flex-col md:flex-row md:items-center md:justify-between space-y-4 md:space-y-0',
    copyright: 'text-sm text-muted-foreground'
  }
};

/**
 * Style variants for different visual presentations
 */
export const styleVariants: Record<FooterStyle, any> = {
  modern: {
    container: 'transition-all duration-300',
    section: 'group',
    sectionTitle: 'font-semibold text-foreground mb-4 group-hover:text-primary transition-colors',
    link: 'text-muted-foreground hover:text-foreground transition-colors duration-200 flex items-center space-x-2',
    social: 'text-muted-foreground hover:text-primary transition-colors duration-200 transform hover:scale-110',
    newsletter: 'space-y-4',
    copyright: 'text-muted-foreground'
  },
  
  classic: {
    container: 'shadow-inner bg-gray-50',
    section: '',
    sectionTitle: 'font-bold text-gray-900 mb-4 uppercase tracking-wide text-sm',
    link: 'text-gray-600 hover:text-gray-900 transition-colors duration-200 border-b border-transparent hover:border-gray-300',
    social: 'text-gray-600 hover:text-blue-600 transition-colors duration-200',
    newsletter: 'space-y-4 bg-white p-6 rounded border shadow-sm',
    copyright: 'text-gray-500 text-xs'
  },
  
  minimal: {
    container: 'border-0',
    section: '',
    sectionTitle: 'font-medium text-foreground mb-4 text-sm tracking-wide',
    link: 'text-muted-foreground hover:text-foreground transition-colors duration-200 text-sm',
    social: 'text-muted-foreground hover:text-foreground transition-colors duration-200',
    newsletter: 'space-y-3',
    copyright: 'text-muted-foreground text-xs'
  },
  
  corporate: {
    container: 'bg-slate-900 text-white shadow-2xl',
    section: '',
    sectionTitle: 'font-bold text-white mb-4 uppercase tracking-wider text-sm',
    link: 'text-slate-300 hover:text-white transition-colors duration-200 font-medium',
    social: 'text-slate-300 hover:text-white transition-colors duration-200',
    newsletter: 'space-y-4 bg-slate-800 p-6 rounded-lg',
    copyright: 'text-slate-400 text-sm'
  },
  
  creative: {
    container: 'bg-gradient-to-r from-purple-900 via-blue-900 to-indigo-900 text-white relative overflow-hidden',
    section: 'relative z-10',
    sectionTitle: 'font-black text-white mb-4 text-lg bg-gradient-to-r from-pink-400 to-yellow-400 bg-clip-text text-transparent',
    link: 'text-purple-200 hover:text-white transition-all duration-300 transform hover:translate-x-1',
    social: 'text-purple-200 hover:text-pink-400 transition-all duration-300 transform hover:scale-125',
    newsletter: 'space-y-4 bg-black/20 backdrop-blur p-6 rounded-xl border border-white/10',
    copyright: 'text-purple-300 text-sm'
  },
  
  tech: {
    container: 'bg-black text-green-400 font-mono border-t-4 border-green-400',
    section: '',
    sectionTitle: 'font-bold text-green-400 mb-4 uppercase tracking-widest text-xs',
    link: 'text-green-300 hover:text-green-400 transition-colors duration-200 font-mono text-sm',
    social: 'text-green-300 hover:text-green-400 transition-colors duration-200',
    newsletter: 'space-y-4 bg-gray-900 p-6 rounded border border-green-400',
    copyright: 'text-green-500 text-xs font-mono'
  },
  
  elegant: {
    container: 'bg-gray-50 text-gray-800 shadow-inner',
    section: '',
    sectionTitle: 'font-light text-gray-900 mb-6 text-lg tracking-wide',
    link: 'text-gray-600 hover:text-gray-900 transition-colors duration-300 font-light',
    social: 'text-gray-600 hover:text-gray-900 transition-all duration-300 transform hover:scale-105',
    newsletter: 'space-y-6 bg-white p-8 rounded-lg shadow-sm border',
    copyright: 'text-gray-500 text-sm font-light'
  },
  
  bold: {
    container: 'bg-yellow-400 text-black font-black shadow-2xl',
    section: '',
    sectionTitle: 'font-black text-black mb-4 uppercase tracking-widest text-sm',
    link: 'text-black hover:text-gray-800 transition-colors duration-200 font-bold uppercase text-xs tracking-wider',
    social: 'text-black hover:text-gray-800 transition-colors duration-200',
    newsletter: 'space-y-4 bg-black text-yellow-400 p-6 rounded-lg',
    copyright: 'text-gray-800 text-sm font-bold'
  }
};

/**
 * Theme variants for different color schemes
 */
export const themeVariants: Record<FooterTheme, any> = {
  light: {
    container: 'bg-white text-gray-900',
    background: 'bg-white',
    text: 'text-gray-900',
    accent: 'text-blue-600',
    border: 'border-gray-200',
    input: 'bg-white border-gray-300 text-gray-900'
  },
  
  dark: {
    container: 'bg-gray-900 text-white',
    background: 'bg-gray-900',
    text: 'text-white',
    accent: 'text-blue-400',
    border: 'border-gray-700',
    input: 'bg-gray-800 border-gray-700 text-white'
  },
  
  primary: {
    container: 'bg-primary text-primary-foreground',
    background: 'bg-primary',
    text: 'text-primary-foreground',
    accent: 'text-primary-foreground/80',
    border: 'border-primary-foreground/20',
    input: 'bg-primary-foreground/10 border-primary-foreground/20 text-primary-foreground'
  },
  
  neutral: {
    container: 'bg-gray-100 text-gray-800',
    background: 'bg-gray-100',
    text: 'text-gray-800',
    accent: 'text-gray-600',
    border: 'border-gray-300',
    input: 'bg-white border-gray-300 text-gray-800'
  },
  
  gradient: {
    container: 'bg-gradient-to-br from-blue-600 via-purple-700 to-blue-800 text-white',
    background: 'bg-gradient-to-br from-blue-600 via-purple-700 to-blue-800',
    text: 'text-white',
    accent: 'text-blue-200',
    border: 'border-white/20',
    input: 'bg-white/10 border-white/20 text-white placeholder-white/70'
  },
  
  contrast: {
    container: 'bg-black text-white',
    background: 'bg-black',
    text: 'text-white',
    accent: 'text-yellow-400',
    border: 'border-white',
    input: 'bg-white text-black border-white'
  },
  
  monochrome: {
    container: 'bg-gray-900 text-gray-100',
    background: 'bg-gray-900',
    text: 'text-gray-100',
    accent: 'text-white',
    border: 'border-gray-600',
    input: 'bg-gray-800 border-gray-600 text-gray-100'
  },
  
  branded: {
    container: 'bg-background text-foreground',
    background: 'bg-background',
    text: 'text-foreground',
    accent: 'text-primary',
    border: 'border-border',
    input: 'bg-background border-border text-foreground'
  }
};

/**
 * Spacing variants
 */
export const spacingVariants = {
  tight: {
    top: 'pt-8',
    bottom: 'pb-8',
    sections: 'space-y-6',
    section: 'px-4'
  },
  normal: {
    top: 'pt-16',
    bottom: 'pb-16',
    sections: 'space-y-8',
    section: 'px-4 sm:px-6 lg:px-8'
  },
  relaxed: {
    top: 'pt-20',
    bottom: 'pb-20',
    sections: 'space-y-12',
    section: 'px-6 sm:px-8 lg:px-12'
  },
  loose: {
    top: 'pt-24',
    bottom: 'pb-24',
    sections: 'space-y-16',
    section: 'px-8 sm:px-12 lg:px-16'
  }
};

/**
 * Grid column configurations
 */
export const gridConfigurations = {
  1: 'grid-cols-1',
  2: 'grid-cols-1 md:grid-cols-2',
  3: 'grid-cols-1 md:grid-cols-2 lg:grid-cols-3',
  4: 'grid-cols-1 md:grid-cols-2 lg:grid-cols-4',
  5: 'grid-cols-1 md:grid-cols-2 lg:grid-cols-5',
  6: 'grid-cols-1 md:grid-cols-3 lg:grid-cols-6'
};

/**
 * Newsletter form styles
 */
export const newsletterVariants = {
  inline: {
    container: 'flex flex-col sm:flex-row gap-2',
    input: 'flex-1 px-4 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-primary',
    button: 'px-6 py-2 bg-primary text-primary-foreground rounded-lg hover:bg-primary/90 transition-colors whitespace-nowrap'
  },
  
  stacked: {
    container: 'space-y-3',
    input: 'w-full px-4 py-3 border rounded-lg focus:outline-none focus:ring-2 focus:ring-primary',
    button: 'w-full px-6 py-3 bg-primary text-primary-foreground rounded-lg hover:bg-primary/90 transition-colors'
  },
  
  minimal: {
    container: 'space-y-2',
    input: 'w-full px-3 py-2 border-0 border-b-2 border-border bg-transparent focus:outline-none focus:border-primary',
    button: 'text-primary hover:text-primary/80 transition-colors font-medium'
  }
};

/**
 * Social media icon styles
 */
export const socialIconVariants = {
  circle: 'w-10 h-10 rounded-full flex items-center justify-center border border-border hover:border-primary transition-colors',
  square: 'w-10 h-10 rounded-lg flex items-center justify-center border border-border hover:border-primary transition-colors',
  minimal: 'w-6 h-6 text-muted-foreground hover:text-primary transition-colors',
  filled: 'w-10 h-10 rounded-full bg-primary text-primary-foreground flex items-center justify-center hover:bg-primary/90 transition-colors'
};

/**
 * Trust badge and certification styles
 */
export const trustBadgeVariants = {
  grid: 'grid grid-cols-2 md:grid-cols-4 gap-4 items-center',
  inline: 'flex flex-wrap items-center justify-center gap-6',
  stacked: 'space-y-4'
};

/**
 * Payment method icon styles
 */
export const paymentMethodVariants = {
  cards: 'flex flex-wrap items-center gap-2',
  list: 'grid grid-cols-4 md:grid-cols-8 gap-2',
  minimal: 'flex items-center space-x-4'
};

/**
 * Back to top button styles
 */
export const backToTopVariants = {
  circle: 'fixed bottom-6 right-6 w-12 h-12 bg-primary text-primary-foreground rounded-full shadow-lg hover:shadow-xl transition-all duration-300 flex items-center justify-center z-50',
  square: 'fixed bottom-6 right-6 w-12 h-12 bg-primary text-primary-foreground rounded-lg shadow-lg hover:shadow-xl transition-all duration-300 flex items-center justify-center z-50',
  minimal: 'fixed bottom-6 right-6 text-primary hover:text-primary/80 transition-colors z-50'
};

/**
 * Complete variants configuration export
 */
export const footerVariants: FooterVariants = {
  layout: layoutVariants,
  style: styleVariants,
  theme: themeVariants,
  spacing: spacingVariants
};