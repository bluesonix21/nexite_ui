/**
 * @fileoverview Interactive Pricing Tables component variants and styling configurations
 */

import { PricingPreset, PricingCardStyle } from './types';

/**
 * Card style presets
 */
export const cardStylePresets: Record<string, PricingCardStyle> = {
  solid: {
    variant: 'solid',
    radius: 'lg',
    shadow: 'lg',
    border: 'solid',
    hoverEffect: 'lift'
  },
  
  glass: {
    variant: 'glass',
    radius: 'xl',
    shadow: 'xl',
    border: 'gradient',
    hoverEffect: 'glow',
    glassIntensity: 'medium'
  },
  
  gradient: {
    variant: 'gradient',
    radius: 'xl',
    shadow: 'colored',
    border: 'none',
    hoverEffect: 'scale'
  },
  
  neumorphic: {
    variant: 'neumorphic',
    radius: 'xl',
    shadow: 'none',
    border: 'none',
    hoverEffect: 'none',
    depth: 'medium'
  },
  
  minimal: {
    variant: 'minimal',
    radius: 'md',
    shadow: 'none',
    border: 'solid',
    hoverEffect: 'none'
  },
  
  outline: {
    variant: 'outline',
    radius: 'lg',
    shadow: 'sm',
    border: 'solid',
    hoverEffect: 'lift'
  }
};

/**
 * Layout presets
 */
export const layoutPresets = {
  cards: {
    type: 'cards' as const,
    columns: {
      mobile: 1 as const,
      tablet: 2 as const,
      desktop: 3 as const
    },
    gap: 'lg' as const
  },
  
  table: {
    type: 'table' as const,
    gap: 'none' as const
  },
  
  comparison: {
    type: 'comparison' as const,
    gap: 'sm' as const
  },
  
  slider: {
    type: 'slider' as const,
    cardWidth: '320px',
    gap: 'md' as const
  },
  
  stacked: {
    type: 'stacked' as const,
    stackDirection: 'horizontal' as const,
    gap: 'lg' as const
  },
  
  minimal: {
    type: 'minimal' as const,
    columns: {
      mobile: 1 as const,
      tablet: 3 as const,
      desktop: 4 as const
    },
    gap: 'md' as const
  }
};

/**
 * Animation presets
 */
export const animationPresets = {
  subtle: {
    enabled: true,
    type: 'fade' as const,
    stagger: 100,
    hover: true,
    counter: false
  },
  
  dynamic: {
    enabled: true,
    type: 'slide' as const,
    stagger: 150,
    hover: true,
    counter: true,
    parallax: true
  },
  
  playful: {
    enabled: true,
    type: 'bounce' as const,
    stagger: 200,
    hover: true,
    counter: true,
    tilt: true
  },
  
  elegant: {
    enabled: true,
    type: 'scale' as const,
    stagger: 100,
    hover: true,
    counter: true,
    float: true
  },
  
  disabled: {
    enabled: false,
    type: 'fade' as const
  }
};

/**
 * Theme variants
 */
export const themeVariants = {
  light: {
    container: 'bg-gradient-to-br from-gray-50 to-white',
    card: 'bg-white',
    text: 'text-gray-900',
    muted: 'text-gray-600',
    accent: 'text-primary',
    border: 'border-gray-200'
  },
  
  dark: {
    container: 'bg-gradient-to-br from-gray-900 to-black',
    card: 'bg-gray-800',
    text: 'text-white',
    muted: 'text-gray-400',
    accent: 'text-primary',
    border: 'border-gray-700'
  },
  
  gradient: {
    container: 'bg-gradient-to-br from-purple-100 via-pink-50 to-blue-100',
    card: 'bg-white/90 backdrop-blur-sm',
    text: 'text-gray-900',
    muted: 'text-gray-700',
    accent: 'text-purple-600',
    border: 'border-purple-200'
  },
  
  cosmic: {
    container: 'bg-gradient-to-br from-purple-900 via-blue-900 to-indigo-900',
    card: 'bg-white/10 backdrop-blur-md',
    text: 'text-white',
    muted: 'text-blue-200',
    accent: 'text-yellow-400',
    border: 'border-white/20'
  },
  
  auto: {
    container: '',
    card: 'bg-card',
    text: 'text-foreground',
    muted: 'text-muted-foreground',
    accent: 'text-primary',
    border: 'border-border'
  }
};

/**
 * Card variant styles
 */
export const cardVariantStyles = {
  solid: `
    bg-white dark:bg-gray-800
    border border-gray-200 dark:border-gray-700
  `,
  
  outline: `
    bg-transparent
    border-2 border-gray-300 dark:border-gray-600
  `,
  
  glass: `
    bg-white/20 dark:bg-black/20
    backdrop-blur-md
    border border-white/20 dark:border-white/10
  `,
  
  gradient: `
    bg-gradient-to-br from-primary/10 to-secondary/10
    border border-transparent
  `,
  
  neumorphic: `
    bg-gray-100 dark:bg-gray-800
    shadow-[inset_0_2px_4px_rgba(0,0,0,0.06)]
  `,
  
  minimal: `
    bg-transparent
    border-t border-gray-200 dark:border-gray-700
    pt-6
  `
};

/**
 * Hover effect styles
 */
export const hoverEffectStyles = {
  lift: 'transition-all duration-300 hover:-translate-y-2 hover:shadow-2xl',
  scale: 'transition-all duration-300 hover:scale-105',
  glow: 'transition-all duration-300 hover:shadow-[0_0_30px_rgba(var(--primary-rgb),0.3)]',
  rotate: 'transition-all duration-300 hover:rotate-1',
  none: ''
};

/**
 * Badge styles
 */
export const badgeStyles = {
  default: 'px-3 py-1 text-xs font-semibold rounded-full',
  popular: 'bg-primary text-primary-foreground',
  bestValue: 'bg-green-500 text-white',
  new: 'bg-yellow-500 text-white',
  limited: 'bg-red-500 text-white',
  enterprise: 'bg-gray-900 text-white dark:bg-white dark:text-gray-900'
};

/**
 * Feature icon styles
 */
export const featureIconStyles = {
  check: `
    <svg class="w-5 h-5 text-green-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
      <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M5 13l4 4L19 7"/>
    </svg>
  `,
  
  cross: `
    <svg class="w-5 h-5 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
      <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M6 18L18 6M6 6l12 12"/>
    </svg>
  `,
  
  info: `
    <svg class="w-4 h-4 text-gray-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
      <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z"/>
    </svg>
  `
};

/**
 * Background patterns
 */
export const backgroundPatterns = {
  dots: `
    background-image: radial-gradient(circle at 1px 1px, rgb(0 0 0 / 0.05) 1px, transparent 1px);
    background-size: 40px 40px;
  `,
  
  grid: `
    background-image: 
      linear-gradient(rgba(0, 0, 0, 0.03) 1px, transparent 1px),
      linear-gradient(90deg, rgba(0, 0, 0, 0.03) 1px, transparent 1px);
    background-size: 50px 50px;
  `,
  
  waves: `
    background-image: url("data:image/svg+xml,%3Csvg width='100' height='20' viewBox='0 0 100 20' xmlns='http://www.w3.org/2000/svg'%3E%3Cpath d='M21.184 20c.357-.13.72-.264 1.088-.402l1.768-.661C33.64 15.347 39.647 14 50 14c10.271 0 15.362 1.222 24.629 4.928.955.383 1.869.74 2.75 1.072h6.225c-2.51-.73-5.139-1.691-8.233-2.928C65.888 13.278 60.562 12 50 12c-10.626 0-16.855 1.397-26.66 5.063l-1.767.662c-2.475.923-4.66 1.674-6.724 2.275h6.335zm0-20C13.258 2.892 8.077 4 0 4V2c5.744 0 9.951-.574 14.85-2h6.334zM77.38 0C85.239 2.966 90.502 4 100 4V2c-6.842 0-11.386-.542-16.396-2h-6.225zM0 14c8.44 0 13.718-1.21 22.272-4.402l1.768-.661C33.64 5.347 39.647 4 50 4c10.271 0 15.362 1.222 24.629 4.928C84.112 12.722 89.438 14 100 14v-2c-10.271 0-15.362-1.222-24.629-4.928C65.888 3.278 60.562 2 50 2 39.374 2 33.145 3.397 23.34 7.063l-1.767.662C13.223 10.84 8.163 12 0 12v2z' fill='%23000000' fill-opacity='0.03' fill-rule='evenodd'/%3E%3C/svg%3E");
  `,
  
  gradient: `
    background: linear-gradient(135deg, var(--color-1, #667eea) 0%, var(--color-2, #764ba2) 100%);
  `,
  
  mesh: `
    background-color: #4158D0;
    background-image: linear-gradient(43deg, #4158D0 0%, #C850C0 46%, #FFCC70 100%);
  `
};

/**
 * Complete pricing presets
 */
export const pricingPresets: Record<string, PricingPreset> = {
  modern: {
    name: 'Modern Cards',
    description: 'Clean modern pricing cards with subtle animations',
    config: {
      layout: layoutPresets.cards,
      cardStyle: cardStylePresets.solid,
      animation: animationPresets.subtle
    }
  },
  
  glassmorphism: {
    name: 'Glassmorphism',
    description: 'Frosted glass effect with colorful gradients',
    config: {
      layout: layoutPresets.cards,
      cardStyle: cardStylePresets.glass,
      animation: animationPresets.elegant
    }
  },
  
  comparison: {
    name: 'Comparison Table',
    description: 'Detailed feature comparison table',
    config: {
      layout: layoutPresets.comparison,
      cardStyle: cardStylePresets.minimal,
      animation: animationPresets.subtle
    }
  },
  
  slider: {
    name: 'Carousel Slider',
    description: 'Swipeable pricing cards carousel',
    config: {
      layout: layoutPresets.slider,
      cardStyle: cardStylePresets.gradient,
      animation: animationPresets.dynamic
    }
  },
  
  neumorphic: {
    name: 'Neumorphic',
    description: 'Soft UI with depth and shadows',
    config: {
      layout: layoutPresets.cards,
      cardStyle: cardStylePresets.neumorphic,
      animation: animationPresets.subtle
    }
  },
  
  minimal: {
    name: 'Minimal',
    description: 'Clean and simple pricing layout',
    config: {
      layout: layoutPresets.minimal,
      cardStyle: cardStylePresets.minimal,
      animation: animationPresets.disabled
    }
  }
};

/**
 * Currency symbols
 */
export const currencySymbols: Record<string, string> = {
  USD: '$',
  EUR: '€',
  GBP: '£',
  JPY: '¥',
  CNY: '¥',
  INR: '₹',
  KRW: '₩',
  TRY: '₺',
  RUB: '₽',
  BRL: 'R$',
  CAD: 'C$',
  AUD: 'A$',
  CHF: 'CHF',
  SEK: 'kr',
  NZD: 'NZ$'
};

export const pricingInteractiveVariants = {
  cards: cardStylePresets,
  layouts: layoutPresets,
  animations: animationPresets,
  themes: themeVariants,
  presets: pricingPresets,
  styles: {
    cards: cardVariantStyles,
    hovers: hoverEffectStyles,
    badges: badgeStyles,
    icons: featureIconStyles,
    backgrounds: backgroundPatterns
  },
  currencies: currencySymbols
};