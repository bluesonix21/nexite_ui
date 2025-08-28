/**
 * @fileoverview Modern FAQ Accordion component variants and styling configurations
 */

import { FAQPreset, AccordionStyle, FAQLayout } from './types';

/**
 * Accordion style presets
 */
export const accordionStylePresets: Record<string, AccordionStyle> = {
  solid: {
    variant: 'solid',
    radius: 'lg',
    shadow: 'md',
    border: 'solid',
    iconPosition: 'right',
    iconStyle: 'plus',
    hoverEffect: 'lift',
    activeIndicator: 'background'
  },
  
  outline: {
    variant: 'outline',
    radius: 'lg',
    shadow: 'none',
    border: 'solid',
    iconPosition: 'right',
    iconStyle: 'chevron',
    hoverEffect: 'highlight',
    activeIndicator: 'border'
  },
  
  ghost: {
    variant: 'ghost',
    radius: 'md',
    shadow: 'none',
    border: 'none',
    iconPosition: 'left',
    iconStyle: 'arrow',
    hoverEffect: 'none',
    activeIndicator: 'icon'
  },
  
  gradient: {
    variant: 'gradient',
    radius: 'xl',
    shadow: 'lg',
    border: 'none',
    iconPosition: 'right',
    iconStyle: 'plus',
    hoverEffect: 'glow',
    activeIndicator: 'background'
  },
  
  glass: {
    variant: 'glass',
    radius: 'xl',
    shadow: 'xl',
    border: 'gradient',
    iconPosition: 'right',
    iconStyle: 'plus',
    hoverEffect: 'lift',
    activeIndicator: 'background'
  },
  
  neumorphic: {
    variant: 'neumorphic',
    radius: 'xl',
    shadow: 'none',
    border: 'none',
    iconPosition: 'right',
    iconStyle: 'plus',
    hoverEffect: 'none',
    activeIndicator: 'background'
  }
};

/**
 * Layout presets
 */
export const layoutPresets: Record<string, FAQLayout> = {
  accordion: {
    type: 'accordion',
    gap: 'md',
    allowMultiple: false,
    collapsible: true,
    stickyHeader: false,
    compact: false
  },
  
  grid: {
    type: 'grid',
    columns: {
      mobile: 1,
      tablet: 2,
      desktop: 3
    },
    gap: 'lg',
    allowMultiple: true,
    collapsible: false
  },
  
  masonry: {
    type: 'masonry',
    columns: {
      mobile: 1,
      tablet: 2,
      desktop: 3
    },
    gap: 'lg',
    allowMultiple: true
  },
  
  tabs: {
    type: 'tabs',
    gap: 'none',
    allowMultiple: false,
    stickyHeader: true
  },
  
  timeline: {
    type: 'timeline',
    gap: 'xl',
    allowMultiple: true,
    collapsible: true
  },
  
  split: {
    type: 'split',
    gap: 'lg',
    allowMultiple: false,
    stickyHeader: true
  }
};

/**
 * Animation presets
 */
export const animationPresets = {
  subtle: {
    enabled: true,
    type: 'fade' as const,
    duration: 300,
    stagger: 50,
    expandAnimation: 'slide' as const,
    hover: true,
    iconRotation: true
  },
  
  smooth: {
    enabled: true,
    type: 'slide' as const,
    duration: 400,
    stagger: 100,
    expandAnimation: 'slide' as const,
    hover: true,
    iconRotation: true,
    parallax: true
  },
  
  bouncy: {
    enabled: true,
    type: 'bounce' as const,
    duration: 600,
    stagger: 150,
    expandAnimation: 'scale' as const,
    hover: true,
    iconRotation: true
  },
  
  elegant: {
    enabled: true,
    type: 'scale' as const,
    duration: 500,
    stagger: 100,
    expandAnimation: 'fade' as const,
    hover: true,
    iconRotation: false
  },
  
  flip: {
    enabled: true,
    type: 'flip' as const,
    duration: 700,
    stagger: 200,
    expandAnimation: 'fade' as const,
    hover: true,
    iconRotation: true
  },
  
  disabled: {
    enabled: false,
    type: 'fade' as const,
    expandAnimation: 'none' as const
  }
};

/**
 * Theme variants
 */
export const themeVariants = {
  light: {
    container: 'bg-white',
    item: 'bg-gray-50',
    activeItem: 'bg-white',
    text: 'text-gray-900',
    muted: 'text-gray-600',
    border: 'border-gray-200',
    icon: 'text-gray-400'
  },
  
  dark: {
    container: 'bg-gray-900',
    item: 'bg-gray-800',
    activeItem: 'bg-gray-700',
    text: 'text-white',
    muted: 'text-gray-400',
    border: 'border-gray-700',
    icon: 'text-gray-500'
  },
  
  gradient: {
    container: 'bg-gradient-to-br from-purple-50 via-pink-50 to-blue-50',
    item: 'bg-white/90 backdrop-blur-sm',
    activeItem: 'bg-white',
    text: 'text-gray-900',
    muted: 'text-gray-600',
    border: 'border-purple-200/50',
    icon: 'text-purple-500'
  },
  
  glass: {
    container: 'bg-white/10 backdrop-blur-lg',
    item: 'bg-white/20 backdrop-blur-md',
    activeItem: 'bg-white/30 backdrop-blur-lg',
    text: 'text-gray-900 dark:text-white',
    muted: 'text-gray-700 dark:text-gray-300',
    border: 'border-white/20',
    icon: 'text-gray-600 dark:text-gray-400'
  },
  
  auto: {
    container: '',
    item: 'bg-muted/50',
    activeItem: 'bg-muted',
    text: 'text-foreground',
    muted: 'text-muted-foreground',
    border: 'border-border',
    icon: 'text-muted-foreground'
  }
};

/**
 * Accordion variant styles
 */
export const accordionVariantStyles = {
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
    border-b border-gray-200 dark:border-gray-700
  `,
  
  gradient: `
    bg-gradient-to-r from-primary/10 to-secondary/10
    border border-transparent
  `,
  
  glass: `
    bg-white/20 dark:bg-black/20
    backdrop-blur-md
    border border-white/20 dark:border-white/10
  `,
  
  neumorphic: `
    bg-gray-100 dark:bg-gray-800
    shadow-[inset_0_2px_4px_rgba(0,0,0,0.06)]
  `
};

/**
 * Icon styles
 */
export const iconStyles = {
  plus: {
    open: `<svg class="w-5 h-5 transition-transform duration-200" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 6v12m6-6H6"/></svg>`,
    closed: `<svg class="w-5 h-5 transition-transform duration-200 rotate-45" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 6v12m6-6H6"/></svg>`
  },
  
  chevron: {
    open: `<svg class="w-5 h-5 transition-transform duration-200 rotate-180" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M19 9l-7 7-7-7"/></svg>`,
    closed: `<svg class="w-5 h-5 transition-transform duration-200" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M19 9l-7 7-7-7"/></svg>`
  },
  
  arrow: {
    open: `<svg class="w-5 h-5 transition-transform duration-200 rotate-90" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 5l7 7-7 7"/></svg>`,
    closed: `<svg class="w-5 h-5 transition-transform duration-200" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 5l7 7-7 7"/></svg>`
  },
  
  caret: {
    open: `<svg class="w-4 h-4 transition-transform duration-200 rotate-180" fill="currentColor" viewBox="0 0 20 20"><path fill-rule="evenodd" d="M5.293 7.293a1 1 0 011.414 0L10 10.586l3.293-3.293a1 1 0 111.414 1.414l-4 4a1 1 0 01-1.414 0l-4-4a1 1 0 010-1.414z" clip-rule="evenodd"/></svg>`,
    closed: `<svg class="w-4 h-4 transition-transform duration-200" fill="currentColor" viewBox="0 0 20 20"><path fill-rule="evenodd" d="M5.293 7.293a1 1 0 011.414 0L10 10.586l3.293-3.293a1 1 0 111.414 1.414l-4 4a1 1 0 01-1.414 0l-4-4a1 1 0 010-1.414z" clip-rule="evenodd"/></svg>`
  }
};

/**
 * Hover effect styles
 */
export const hoverEffectStyles = {
  none: '',
  lift: 'transition-all duration-300 hover:-translate-y-1 hover:shadow-lg',
  glow: 'transition-all duration-300 hover:shadow-[0_0_20px_rgba(var(--primary-rgb),0.3)]',
  scale: 'transition-all duration-300 hover:scale-[1.02]',
  highlight: 'transition-all duration-300 hover:bg-primary/5'
};

/**
 * Search styles
 */
export const searchStyles = {
  container: 'relative w-full max-w-2xl mx-auto mb-8',
  input: 'w-full px-4 py-3 pl-12 pr-4 rounded-lg border border-gray-300 dark:border-gray-600 bg-white dark:bg-gray-800 focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent',
  icon: 'absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400',
  clear: 'absolute right-4 top-1/2 -translate-y-1/2 p-1 rounded-full hover:bg-gray-100 dark:hover:bg-gray-700'
};

/**
 * Filter styles
 */
export const filterStyles = {
  tabs: 'flex space-x-4 border-b border-gray-200 dark:border-gray-700 mb-6',
  pills: 'flex flex-wrap gap-2 mb-6',
  dropdown: 'relative inline-block mb-6',
  sidebar: 'flex gap-6'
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
  `
};

/**
 * Complete FAQ presets
 */
export const faqPresets: Record<string, FAQPreset> = {
  modern: {
    name: 'Modern Accordion',
    description: 'Clean modern FAQ with subtle animations',
    config: {
      layout: layoutPresets.accordion,
      accordionStyle: accordionStylePresets.solid,
      animation: animationPresets.subtle
    }
  },
  
  glassmorphism: {
    name: 'Glassmorphism',
    description: 'Frosted glass effect FAQ',
    config: {
      layout: layoutPresets.accordion,
      accordionStyle: accordionStylePresets.glass,
      animation: animationPresets.smooth
    }
  },
  
  minimal: {
    name: 'Minimal',
    description: 'Simple and clean FAQ',
    config: {
      layout: layoutPresets.accordion,
      accordionStyle: accordionStylePresets.ghost,
      animation: animationPresets.disabled
    }
  },
  
  grid: {
    name: 'Grid Cards',
    description: 'FAQ in card grid layout',
    config: {
      layout: layoutPresets.grid,
      accordionStyle: accordionStylePresets.solid,
      animation: animationPresets.bouncy
    }
  },
  
  timeline: {
    name: 'Timeline',
    description: 'Timeline-style FAQ',
    config: {
      layout: layoutPresets.timeline,
      accordionStyle: accordionStylePresets.outline,
      animation: animationPresets.smooth
    }
  },
  
  tabs: {
    name: 'Tabbed FAQ',
    description: 'FAQ with tab navigation',
    config: {
      layout: layoutPresets.tabs,
      accordionStyle: accordionStylePresets.solid,
      animation: animationPresets.elegant
    }
  },
  
  gradient: {
    name: 'Gradient',
    description: 'Colorful gradient FAQ',
    config: {
      layout: layoutPresets.accordion,
      accordionStyle: accordionStylePresets.gradient,
      animation: animationPresets.smooth
    }
  },
  
  neumorphic: {
    name: 'Neumorphic',
    description: 'Soft UI FAQ design',
    config: {
      layout: layoutPresets.accordion,
      accordionStyle: accordionStylePresets.neumorphic,
      animation: animationPresets.subtle
    }
  }
};

/**
 * Category icons
 */
export const categoryIcons = {
  general: '📋',
  billing: '💳',
  technical: '🔧',
  account: '👤',
  security: '🔒',
  features: '✨',
  support: '💬',
  legal: '⚖️',
  shipping: '📦',
  returns: '↩️'
};

/**
 * Interaction icons
 */
export const interactionIcons = {
  helpful: `<svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M14 10h4.764a2 2 0 011.789 2.894l-3.5 7A2 2 0 0115.263 21h-4.017c-.163 0-.326-.02-.485-.06L7 20m7-10V5a2 2 0 00-2-2h-.095c-.5 0-.905.405-.905.905 0 .714-.211 1.412-.608 2.006L7 11v9m7-10h-2M7 20H5a2 2 0 01-2-2v-6a2 2 0 012-2h2.5"/></svg>`,
  
  notHelpful: `<svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M10 14H5.236a2 2 0 01-1.789-2.894l3.5-7A2 2 0 018.736 3h4.018a2 2 0 01.485.06l3.76.94m-7 10v5a2 2 0 002 2h.096c.5 0 .904-.405.904-.904 0-.715.211-1.413.608-2.008L17 13V4m-7 10h2m5-10h2a2 2 0 012 2v6a2 2 0 01-2 2h-2.5"/></svg>`,
  
  share: `<svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M8.684 13.342C8.886 12.938 9 12.482 9 12c0-.482-.114-.938-.316-1.342m0 2.684a3 3 0 110-2.684m9 9.032a3 3 0 10-4.243-4.243m1.414 1.414a3 3 0 114.243 4.243M6.757 6.757a3 3 0 10-4.243 4.243m1.414-1.414a3 3 0 114.243-4.243"/></svg>`,
  
  copy: `<svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M8 16H6a2 2 0 01-2-2V6a2 2 0 012-2h8a2 2 0 012 2v2m-6 12h8a2 2 0 002-2v-8a2 2 0 00-2-2h-8a2 2 0 00-2 2v8a2 2 0 002 2z"/></svg>`,
  
  bookmark: `<svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M5 5a2 2 0 012-2h10a2 2 0 012 2v16l-7-3.5L5 21V5z"/></svg>`
};

export const faqAccordionVariants = {
  accordions: accordionStylePresets,
  layouts: layoutPresets,
  animations: animationPresets,
  themes: themeVariants,
  presets: faqPresets,
  styles: {
    accordions: accordionVariantStyles,
    icons: iconStyles,
    hovers: hoverEffectStyles,
    search: searchStyles,
    filters: filterStyles,
    backgrounds: backgroundPatterns
  },
  icons: {
    categories: categoryIcons,
    interactions: interactionIcons
  }
};