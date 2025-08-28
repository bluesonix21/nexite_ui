/**
 * @fileoverview Dynamic Newsletter Form component variants and styling configurations
 */

import { NewsletterPreset, FormStyle, NewsletterLayout } from './types';

/**
 * Form style presets
 */
export const formStylePresets: Record<string, FormStyle> = {
  default: {
    variant: 'solid',
    inputStyle: 'default',
    buttonStyle: 'primary',
    radius: 'md',
    shadow: 'sm',
    border: 'solid',
    size: 'md'
  },
  
  minimal: {
    variant: 'ghost',
    inputStyle: 'underline',
    buttonStyle: 'ghost',
    radius: 'none',
    shadow: 'none',
    border: 'none',
    size: 'md'
  },
  
  modern: {
    variant: 'outline',
    inputStyle: 'outlined',
    buttonStyle: 'gradient',
    radius: 'lg',
    shadow: 'md',
    border: 'solid',
    size: 'lg'
  },
  
  glass: {
    variant: 'glass',
    inputStyle: 'filled',
    buttonStyle: 'primary',
    radius: 'xl',
    shadow: 'xl',
    border: 'gradient',
    glassIntensity: 'medium',
    size: 'lg'
  },
  
  neumorphic: {
    variant: 'neumorphic',
    inputStyle: 'filled',
    buttonStyle: 'primary',
    radius: 'xl',
    shadow: 'none',
    border: 'none',
    size: 'lg'
  },
  
  floating: {
    variant: 'floating',
    inputStyle: 'outlined',
    buttonStyle: 'gradient',
    radius: 'full',
    shadow: 'colored',
    border: 'none',
    size: 'lg'
  },
  
  gradient: {
    variant: 'gradient',
    inputStyle: 'filled',
    buttonStyle: 'gradient',
    radius: 'xl',
    shadow: 'colored',
    border: 'gradient',
    size: 'lg'
  }
};

/**
 * Layout presets
 */
export const layoutPresets: Record<string, NewsletterLayout> = {
  inline: {
    type: 'inline',
    position: 'center',
    alignment: 'center',
    compact: true,
    multiStep: false,
    columns: 1,
    gap: 'sm'
  },
  
  stacked: {
    type: 'stacked',
    position: 'center',
    alignment: 'left',
    compact: false,
    multiStep: false,
    columns: 1,
    gap: 'md'
  },
  
  split: {
    type: 'split',
    position: 'center',
    alignment: 'left',
    compact: false,
    multiStep: false,
    columns: 2,
    gap: 'lg'
  },
  
  floating: {
    type: 'floating',
    position: 'bottom',
    alignment: 'center',
    compact: true,
    multiStep: false,
    columns: 1,
    gap: 'sm'
  },
  
  modal: {
    type: 'modal',
    position: 'center',
    alignment: 'center',
    compact: false,
    multiStep: true,
    columns: 1,
    gap: 'md'
  },
  
  sidebar: {
    type: 'sidebar',
    position: 'right',
    alignment: 'left',
    compact: false,
    multiStep: false,
    columns: 1,
    gap: 'md'
  },
  
  hero: {
    type: 'hero',
    position: 'center',
    alignment: 'center',
    compact: false,
    multiStep: false,
    columns: 1,
    gap: 'lg'
  }
};

/**
 * Animation presets
 */
export const animationPresets = {
  subtle: {
    enabled: true,
    entryAnimation: 'fade' as const,
    formAnimation: 'none' as const,
    buttonAnimation: 'none' as const,
    loadingAnimation: 'spinner' as const,
    hoverEffects: true
  },
  
  smooth: {
    enabled: true,
    entryAnimation: 'slide' as const,
    formAnimation: 'float' as const,
    buttonAnimation: 'pulse' as const,
    loadingAnimation: 'dots' as const,
    hoverEffects: true
  },
  
  playful: {
    enabled: true,
    entryAnimation: 'bounce' as const,
    formAnimation: 'pulse' as const,
    buttonAnimation: 'gradient' as const,
    successAnimation: 'confetti' as const,
    loadingAnimation: 'pulse' as const,
    hoverEffects: true
  },
  
  energetic: {
    enabled: true,
    entryAnimation: 'scale' as const,
    formAnimation: 'glow' as const,
    buttonAnimation: 'slide' as const,
    successAnimation: 'fireworks' as const,
    loadingAnimation: 'progress' as const,
    hoverEffects: true
  },
  
  professional: {
    enabled: true,
    entryAnimation: 'fade' as const,
    formAnimation: 'none' as const,
    buttonAnimation: 'none' as const,
    successAnimation: 'checkmark' as const,
    loadingAnimation: 'spinner' as const,
    hoverEffects: false
  },
  
  disabled: {
    enabled: false,
    entryAnimation: 'fade' as const,
    formAnimation: 'none' as const,
    buttonAnimation: 'none' as const,
    hoverEffects: false
  }
};

/**
 * Input style configurations
 */
export const inputStyles = {
  default: `
    border border-gray-300 dark:border-gray-600
    bg-white dark:bg-gray-800
    px-4 py-2
    focus:outline-none focus:ring-2 focus:ring-primary
  `,
  
  underline: `
    border-b border-gray-300 dark:border-gray-600
    bg-transparent
    px-0 py-2
    focus:outline-none focus:border-primary
  `,
  
  filled: `
    bg-gray-100 dark:bg-gray-700
    border-2 border-transparent
    px-4 py-2
    focus:outline-none focus:border-primary focus:bg-white dark:focus:bg-gray-800
  `,
  
  outlined: `
    border-2 border-gray-300 dark:border-gray-600
    bg-transparent
    px-4 py-2
    focus:outline-none focus:border-primary
  `,
  
  rounded: `
    border border-gray-300 dark:border-gray-600
    bg-white dark:bg-gray-800
    px-5 py-3
    rounded-full
    focus:outline-none focus:ring-2 focus:ring-primary
  `
};

/**
 * Button style configurations
 */
export const buttonStyles = {
  primary: `
    bg-primary text-primary-foreground
    hover:bg-primary/90
    px-6 py-2
    font-medium
    transition-colors
  `,
  
  secondary: `
    bg-secondary text-secondary-foreground
    hover:bg-secondary/90
    px-6 py-2
    font-medium
    transition-colors
  `,
  
  gradient: `
    bg-gradient-to-r from-primary to-secondary
    text-white
    hover:opacity-90
    px-6 py-2
    font-medium
    transition-opacity
  `,
  
  outline: `
    border-2 border-primary text-primary
    hover:bg-primary hover:text-primary-foreground
    px-6 py-2
    font-medium
    transition-all
  `,
  
  ghost: `
    text-primary
    hover:bg-primary/10
    px-6 py-2
    font-medium
    transition-colors
  `
};

/**
 * Form variant styles
 */
export const formVariantStyles = {
  solid: `
    bg-white dark:bg-gray-800
    border border-gray-200 dark:border-gray-700
  `,
  
  outline: `
    bg-transparent
    border-2 border-gray-300 dark:border-gray-600
  `,
  
  ghost: `
    bg-transparent
  `,
  
  gradient: `
    bg-gradient-to-br from-purple-50 to-pink-50
    dark:from-purple-900/20 dark:to-pink-900/20
    border border-transparent
  `,
  
  glass: `
    bg-white/20 dark:bg-black/20
    backdrop-blur-md
    border border-white/20 dark:border-white/10
  `,
  
  neumorphic: `
    bg-gray-100 dark:bg-gray-800
    shadow-[20px_20px_60px_#bebebe,-20px_-20px_60px_#ffffff]
    dark:shadow-[20px_20px_60px_#1a1a1a,-20px_-20px_60px_#2e2e2e]
  `,
  
  floating: `
    bg-white dark:bg-gray-800
    shadow-2xl shadow-primary/20
    border border-primary/20
  `
};

/**
 * Success animations
 */
export const successAnimations = {
  confetti: `
    @keyframes confetti {
      0% { transform: translateY(0) rotate(0); opacity: 1; }
      100% { transform: translateY(100px) rotate(720deg); opacity: 0; }
    }
  `,
  
  checkmark: `
    @keyframes checkmark {
      0% { stroke-dashoffset: 100; }
      100% { stroke-dashoffset: 0; }
    }
  `,
  
  fireworks: `
    @keyframes fireworks {
      0% { transform: scale(0); opacity: 1; }
      50% { transform: scale(1.2); opacity: 0.8; }
      100% { transform: scale(0); opacity: 0; }
    }
  `,
  
  hearts: `
    @keyframes hearts {
      0% { transform: translateY(0) scale(1); opacity: 1; }
      100% { transform: translateY(-100px) scale(0); opacity: 0; }
    }
  `
};

/**
 * Loading animations
 */
export const loadingAnimations = {
  spinner: `
    @keyframes spinner {
      to { transform: rotate(360deg); }
    }
  `,
  
  dots: `
    @keyframes dots {
      0%, 20% { opacity: 0; }
      50% { opacity: 1; }
      100% { opacity: 0; }
    }
  `,
  
  pulse: `
    @keyframes pulse {
      0%, 100% { opacity: 1; }
      50% { opacity: 0.5; }
    }
  `,
  
  progress: `
    @keyframes progress {
      0% { width: 0%; }
      100% { width: 100%; }
    }
  `
};

/**
 * Theme variants
 */
export const themeVariants = {
  light: {
    container: 'bg-white',
    form: 'bg-white',
    text: 'text-gray-900',
    muted: 'text-gray-600',
    accent: 'text-primary',
    border: 'border-gray-200',
    input: 'bg-white text-gray-900',
    button: 'bg-primary text-white'
  },
  
  dark: {
    container: 'bg-gray-900',
    form: 'bg-gray-800',
    text: 'text-white',
    muted: 'text-gray-400',
    accent: 'text-primary',
    border: 'border-gray-700',
    input: 'bg-gray-700 text-white',
    button: 'bg-primary text-white'
  },
  
  gradient: {
    container: 'bg-gradient-to-br from-purple-500 to-pink-500',
    form: 'bg-white/90 backdrop-blur-sm',
    text: 'text-gray-900',
    muted: 'text-gray-700',
    accent: 'text-purple-600',
    border: 'border-purple-200/50',
    input: 'bg-white/80 text-gray-900',
    button: 'bg-gradient-to-r from-purple-600 to-pink-600 text-white'
  },
  
  brand: {
    container: 'bg-primary',
    form: 'bg-white',
    text: 'text-gray-900',
    muted: 'text-gray-600',
    accent: 'text-primary',
    border: 'border-primary/20',
    input: 'bg-gray-50 text-gray-900',
    button: 'bg-primary text-white'
  },
  
  auto: {
    container: '',
    form: 'bg-card',
    text: 'text-foreground',
    muted: 'text-muted-foreground',
    accent: 'text-primary',
    border: 'border-border',
    input: 'bg-input text-foreground',
    button: 'bg-primary text-primary-foreground'
  }
};

/**
 * Incentive templates
 */
export const incentiveTemplates = {
  ebook: {
    icon: '📚',
    title: 'Free eBook',
    description: 'Get our exclusive guide delivered to your inbox',
    value: '$19.99'
  },
  
  discount: {
    icon: '🎁',
    title: '10% Off',
    description: 'Exclusive discount for subscribers',
    value: 'Save 10%'
  },
  
  guide: {
    icon: '📖',
    title: 'Ultimate Guide',
    description: 'Complete resource for getting started',
    value: 'Free'
  },
  
  checklist: {
    icon: '✅',
    title: 'Checklist',
    description: 'Step-by-step checklist for success',
    value: 'Free'
  },
  
  template: {
    icon: '📋',
    title: 'Templates',
    description: 'Professional templates ready to use',
    value: '$29.99'
  },
  
  course: {
    icon: '🎓',
    title: 'Mini Course',
    description: '5-day email course to master the basics',
    value: 'Free'
  }
};

/**
 * Social proof templates
 */
export const socialProofTemplates = {
  subscriberCount: {
    format: 'Join {count}+ subscribers',
    icon: '👥'
  },
  
  recentActivity: {
    format: '{name} from {location} just subscribed',
    icon: '🎉'
  },
  
  trustBadges: [
    { icon: '🔒', text: 'Secure & Private' },
    { icon: '📧', text: 'No Spam Ever' },
    { icon: '✨', text: 'Quality Content' },
    { icon: '🚀', text: 'Weekly Updates' }
  ],
  
  statistics: [
    { label: 'Subscribers', value: '10K+' },
    { label: 'Open Rate', value: '45%' },
    { label: 'Countries', value: '50+' }
  ]
};

/**
 * Complete newsletter form presets
 */
export const newsletterPresets: Record<string, NewsletterPreset> = {
  minimal: {
    name: 'Minimal',
    description: 'Clean and simple newsletter form',
    config: {
      layout: layoutPresets.inline,
      style: formStylePresets.minimal,
      animation: animationPresets.subtle
    }
  },
  
  modern: {
    name: 'Modern',
    description: 'Contemporary newsletter form with animations',
    config: {
      layout: layoutPresets.stacked,
      style: formStylePresets.modern,
      animation: animationPresets.smooth
    }
  },
  
  glassmorphism: {
    name: 'Glassmorphism',
    description: 'Frosted glass effect newsletter form',
    config: {
      layout: layoutPresets.split,
      style: formStylePresets.glass,
      animation: animationPresets.smooth
    }
  },
  
  floating: {
    name: 'Floating',
    description: 'Floating newsletter bar',
    config: {
      layout: layoutPresets.floating,
      style: formStylePresets.floating,
      animation: animationPresets.playful
    }
  },
  
  modal: {
    name: 'Modal',
    description: 'Pop-up newsletter form',
    config: {
      layout: layoutPresets.modal,
      style: formStylePresets.gradient,
      animation: animationPresets.energetic
    }
  },
  
  hero: {
    name: 'Hero',
    description: 'Full-width hero newsletter section',
    config: {
      layout: layoutPresets.hero,
      style: formStylePresets.gradient,
      animation: animationPresets.playful
    }
  },
  
  sidebar: {
    name: 'Sidebar',
    description: 'Sidebar newsletter widget',
    config: {
      layout: layoutPresets.sidebar,
      style: formStylePresets.neumorphic,
      animation: animationPresets.professional
    }
  }
};

/**
 * Field icons
 */
export const fieldIcons = {
  email: `<svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
    <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z"/>
  </svg>`,
  
  name: `<svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
    <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z"/>
  </svg>`,
  
  phone: `<svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
    <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z"/>
  </svg>`,
  
  company: `<svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
    <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5M9 7h1m-1 4h1m4-4h1m-1 4h1m-5 10v-5a1 1 0 011-1h2a1 1 0 011 1v5m-4 0h4"/>
  </svg>`
};

export const newsletterFormVariants = {
  styles: formStylePresets,
  layouts: layoutPresets,
  animations: animationPresets,
  themes: themeVariants,
  presets: newsletterPresets,
  components: {
    inputs: inputStyles,
    buttons: buttonStyles,
    forms: formVariantStyles,
    successAnimations,
    loadingAnimations,
    incentives: incentiveTemplates,
    socialProof: socialProofTemplates,
    icons: fieldIcons
  }
};