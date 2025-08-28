/**
 * @fileoverview Hero component variants and styling configurations
 * Professional-grade variants inspired by Shadcn/ui and V0.dev
 */

import { HeroVariantConfig, HeroSizeConfig, HeroStyleConfig, HeroThemeConfig } from './types';

/**
 * Layout variants for hero component
 */
export const layoutVariants: Record<string, HeroVariantConfig> = {
  centered: {
    container: 'relative flex items-center justify-center min-h-[60vh] px-4 sm:px-6 lg:px-8',
    content: 'text-center max-w-4xl mx-auto space-y-8',
    title: 'text-4xl sm:text-5xl lg:text-6xl xl:text-7xl font-bold tracking-tight',
    subtitle: 'text-lg sm:text-xl lg:text-2xl text-muted-foreground max-w-3xl mx-auto leading-relaxed',
    cta: 'flex flex-col sm:flex-row gap-4 justify-center items-center',
    media: 'mt-12 mx-auto max-w-4xl'
  },
  
  split: {
    container: 'relative min-h-[60vh] px-4 sm:px-6 lg:px-8',
    content: 'grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-12 items-center max-w-7xl mx-auto py-12 lg:py-20',
    title: 'text-4xl sm:text-5xl lg:text-6xl font-bold tracking-tight leading-tight',
    subtitle: 'text-lg sm:text-xl text-muted-foreground mt-6 leading-relaxed',
    cta: 'flex flex-col sm:flex-row gap-4 mt-8',
    media: 'order-first lg:order-last'
  },
  
  minimal: {
    container: 'relative flex items-center justify-center min-h-[50vh] px-4 sm:px-6 lg:px-8',
    content: 'text-center max-w-2xl mx-auto space-y-6',
    title: 'text-3xl sm:text-4xl lg:text-5xl font-semibold tracking-tight',
    subtitle: 'text-base sm:text-lg text-muted-foreground leading-relaxed',
    cta: 'flex flex-col sm:flex-row gap-3 justify-center items-center mt-6',
    media: 'hidden'
  },
  
  'full-width': {
    container: 'relative flex items-center justify-center min-h-screen px-4 sm:px-6 lg:px-8',
    content: 'text-center max-w-5xl mx-auto space-y-10 z-10',
    title: 'text-5xl sm:text-6xl lg:text-7xl xl:text-8xl font-bold tracking-tight',
    subtitle: 'text-xl sm:text-2xl lg:text-3xl text-muted-foreground max-w-4xl mx-auto leading-relaxed',
    cta: 'flex flex-col sm:flex-row gap-4 justify-center items-center',
    media: 'absolute inset-0 -z-10'
  },
  
  card: {
    container: 'relative min-h-[60vh] px-4 sm:px-6 lg:px-8 flex items-center justify-center',
    content: 'bg-card text-card-foreground rounded-3xl border shadow-2xl p-8 sm:p-12 lg:p-16 max-w-4xl mx-auto text-center space-y-8',
    title: 'text-3xl sm:text-4xl lg:text-5xl font-bold tracking-tight',
    subtitle: 'text-lg sm:text-xl text-muted-foreground leading-relaxed',
    cta: 'flex flex-col sm:flex-row gap-4 justify-center items-center',
    media: 'mt-8 mx-auto'
  }
};

/**
 * Size variants for hero component
 */
export const sizeVariants: Record<string, HeroSizeConfig> = {
  sm: {
    container: 'min-h-[40vh] py-12',
    title: 'text-3xl sm:text-4xl lg:text-5xl',
    subtitle: 'text-base sm:text-lg',
    spacing: 'space-y-4',
    cta: 'gap-3 mt-6'
  },
  
  md: {
    container: 'min-h-[60vh] py-16 lg:py-20',
    title: 'text-4xl sm:text-5xl lg:text-6xl',
    subtitle: 'text-lg sm:text-xl',
    spacing: 'space-y-6',
    cta: 'gap-4 mt-8'
  },
  
  lg: {
    container: 'min-h-[75vh] py-20 lg:py-24',
    title: 'text-5xl sm:text-6xl lg:text-7xl',
    subtitle: 'text-xl sm:text-2xl',
    spacing: 'space-y-8',
    cta: 'gap-4 mt-10'
  },
  
  xl: {
    container: 'min-h-screen py-24 lg:py-32',
    title: 'text-6xl sm:text-7xl lg:text-8xl',
    subtitle: 'text-2xl sm:text-3xl',
    spacing: 'space-y-10',
    cta: 'gap-6 mt-12'
  }
};

/**
 * Style variants for hero component
 */
export const styleVariants: Record<string, HeroStyleConfig> = {
  modern: {
    container: 'bg-gradient-to-b from-background to-muted/20',
    title: 'bg-gradient-to-r from-foreground to-foreground/80 bg-clip-text text-transparent',
    subtitle: 'text-muted-foreground',
    cta: 'filter drop-shadow-sm',
    badge: 'bg-primary/10 text-primary border-primary/20'
  },
  
  bold: {
    container: 'bg-background',
    title: 'text-foreground font-black',
    subtitle: 'text-muted-foreground font-medium',
    cta: 'filter drop-shadow-lg',
    badge: 'bg-destructive text-destructive-foreground'
  },
  
  elegant: {
    container: 'bg-gradient-to-br from-background via-background to-muted/10',
    title: 'text-foreground font-light tracking-wide',
    subtitle: 'text-muted-foreground font-light',
    cta: 'filter drop-shadow-md',
    badge: 'bg-muted text-muted-foreground border-border'
  },
  
  startup: {
    container: 'bg-gradient-to-br from-primary/5 via-background to-secondary/5',
    title: 'bg-gradient-to-r from-primary via-primary to-secondary bg-clip-text text-transparent font-extrabold',
    subtitle: 'text-muted-foreground',
    cta: 'filter drop-shadow-sm',
    badge: 'bg-gradient-to-r from-primary to-secondary text-primary-foreground'
  },
  
  corporate: {
    container: 'bg-background',
    title: 'text-foreground font-semibold',
    subtitle: 'text-muted-foreground',
    cta: '',
    badge: 'bg-muted text-muted-foreground border-border'
  }
};

/**
 * Theme variants for hero component
 */
export const themeVariants: Record<string, HeroThemeConfig> = {
  light: {
    container: 'bg-background text-foreground',
    title: 'text-foreground',
    subtitle: 'text-muted-foreground',
    cta: '',
    background: 'bg-background'
  },
  
  dark: {
    container: 'bg-gray-950 text-white',
    title: 'text-white',
    subtitle: 'text-gray-300',
    cta: '',
    background: 'bg-gray-950'
  },
  
  gradient: {
    container: 'bg-gradient-to-br from-primary/10 via-background to-secondary/10',
    title: 'bg-gradient-to-r from-primary to-secondary bg-clip-text text-transparent',
    subtitle: 'text-muted-foreground',
    cta: '',
    background: 'bg-gradient-to-br from-primary/10 via-background to-secondary/10'
  },
  
  branded: {
    container: 'bg-gradient-to-br from-primary/90 to-secondary/90 text-primary-foreground',
    title: 'text-primary-foreground',
    subtitle: 'text-primary-foreground/80',
    cta: '',
    background: 'bg-gradient-to-br from-primary to-secondary'
  }
};

/**
 * CTA button variants
 */
export const ctaVariants = {
  primary: {
    base: 'inline-flex items-center justify-center rounded-lg text-sm font-medium transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring disabled:pointer-events-none disabled:opacity-50',
    variants: {
      default: 'bg-primary text-primary-foreground shadow hover:bg-primary/90',
      destructive: 'bg-destructive text-destructive-foreground shadow-sm hover:bg-destructive/90',
      outline: 'border border-input bg-background shadow-sm hover:bg-accent hover:text-accent-foreground',
      secondary: 'bg-secondary text-secondary-foreground shadow-sm hover:bg-secondary/80',
      ghost: 'hover:bg-accent hover:text-accent-foreground',
      link: 'text-primary underline-offset-4 hover:underline'
    },
    sizes: {
      sm: 'h-9 rounded-md px-3 text-xs',
      md: 'h-10 px-4 py-2',
      lg: 'h-11 rounded-md px-8 text-base',
      xl: 'h-12 rounded-lg px-10 text-lg'
    }
  }
};

/**
 * Combined variants object for export
 */
export const heroVariants = {
  layout: layoutVariants,
  size: sizeVariants,
  style: styleVariants,
  theme: themeVariants,
  cta: ctaVariants
};